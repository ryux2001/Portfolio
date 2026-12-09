import { useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Instagram, Mail, MessageCircle } from 'lucide-react'
import { campos, validarSolicitud } from '../../lib/servicios/contacto.js'
import { canalesContacto } from './contenido.js'
import styles from './servicios.module.css'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvzbdkww'

function Campo({ id, campo, error }) {
  const inputId = `solicitud-${id}`
  const props = {
    id: inputId,
    name: id,
    required: campo.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${inputId}-error` : undefined,
  }

  return (
    <div className={campo.multiline ? styles.campoAncho : undefined}>
      <label htmlFor={inputId}>{campo.label}{!campo.required && <span> (opcional)</span>}</label>
      {campo.options ? (
        <select {...props} defaultValue="">
          <option value="" disabled>Selecciona una opción</option>
          {campo.options.map(([valor, texto]) => <option value={valor} key={valor}>{texto}</option>)}
        </select>
      ) : campo.multiline ? (
        <textarea {...props} maxLength={campo.maxLength} rows={5} />
      ) : (
        <input {...props} type={campo.type ?? 'text'} autoComplete={campo.autoComplete} maxLength={campo.maxLength} />
      )}
      {error && <p className={styles.errorCampo} id={`${inputId}-error`}>{error}</p>}
    </div>
  )
}

const mensajesError = {
  404: 'El formulario no está disponible en este momento.',
  429: 'Has hecho varios intentos seguidos. Espera unos minutos y vuelve a intentarlo.',
}

export function Contacto({ enabled, privacidad }) {
  const usaApiPropia = Boolean(enabled && privacidad)
  const [errores, setErrores] = useState({})
  const [estado, setEstado] = useState({ tipo: 'reposo', texto: '' })
  const enviando = useRef(false)

  function mostrarErrores(form, nuevosErrores) {
    setErrores(nuevosErrores)
    setEstado({ tipo: 'error', texto: 'Revisa los campos indicados.' })
    requestAnimationFrame(() => form.elements.namedItem(Object.keys(nuevosErrores)[0])?.focus())
  }

  async function enviar(event) {
    event.preventDefault()
    if (enviando.current) return

    const form = event.currentTarget
    const entrada = Object.fromEntries(new FormData(form))
    const { errores: erroresCliente } = validarSolicitud(entrada)
    if (Object.keys(erroresCliente).length) {
      mostrarErrores(form, erroresCliente)
      return
    }

    enviando.current = true
    setErrores({})
    setEstado({ tipo: 'carga', texto: 'Enviando tu solicitud…' })
    try {
      const respuesta = usaApiPropia
        ? await fetch('/api/servicios/contacto', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entrada),
          signal: AbortSignal.timeout(15_000),
        })
        : await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
          signal: AbortSignal.timeout(15_000),
        })
      const resultado = await respuesta.json()
      const aceptado = usaApiPropia ? resultado.accepted === true : respuesta.ok
      if (respuesta.ok && aceptado) {
        form.reset()
        setEstado({ tipo: 'exito', texto: 'Tu solicitud se ha enviado. Gracias por contarme tu proyecto, te responderé en menos de 24–48 h.' })
      } else if (respuesta.status === 422 && resultado.errores) {
        mostrarErrores(form, resultado.errores)
      } else {
        setEstado({ tipo: 'error', texto: mensajesError[respuesta.status] ?? 'No he podido confirmar el envío. Puedes intentarlo más tarde o escribirme por WhatsApp o correo.' })
      }
    } catch {
      setEstado({ tipo: 'error', texto: 'No he podido confirmar el envío. Comprueba tu conexión o escríbeme directamente por WhatsApp o correo.' })
    } finally {
      enviando.current = false
    }
  }

  return (
    <section className={`${styles.seccion} ${styles.fondoContacto}`} id="contacto" tabIndex={-1} aria-labelledby="titulo-contacto">
      <div className={`${styles.contenedor} ${styles.contacto}`}>
        <div>
          <h2 id="titulo-contacto">¿Construimos algo juntos?</h2>
          <p>Cuéntame qué tienes en mente, qué problema quieres resolver o qué producto te gustaría desarrollar. Respondo en menos de 24–48 h.</p>
          <div className={styles.canalesDirectos} aria-label="Canales de contacto directo">
            <p>También puedes escribirme directamente:</p>
            <ul>
              <li>
                <a href={canalesContacto.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={canalesContacto.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram size={17} aria-hidden="true" /> Instagram
                </a>
              </li>
              <li>
                <a href={`mailto:${canalesContacto.email}`}>
                  <Mail size={17} aria-hidden="true" /> {canalesContacto.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <form className={styles.formulario} action={usaApiPropia ? '/api/servicios/contacto' : FORMSPREE_ENDPOINT} method="post" noValidate onSubmit={enviar} aria-describedby="informacion-contacto">
          <p id="informacion-contacto">Todos los campos son obligatorios salvo los marcados como opcionales.</p>
          <fieldset disabled={estado.tipo === 'carga'}>
            <legend className={styles.soloLectura}>Datos de la solicitud de proyecto</legend>
            <div className={styles.campos}>
              {Object.entries(campos).map(([id, campo]) => <Campo id={id} campo={campo} error={errores[id]} key={id} />)}
            </div>
            <div hidden><label>Dejar vacío<input type="text" name="referencia" autoComplete="off" tabIndex={-1} /></label></div>
            <div className={styles.privacidad}>
              <p>Usaré los datos de la solicitud para revisar tu proyecto y responderte. Evita incluir información sensible o credenciales.</p>
              <label className={styles.confirmacion}>
                <input type="checkbox" name="privacidad" value="leida" required aria-invalid={errores.privacidad ? true : undefined} aria-describedby={errores.privacidad ? 'solicitud-privacidad-error' : undefined} />
                <span>
                  {privacidad
                    ? <>He leído la <a href={privacidad}>política de privacidad</a>.</>
                    : 'Acepto el uso de estos datos únicamente para responder a mi solicitud.'}
                </span>
              </label>
              {errores.privacidad && <p className={styles.errorCampo} id="solicitud-privacidad-error">{errores.privacidad}</p>}
            </div>
            <button type="submit" className={styles.boton}>
              {estado.tipo === 'carga' ? 'Enviando solicitud…' : 'Enviar solicitud'} <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </fieldset>
          <p className={estado.tipo === 'error' ? styles.estadoError : styles.estadoFormulario} role="status">
            {estado.tipo === 'exito' && <CheckCircle2 size={18} aria-hidden="true" />}
            {estado.tipo === 'error' && <AlertCircle size={18} aria-hidden="true" />}
            {estado.texto}
          </p>
        </form>
      </div>
    </section>
  )
}
