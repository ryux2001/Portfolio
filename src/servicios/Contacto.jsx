import { useRef, useState } from 'react'
import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { campos, validarSolicitud } from '../../lib/servicios/contacto.js'
import styles from './servicios.module.css'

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
  const activo = Boolean(enabled && privacidad)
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
    if (!activo || enviando.current) return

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
      const respuesta = await fetch('/api/servicios/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entrada),
        signal: AbortSignal.timeout(15_000),
      })
      const resultado = await respuesta.json()
      if (respuesta.ok && resultado.accepted === true) {
        form.reset()
        setEstado({ tipo: 'exito', texto: 'Tu solicitud se ha enviado. Gracias por contarme tu proyecto.' })
      } else if (respuesta.status === 422 && resultado.errores) {
        mostrarErrores(form, resultado.errores)
      } else {
        setEstado({ tipo: 'error', texto: mensajesError[respuesta.status] ?? 'No he podido confirmar el envío. Puedes intentarlo más tarde.' })
      }
    } catch {
      setEstado({ tipo: 'error', texto: 'No he podido confirmar el envío. Comprueba tu conexión y vuelve a intentarlo más tarde.' })
    } finally {
      enviando.current = false
    }
  }

  return (
    <section className={`${styles.seccion} ${styles.fondoContacto}`} id="contacto" tabIndex={-1} aria-labelledby="titulo-contacto">
      <div className={`${styles.contenedor} ${styles.contacto}`}>
        <div>
          <h2 id="titulo-contacto">¿Construimos algo juntos?</h2>
          <p>Cuéntame qué tienes en mente, qué problema quieres resolver o qué producto te gustaría desarrollar.</p>
          {!activo && (
            <p className={styles.aviso}><LockKeyhole size={19} aria-hidden="true" /> Las solicitudes de proyecto aún no están abiertas.</p>
          )}
        </div>
        <form className={styles.formulario} action="/api/servicios/contacto" method="post" noValidate onSubmit={enviar} aria-describedby="informacion-contacto">
          <p id="informacion-contacto">{activo ? 'Todos los campos son obligatorios salvo los marcados como opcionales.' : 'Formulario en preparación. En este momento no se recopilan ni se envían datos.'}</p>
          <fieldset disabled={!activo || estado.tipo === 'carga'}>
            <legend className={styles.soloLectura}>Datos de la solicitud de proyecto</legend>
            <div className={styles.campos}>
              {Object.entries(campos).map(([id, campo]) => <Campo id={id} campo={campo} error={errores[id]} key={id} />)}
            </div>
            <div hidden><label>Dejar vacío<input type="text" name="referencia" autoComplete="off" tabIndex={-1} /></label></div>
            {activo && (
              <div className={styles.privacidad}>
                <p>Usaré los datos de la solicitud para revisar tu proyecto y responderte. Evita incluir información sensible o credenciales.</p>
                <label className={styles.confirmacion}>
                  <input type="checkbox" name="privacidad" value="leida" required aria-invalid={errores.privacidad ? true : undefined} aria-describedby={errores.privacidad ? 'solicitud-privacidad-error' : undefined} />
                  <span>He leído la <a href={privacidad}>política de privacidad</a>.</span>
                </label>
                {errores.privacidad && <p className={styles.errorCampo} id="solicitud-privacidad-error">{errores.privacidad}</p>}
              </div>
            )}
            <button type="submit" className={styles.boton}>
              {estado.tipo === 'carga' ? 'Enviando solicitud…' : 'Enviar solicitud'} <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </fieldset>
          <p className={estado.tipo === 'error' ? styles.errorCampo : styles.estadoFormulario} role="status">{estado.texto}</p>
        </form>
      </div>
    </section>
  )
}
