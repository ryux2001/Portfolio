import { proyectosVisibles } from '../data/proyectos.jsx'

export const navegacion = [
  { id: 'servicios', texto: 'Servicios' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'proceso', texto: 'Proceso' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'contacto', texto: 'Contacto' },
]

export const servicios = [
  {
    id: 'web',
    titulo: 'Desarrollo de aplicaciones web',
    beneficio: 'Lanza un producto, mejora tu presencia en internet o reúne el trabajo de tu equipo en una herramienta hecha a medida.',
    posibilidades: ['Aplicaciones y webs profesionales', 'Plataformas SaaS', 'Paneles de administración y herramientas internas', 'Integraciones con APIs y servicios externos'],
  },
  {
    id: 'movil',
    titulo: 'Desarrollo de aplicaciones móviles',
    beneficio: 'Lleva tu servicio al móvil o valida tu idea con una primera versión centrada en lo imprescindible.',
    posibilidades: ['Apps multiplataforma y personalizadas', 'Producto mínimo viable (MVP)', 'Integración con servicios de backend', 'Digitalización de productos y servicios'],
  },
  {
    id: 'ia',
    titulo: 'Inteligencia artificial',
    beneficio: 'Ahorra tiempo al consultar información o trabajar con documentos. Primero valoro si la IA tiene sentido para tu caso.',
    posibilidades: ['Integración de modelos en apps nuevas o existentes', 'Asistentes y herramientas a medida', 'Procesamiento y análisis de documentos', 'Agentes para flujos acotados, según viabilidad'],
  },
  {
    id: 'automatizacion',
    titulo: 'Automatización de procesos',
    beneficio: 'Dedica menos tiempo a copiar, comprobar o trasladar información entre las herramientas que ya usas.',
    posibilidades: ['Automatización de tareas repetitivas', 'Integraciones entre aplicaciones', 'Flujos de trabajo automatizados', 'Sincronización y procesamiento de datos'],
  },
]

export const casosDeUso = [
  { situacion: 'Tengo una idea para una app y no sé por dónde empezar.', respuesta: 'Definimos qué debe hacer la primera versión.' },
  { situacion: 'Pierdo tiempo repitiendo tareas manuales.', respuesta: 'Identifico qué pasos se pueden automatizar.' },
  { situacion: 'Mis herramientas no se comunican entre sí.', respuesta: 'Estudio cómo conectar servicios y sincronizar sus datos.' },
  { situacion: 'Quiero incorporar IA a una aplicación existente.', respuesta: 'Reviso qué tarea concreta puede mejorar y cómo evaluarla.' },
  { situacion: 'Necesito una herramienta interna de gestión.', respuesta: 'Diseño un espacio de trabajo alrededor de tu proceso.' },
  { situacion: 'Quiero validar una idea antes de invertir más.', respuesta: 'Acotamos un MVP que puedas probar con personas reales.' },
  { situacion: 'Quiero dejar de llevar un proceso en papel o por correo.', respuesta: 'Ordenamos el flujo y lo trasladamos a una herramienta digital.' },
]

const casosDeProyecto = [
  {
    slug: 'corexscoring',
    tipo: 'Aplicación web',
    problema: 'Comparar componentes y equipos obliga a cruzar especificaciones y precios de distintas piezas.',
    solucion: 'Construí un catálogo con puntuaciones, comparativas y un asistente de IA con contexto de la plataforma para consultar piezas y proponer builds.',
    funciones: ['Catálogo y puntuaciones por criterio', 'Comparativas de componentes y equipos', 'Asistente de IA con contexto para proponer builds'],
    captura: { archivo: '/ImagenesProyectos/ComponentsPC/Imagen-1.png', ancho: 1902, alto: 934, alt: 'Catálogo de CoreXScoring con fichas de procesadores y tarjetas gráficas, precios y controles de comparación' },
  },
  {
    slug: 'blocknize',
    tipo: 'App móvil y multiplataforma',
    problema: 'Organizar la semana por bloques horarios sin depender de suscripciones ni publicidad, viendo la tarea actual de un vistazo.',
    solucion: 'Desarrollé una agenda local-first en Android con widgets y modo concentración, conectada a un backend en Neon para compartirla en escritorio y web.',
    funciones: ['Bloques semanales, historial y modo concentración', 'Widgets Android con tarea actual y tiempo restante', 'Clientes Android, escritorio y web con Neon'],
    captura: { ancho: 1080, alto: 2400, alt: 'Pantalla de inicio de BlockNize en Android mostrando los bloques del día, horarios y tareas completadas' },
  },
  {
    slug: 'va-routes',
    tipo: 'Aplicación móvil',
    problema: 'Los chóferes nuevos tienen dificultad para memorizar códigos, ubicaciones y orden de las rutas fijas de reparto.',
    solucion: 'Desarrollé una app en uso diario por cinco empleados para consultar paradas, personalizar el orden del recorrido y navegar con Google Maps.',
    funciones: ['Acceso mediante código de ruta', 'Orden predefinido y personalizable de paradas', 'Navegación directa con Google Maps'],
    captura: { ancho: 923, alto: 2000, alt: 'Pantalla de inicio de VA-Routes con campos de acceso sin datos introducidos' },
  },
]

