import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { env } from 'node:process'
import { Readable } from 'node:stream'
import { test } from 'node:test'
import contacto from '../api/servicios/contacto.js'

const origen = 'https://servicios.example'
const configuracion = {
  SERVICIOS_CONTACT_ENABLED: 'true',
  SERVICIOS_SITE_ORIGIN: origen,
  SERVICIOS_PRIVACY_URL: `${origen}/privacidad`,
  SERVICIOS_LEGAL_URL: `${origen}/aviso-legal`,
  SERVICIOS_FORMSPREE_ID: 'ejemplodeprueba',
  SERVICIOS_UPSTASH_URL: 'https://redis.example',
  SERVICIOS_UPSTASH_TOKEN: 'prueba',
  SERVICIOS_RATE_LIMIT_SECRET: 'configuracion-de-prueba-no-real-123456789',
}

const solicitud = {
  nombre: 'Prueba',
  email: 'prueba@example.com',
  tipo: 'web',
  presupuesto: 'sin-definir',
  descripcion: 'Solicitar una aplicación web de prueba.',
  privacidad: 'leida',
  referencia: '',
}

function configurar(contexto, cambios) {
  for (const [clave, valor] of Object.entries({ ...configuracion, ...cambios })) {
    const anterior = env[clave]
    if (valor === undefined) delete env[clave]
    else env[clave] = valor
    contexto.after(() => {
      if (anterior === undefined) delete env[clave]
      else env[clave] = anterior
    })
  }
}

async function llamar({ method = 'POST', entrada = solicitud, headers = {} } = {}) {
  const request = Readable.from([Buffer.from(JSON.stringify(entrada))])
  request.method = method
  request.headers = {
    origin: origen,
    'content-type': 'application/json',
    'x-vercel-forwarded-for': '192.0.2.1',
    ...headers,
  }
  const salida = {}
  await contacto(request, {
    writeHead(status, headers) {
      salida.status = status
      salida.headers = headers
    },
    end(body) {
      salida.body = JSON.parse(body)
    },
  })
  return salida
}

test('el contacto rechaza envíos sin activación explícita', async (contexto) => {
  configurar(contexto, { SERVICIOS_CONTACT_ENABLED: undefined })
  const fetch = contexto.mock.method(globalThis, 'fetch')
  const consulta = await llamar({ method: 'GET' })
  assert.equal(consulta.body.enabled, false)
  assert.equal(consulta.headers['Cache-Control'], 'no-store')
  assert.equal((await llamar()).status, 404)
  assert.equal(fetch.mock.callCount(), 0)
})

test('el contacto no se activa si falta un enlace legal aprobado', async (contexto) => {
  configurar(contexto, { SERVICIOS_LEGAL_URL: undefined })
  const fetch = contexto.mock.method(globalThis, 'fetch')
  assert.equal((await llamar({ method: 'GET' })).body.enabled, false)
  assert.equal((await llamar()).status, 404)
  assert.equal(fetch.mock.callCount(), 0)
})

test('no reenvía solicitudes inválidas y falla cerrado si el limitador no está disponible', async (contexto) => {
  configurar(contexto)
  const fetch = contexto.mock.method(globalThis, 'fetch', async () => Response.json({ result: 1 }))
  assert.equal((await llamar({ headers: { origin: 'https://otro.example' } })).status, 403)
  assert.equal((await llamar({ entrada: { descripcion: 'a'.repeat(17_000) } })).status, 413)
  assert.equal((await llamar({ entrada: { ...solicitud, referencia: 'relleno' } })).status, 400)
  const invalida = await llamar({ entrada: { ...solicitud, email: 'incorrecto', privacidad: undefined } })
  assert.equal(invalida.status, 422)
  assert.deepEqual(Object.keys(invalida.body.errores), ['email', 'privacidad'])
  assert.ok(fetch.mock.calls.every(({ arguments: [url] }) => url.hostname === 'redis.example'))

  fetch.mock.mockImplementation(async () => Response.json({ result: 6 }))
  assert.equal((await llamar()).status, 429)
  fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }))
  assert.equal((await llamar()).status, 503)
})

test('la confirmación exige que Formspree acepte el envío', async (contexto) => {
  configurar(contexto)
  let respuestaProveedor = { ok: false }
  const fetch = contexto.mock.method(globalThis, 'fetch', async (url) => (
    String(url).startsWith('https://formspree.io/') ? Response.json(respuestaProveedor) : Response.json({ result: 1 })
  ))
  assert.equal((await llamar()).status, 502)
  respuestaProveedor = { errors: [{ message: 'Envío rechazado' }] }
  assert.equal((await llamar()).status, 502)
  respuestaProveedor = { next: 'https://formspree.io/thanks' }
  const resultado = await llamar({ entrada: { ...solicitud, campoExtra: 'no debe enviarse' } })
  assert.deepEqual(resultado.body, { accepted: true })
  const peticion = fetch.mock.calls.at(-1).arguments[1]
  const datos = JSON.parse(peticion.body)
  assert.equal(datos.tipo, 'Aplicación web')
  assert.equal(datos.presupuesto, 'Todavía no lo sé')
  assert.equal(Object.hasOwn(datos, 'referencia'), false)
  assert.equal(Object.hasOwn(datos, 'campoExtra'), false)
})
