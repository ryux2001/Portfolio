import { ArrowRight, ArrowUpRight, Bot, ChevronDown, PanelsTopLeft, Smartphone, Workflow } from 'lucide-react'
import { casosDeUso, preguntas, proceso, proyectos, servicios } from './contenido.js'
import styles from './servicios.module.css'

const iconos = { web: PanelsTopLeft, movil: Smartphone, ia: Bot, automatizacion: Workflow }

export function Servicios() {
  return (
    <section className={`${styles.seccion} ${styles.contenedor}`} id="servicios" tabIndex={-1} aria-labelledby="titulo-servicios">
      <div className={styles.encabezado}>
        <h2 id="titulo-servicios">Servicios de desarrollo</h2>
        <p>Trabajo con emprendedores, profesionales y pymes que necesitan dar forma a un producto o mejorar cómo trabajan.</p>
      </div>
      <ol className={styles.servicios}>
        {servicios.map(({ id, titulo, beneficio, posibilidades }, indice) => {
          const Icono = iconos[id]
          return (
            <li key={id}>
              <span className={styles.numero} aria-hidden="true">{String(indice + 1).padStart(2, '0')}</span>
              <div>
                <h3>{titulo}</h3>
                <p>{beneficio}</p>
              </div>
              <ul className={styles.posibilidades}>
                {posibilidades.map((posibilidad) => <li key={posibilidad}>{posibilidad}</li>)}
              </ul>
              <Icono className={styles.iconoServicio} size={32} strokeWidth={1.45} aria-hidden="true" />
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function CasosDeUso() {
  return (
    <section className={`${styles.seccion} ${styles.casos}`} aria-labelledby="titulo-casos">
      <div className={`${styles.contenedor} ${styles.dividida}`}>
        <div>
          <h2 id="titulo-casos">¿Te suena alguna de estas situaciones?</h2>
          <p>Puedes empezar por lo que te gustaría hacer o por lo que te quita tiempo. Yo te ayudo a decidir qué merece la pena construir.</p>
        </div>
        <ul>
          {casosDeUso.map(({ situacion, respuesta }) => (
            <li key={situacion}>
              <ArrowRight size={19} aria-hidden="true" />
              <div><strong>{situacion}</strong><p>{respuesta}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Proyectos() {
  return (
    <section className={`${styles.seccion} ${styles.contenedor}`} id="proyectos" tabIndex={-1} aria-labelledby="titulo-proyectos">
      <div className={styles.encabezado}>
        <h2 id="titulo-proyectos">Proyectos seleccionados</h2>
        <p>Tres aplicaciones que muestran cómo abordo problemas de datos, organización personal y trabajo en movilidad.</p>
      </div>
      <div className={styles.proyectos}>
        {proyectos.map(({ slug, titulo, tipo, problema, solucion, funciones, tecnologias, captura, url }, indice) => (
          <article className={`${styles.proyecto} ${indice === 0 ? styles.proyectoPrincipal : ''}`} key={slug}>
            <figure className={styles.captura}>
              <img src={captura.archivo} alt={captura.alt} width={captura.ancho} height={captura.alto} loading="lazy" decoding="async" />
            </figure>
            <div className={styles.detalleProyecto}>
              <p className={styles.tipoProyecto}>{tipo}</p>
              <h3>{titulo}</h3>
              <dl className={styles.problemaSolucion}>
                <div><dt>Problema</dt><dd>{problema}</dd></div>
                <div><dt>Solución</dt><dd>{solucion}</dd></div>
              </dl>
              <ul className={styles.posibilidades} aria-label="Funcionalidades">
                {funciones.map((funcion) => <li key={funcion}>{funcion}</li>)}
              </ul>
              <ul className={styles.tecnologias} aria-label="Tecnologías">
                {tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
              </ul>
              {url ? (
                <a className={styles.enlace} href={url} target="_blank" rel="noopener noreferrer">Ver {titulo} <ArrowUpRight size={17} aria-hidden="true" /></a>
              ) : (
                <a className={styles.enlace} href={`/proyectos/${slug}`}>Ver caso completo <ArrowUpRight size={17} aria-hidden="true" /></a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Proceso() {
  return (
    <section className={`${styles.seccion} ${styles.fondoProceso}`} id="proceso" tabIndex={-1} aria-labelledby="titulo-proceso">
      <div className={`${styles.contenedor} ${styles.dividida}`}>
        <div>
          <h2 id="titulo-proceso">Cómo trabajo contigo</h2>
          <p>Sabrás qué estamos construyendo, qué queda por decidir y qué recibirás al final de cada etapa.</p>
        </div>
        <ol className={styles.proceso}>
          {proceso.map(({ titulo, descripcion }, indice) => (
            <li key={titulo}>
              <span aria-hidden="true">{String(indice + 1).padStart(2, '0')}</span>
              <div><h3>{titulo}</h3><p>{descripcion}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function SobreMi() {
  return (
    <section className={`${styles.seccion} ${styles.contenedor} ${styles.sobreMi}`} id="sobre-mi" tabIndex={-1} aria-labelledby="titulo-sobre-mi">
      <div className={styles.dividida}>
        <h2 id="titulo-sobre-mi">Soy Ryux Dev</h2>
        <div>
          <p>Soy desarrollador fullstack. Me centro en aplicaciones web y móviles, integración de inteligencia artificial y automatización de procesos.</p>
          <p>Hablarás directamente conmigo. Antes de proponer una solución, quiero entender cómo trabajas y qué necesitas cambiar. Te explicaré las opciones y sus límites para que puedas decidir con claridad.</p>
          <p>Me importa que el producto sea claro para quien lo usa, fácil de mantener y capaz de adaptarse cuando cambien tus necesidades.</p>
        </div>
      </div>
    </section>
  )
}

export function Preguntas({ contactoActivo }) {
  return (
    <section className={`${styles.seccion} ${styles.contenedor} ${styles.dividida}`} aria-labelledby="titulo-preguntas">
      <div>
        <h2 id="titulo-preguntas">Preguntas frecuentes</h2>
        <p>Lo que conviene saber antes de poner en marcha un proyecto.</p>
      </div>
      <div className={styles.preguntas}>
        {preguntas.map(([pregunta, respuesta], indice) => (
          <details key={pregunta}>
            <summary>{pregunta}<ChevronDown size={18} aria-hidden="true" /></summary>
            <p>{contactoActivo && indice === preguntas.length - 1
              ? 'Cuéntame tu idea desde el formulario. Revisaré si encaja con lo que puedo ofrecer y te propondré cómo dar el primer paso.'
              : respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