export const proyectos = casosDeProyecto
  .map(({ slug, captura, ...caso }) => {
    const proyectoBase = proyectosVisibles.find((proyecto) => proyecto.slug === slug)
    if (!proyectoBase) return null
    const { titulo, tecnologias, imagen, url } = proyectoBase
    return {
      ...caso,
      slug,
      titulo,
      tecnologias: tecnologias.map((tecnologia) => tecnologia === 'AI' ? 'IA' : tecnologia),
      captura: { archivo: imagen, ...captura },
      url,
    }
  })
  .filter(Boolean)

export const proceso = [
  { titulo: 'Descubrimiento', descripcion: 'Hablamos de tu idea, de lo que te está frenando y de qué te gustaría conseguir.' },
  { titulo: 'Propuesta', descripcion: 'Te propongo una solución y concreto el alcance, el presupuesto, los plazos y los entregables.' },
  { titulo: 'Diseño y planificación', descripcion: 'Defino los recorridos de usuario, la arquitectura y las funciones que necesita el producto.' },
  { titulo: 'Desarrollo', descripcion: 'Construyo la solución por etapas, comparto avances e incorporo tus comentarios.' },
  { titulo: 'Entrega', descripcion: 'Realizo las pruebas, despliego el producto y te entrego la documentación acordada.' },
  { titulo: 'Evolución', descripcion: 'Si lo necesitas, podemos acordar mantenimiento, soporte o nuevas funcionalidades.' },
]

export const preguntas = [
  ['¿Qué tipo de proyectos puedes desarrollar?', 'Desarrollo aplicaciones web y móviles, herramientas internas, integraciones de IA y automatizaciones. En el primer contacto valoramos si puedo resolver lo que necesitas.'],
  ['¿Cuánto cuesta desarrollar una aplicación?', 'Depende del alcance, las integraciones y el nivel de acabado. Después de entender el proyecto te preparo una propuesta con un presupuesto personalizado.'],
  ['¿Cuánto tiempo puede durar un proyecto?', 'Depende de lo que haya que construir y de si ya existen datos, diseños o herramientas que podamos reutilizar. Te propongo un calendario cuando el alcance esté definido.'],
  ['¿Necesito tener mi idea completamente definida?', 'No. Puedes empezar contándome el problema o el resultado que buscas. A partir de ahí podemos priorizar qué incluir en la primera versión.'],
  ['¿Puedes integrar IA en una aplicación existente?', 'Sí, si la aplicación y sus datos lo permiten. Primero reviso el acceso, la privacidad y cómo comprobar que la integración ayuda en la tarea prevista.'],
  ['¿Puedes automatizar procesos de mi negocio?', 'Puedo ayudarte a detectar pasos repetitivos y a conectar herramientas. La viabilidad depende de cómo funciona el proceso y de los accesos que ofrecen los servicios implicados.'],
  ['¿Ofreces mantenimiento después de la entrega?', 'Podemos acordar soporte, mantenimiento o mejoras después de la entrega. El alcance y las condiciones se definen por separado.'],
  ['¿Cómo empezamos a trabajar juntos?', 'Cuéntame tu idea desde el formulario o escríbeme directamente por WhatsApp, correo o Instagram. Revisaré tu caso y te propondré cómo dar el primer paso.'],
]

export const canalesContacto = {
  email: 'rynaldobuxeng@gmail.com',
  whatsapp: 'https://wa.me/34654638196',
  instagram: 'https://www.instagram.com/ryux.dev/',
  github: 'https://github.com/ryux2001',
}
