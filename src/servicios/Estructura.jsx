import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Instagram, Menu, MessageCircle, SunMoon } from 'lucide-react'
import { canalesContacto, navegacion } from './contenido.js'
import styles from './servicios.module.css'

function Marca() {
  return (
    <a className={styles.marca} href="#inicio">
      <img src="/servicios-assets/marca.svg" width="34" height="34" alt="" />
      ryux.dev
    </a>
  )
}

function Enlaces({ onClick, seccionActiva }) {
  return (
    <ul className={styles.enlaces}>
      {navegacion.map(({ id, texto }) => (
        <li key={id}>
          <a href={`#${id}`} onClick={onClick} aria-current={id === seccionActiva ? 'location' : undefined}>{texto}</a>
        </li>
      ))}
    </ul>
  )
}

function SelectorTema() {
  const [preferencia, setPreferencia] = useState(() => document.documentElement.dataset.preferenciaTema ?? 'sistema')

  useLayoutEffect(() => {
    const sistema = window.matchMedia('(prefers-color-scheme: dark)')
    const color = document.querySelector('meta[name="theme-color"]')

    function aplicarTema() {
      const tema = preferencia === 'sistema' ? (sistema.matches ? 'oscuro' : 'claro') : preferencia
      document.documentElement.dataset.tema = tema
      color.content = color.dataset[tema]
    }

    aplicarTema()
    if (preferencia !== 'sistema') return
    sistema.addEventListener('change', aplicarTema)
    return () => sistema.removeEventListener('change', aplicarTema)
  }, [preferencia])

  function cambiarTema(event) {
    const opcion = event.currentTarget.value
    setPreferencia(opcion)
    try {
      window.localStorage.setItem('rynaldo.servicios.tema', opcion)
    } catch {
      // El cambio se aplica a la visita actual aunque no se pueda guardar.
    }
  }

  return (
    <label className={styles.selectorTema}>
      <SunMoon size={17} aria-hidden="true" />
      <select aria-label="Tema de la página" value={preferencia} onChange={cambiarTema}>
        <option value="sistema">Sistema</option>
        <option value="claro">Claro</option>
        <option value="oscuro">Oscuro</option>
      </select>
    </label>
  )
}

export function Cabecera({ contenido }) {
  const menu = useRef(null)
  const cabecera = useRef(null)
  const [seccionActiva, setSeccionActiva] = useState(null)

  useEffect(() => {
    const main = contenido.current
    const header = cabecera.current
    const raiz = document.documentElement
    const secciones = [...main.querySelectorAll(':scope > section[id]')]
    let frame = null

    function resolverSeccion() {
      frame = null
      // Justo debajo de la cabecera y del margen que reservan las anclas.
      const linea = header.getBoundingClientRect().bottom + 20
      const seccion = secciones.find((elemento) => {
        const { top, bottom } = elemento.getBoundingClientRect()
        return top <= linea && bottom > linea
      })
      setSeccionActiva(seccion?.id ?? null)
    }

    function solicitarActualizacion() {
      if (frame === null) frame = window.requestAnimationFrame(resolverSeccion)
    }

    function ajustarAltura() {
      raiz.style.setProperty('--altura-cabecera', `${header.offsetHeight}px`)
      solicitarActualizacion()
    }

    const observer = new ResizeObserver(ajustarAltura)
    observer.observe(header)
    observer.observe(main)
    ajustarAltura()
    window.addEventListener('scroll', solicitarActualizacion, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', solicitarActualizacion)
      if (frame !== null) window.cancelAnimationFrame(frame)
      raiz.style.removeProperty('--altura-cabecera')
    }
  }, [contenido])

  function cerrarMenu() {
    menu.current.open = false
  }

  function manejarTecla(event) {
    if (event.key === 'Escape' && menu.current.open) {
      cerrarMenu()
      menu.current.querySelector('summary').focus()
    }
  }

  return (
    <header className={styles.cabecera} ref={cabecera}>
      <a className={styles.salto} href="#contenido-servicios">Saltar al contenido</a>
      <div className={`${styles.contenedor} ${styles.barra}`}>
        <Marca />
        <nav aria-label="Principal" className={styles.navEscritorio}><Enlaces seccionActiva={seccionActiva} /></nav>
        <div className={styles.controlesCabecera}>
          <SelectorTema />
          <a className={`${styles.boton} ${styles.botonCabecera}`} href="#contacto">
            Hablemos de tu proyecto <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <details ref={menu} className={styles.menu} onKeyDown={manejarTecla}>
            <summary aria-label="Menú"><Menu size={20} aria-hidden="true" /> <span>Menú</span></summary>
            <nav aria-label="Principal">
              <Enlaces onClick={cerrarMenu} seccionActiva={seccionActiva} />
              <a className={styles.boton} href="#contacto" onClick={cerrarMenu}>
                Hablemos de tu proyecto <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

export function Pie({ privacidad, avisoLegal }) {
  return (
    <footer className={styles.pie}>
      <div className={styles.contenedor}>
        <div className={styles.piePrincipal}>
          <div>
            <Marca />
            <p>Desarrollo de software independiente.</p>
          </div>
          <nav aria-label="Enlaces del pie de página"><Enlaces /></nav>
          <div className={styles.pieRedes}>
            <a className={styles.enlace} href={canalesContacto.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
            </a>
            <a className={styles.enlace} href={canalesContacto.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram size={17} aria-hidden="true" /> Instagram
            </a>
            <a className={styles.enlace} href={canalesContacto.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
        <div className={styles.pieLegal}>
          <small>© {new Date().getFullYear()} ryux.dev</small>
          <div>
            <a href="/">Portfolio completo</a>
            {privacidad && <a href={privacidad}>Política de privacidad</a>}
            {avisoLegal && <a href={avisoLegal}>Aviso legal</a>}
          </div>
        </div>
      </div>
    </footer>
  )
}

export function AccionesHero() {
  return (
    <div className={styles.acciones}>
      <a className={styles.boton} href="#contacto">
        Cuéntame tu proyecto <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <a className={styles.enlace} href="#servicios">
        Explorar servicios <ArrowDown size={17} aria-hidden="true" />
      </a>
    </div>
  )
}
