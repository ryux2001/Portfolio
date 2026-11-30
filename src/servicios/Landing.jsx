import { useEffect, useRef, useState } from 'react'
import { Contacto } from './Contacto.jsx'
import { Diagrama } from './Diagrama.jsx'
import { AccionesHero, Cabecera, Pie } from './Estructura.jsx'
import { CasosDeUso, Preguntas, Proceso, Proyectos, Servicios, SobreMi } from './Secciones.jsx'
import styles from './servicios.module.css'

const contactoCerrado = { enabled: false }

export function Landing() {
  const [contacto, setContacto] = useState(contactoCerrado)
  const contenido = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/servicios/contacto', { signal: controller.signal })
      .then((response) => response.ok && response.headers.get('content-type')?.includes('application/json')
        ? response.json()
        : contactoCerrado)
      .then((configuracion) => {
        if (configuracion && !controller.signal.aborted) setContacto(configuracion)
      })
      .catch(() => {
        // La página sigue disponible si la función no existe o no responde.
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    // El documento HTML puede cargar antes de que React monte las anclas.
    const id = window.location.hash.slice(1)
    document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className={styles.pagina} id="inicio">
      <Cabecera contenido={contenido} />
      <main ref={contenido} id="contenido-servicios" tabIndex={-1}>
        <section className={`${styles.hero} ${styles.contenedor}`} aria-labelledby="titulo-hero">
          <div className={styles.heroTexto}>
            <h1 id="titulo-hero">Transformo tus ideas en <span>soluciones digitales.</span></h1>
            <p className={styles.identidadHero}>Desarrollo de software independiente</p>
            <p className={styles.descripcionHero}>Desarrollo aplicaciones web y móviles, integro inteligencia artificial y automatizo procesos para ayudarte a construir un producto o resolver un problema de tu negocio.</p>
            <AccionesHero />
          </div>
          <Diagrama />
        </section>
        <Servicios />
        <CasosDeUso />
        <Proyectos />
        <Proceso />
        <SobreMi />
        <Preguntas contactoActivo={contacto.enabled} />
        <Contacto enabled={contacto.enabled} privacidad={contacto.privacidad} />
      </main>
      <Pie privacidad={contacto.privacidad} avisoLegal={contacto.avisoLegal} />
    </div>
  )
}
