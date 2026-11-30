import { Buffer } from 'node:buffer'
import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { env } from 'node:process'
import { categorias, presupuestos, validarSolicitud } from '../../lib/servicios/contacto.js'

const maxBytes = 16_384
const ventanaSegundos = 600
const maxSolicitudes = 5
const incrementarContador = `
  local count = redis.call('INCR', KEYS[1])
  if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
  return count
`

function leerUrlHttps(valor) {
  try {
    const url = new URL(valor)
    if (url.protocol === 'https:' && !url.username && !url.password) return url
  } catch {
    return undefined
  }
}

function paginaLegal(valor, sitio) {
  const url = leerUrlHttps(valor)
  if (url?.origin === sitio.origin && url.pathname !== '/') return url.href
}

function configuracion() {
  const sitio = leerUrlHttps(env.SERVICIOS_SITE_ORIGIN ?? 'https://www.rynaldo.com')
  if (!sitio) return { enabled: false }

  const privacidad = paginaLegal(env.SERVICIOS_PRIVACY_URL, sitio)
  const avisoLegal = paginaLegal(env.SERVICIOS_LEGAL_URL, sitio)
  const redis = leerUrlHttps(env.SERVICIOS_UPSTASH_URL)
  const formId = env.SERVICIOS_FORMSPREE_ID
  const enabled = Boolean(
    env.SERVICIOS_CONTACT_ENABLED === 'true' && privacidad && avisoLegal &&
    /^[a-z0-9]{6,32}$/u.test(formId ?? '') && redis && env.SERVICIOS_UPSTASH_TOKEN &&
    (env.SERVICIOS_RATE_LIMIT_SECRET?.length ?? 0) >= 32
  )
  return { enabled, privacidad, avisoLegal, redis, formId, sitio }
}

function responder(response, status, body, headers) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  })
  return response.end(JSON.stringify(body))
}

async function dentroDelLimite(redis, ip) {
  const huella = createHmac('sha256', env.SERVICIOS_RATE_LIMIT_SECRET).update(ip).digest('hex')
  const respuesta = await fetch(redis, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.SERVICIOS_UPSTASH_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', incrementarContador, '1', `servicios:contacto:${huella}`, String(ventanaSegundos)]),
    signal: AbortSignal.timeout(3_000),
    redirect: 'error',
  })
  if (!respuesta.ok) throw new Error('Limitador no disponible')
  const { result } = await respuesta.json()
  if (!Number.isSafeInteger(result) || result < 1) throw new Error('Contador inválido')
  return result <= maxSolicitudes
}

async function leerSolicitud(request) {
  let bytes = 0
  const partes = []
  for await (const parte of request.iterator({ destroyOnReturn: false })) {
    bytes += parte.length
    if (bytes > maxBytes) return { status: 413 }
    partes.push(parte)
  }

  try {
    const entrada = JSON.parse(Buffer.concat(partes).toString('utf8'))
    if (entrada && typeof entrada === 'object' && !Array.isArray(entrada)) return { entrada }
  } catch {
    // Una solicitud malformada nunca llega al proveedor.
  }
  return { status: 400 }
}

async function enviarAlProveedor(formId, datos) {
  const respuesta = await fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...datos,
      tipo: categorias.find(([id]) => id === datos.tipo)[1],
      presupuesto: presupuestos.find(([id]) => id === datos.presupuesto)[1],
      privacidad: 'Política de privacidad leída',
    }),
    signal: AbortSignal.timeout(8_000),
    redirect: 'error',
  })
  if (!respuesta.ok) return false
  const resultado = await respuesta.json()
  if (!resultado || resultado.error || resultado.errors) return false
  // Formspree también devuelve `next` en su respuesta de éxito para formularios.
  return resultado.ok === true || (typeof resultado.next === 'string' && resultado.next.length > 0)
}

export default async function contacto(request, response) {
  const { enabled, privacidad, avisoLegal, redis, formId, sitio } = configuracion()
  if (request.method === 'GET') return responder(response, 200, { enabled, privacidad, avisoLegal })
  if (request.method !== 'POST') return responder(response, 405, { accepted: false }, { Allow: 'GET, POST' })
  if (!enabled) return responder(response, 404, { accepted: false })
  if (request.headers.origin !== sitio.origin) return responder(response, 403, { accepted: false })
  if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
    return responder(response, 415, { accepted: false })
  }
  if (Number(request.headers['content-length']) > maxBytes) return responder(response, 413, { accepted: false })

  const ip = request.headers['x-vercel-forwarded-for']
  if (typeof ip !== 'string' || !isIP(ip)) return responder(response, 503, { accepted: false })

  try {
    if (!await dentroDelLimite(redis, ip)) {
      return responder(response, 429, { accepted: false }, { 'Retry-After': String(ventanaSegundos) })
    }
  } catch {
    return responder(response, 503, { accepted: false })
  }

  const { status, entrada } = await leerSolicitud(request).catch(() => ({ status: 400 }))
  if (status) return responder(response, status, { accepted: false })
  if (entrada.referencia !== '') return responder(response, 400, { accepted: false })

  const { datos, errores } = validarSolicitud(entrada)
  if (Object.keys(errores).length) return responder(response, 422, { accepted: false, errores })

  try {
    if (await enviarAlProveedor(formId, datos)) return responder(response, 200, { accepted: true })
  } catch {
    // No se registran datos de la solicitud ni respuestas del proveedor.
  }
  return responder(response, 502, { accepted: false })
}
