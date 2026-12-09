import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Lightbulb, Target, Wrench, Layers3, Compass, Images } from 'lucide-react';
import { proyectosVisibles } from '../data/proyectos';
import GaleriaProyectos from './GaleriaProyectos';

const apartados = [
  { clave: 'origen', titulo: 'De dónde nace', icono: Lightbulb },
  { clave: 'problema', titulo: 'El problema que aborda', icono: Target },
  { clave: 'construccion', titulo: 'Cómo está construido', icono: Wrench },
  { clave: 'tecnologias', titulo: 'Decisiones tecnológicas', icono: Layers3 },
  { clave: 'futuro', titulo: 'Qué podría venir después', icono: Compass },
];

const linkInterno = (evento, href, onNavigate) => {
  if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
  evento.preventDefault();
  onNavigate(href);
};

export default function PaginaProyecto({ slug, onNavigate }) {
  const [galeriaAbierta, setGaleriaAbierta] = useState(false);
  const [indiceGaleria, setIndiceGaleria] = useState(0);
  const [esVertical, setEsVertical] = useState(false);
  const tituloRef = useRef(null);
  const indice = proyectosVisibles.findIndex((proyecto) => proyecto.slug === slug);
  const proyecto = proyectosVisibles[indice];

  useEffect(() => {
    setEsVertical(false);
    setIndiceGaleria(0);
  }, [slug]);

  const abrirGaleria = (indiceInicial = 0) => {
    setIndiceGaleria(indiceInicial);
    setGaleriaAbierta(true);
  };

  useEffect(() => {
    if (!proyecto) return;
    document.title = `${proyecto.titulo} · Rynaldo Bux`;
    tituloRef.current?.focus();
    return () => {
      document.title = 'Rynaldo Bux · Desarrollador Web';
    };
  }, [proyecto]);

  if (!proyecto) {
    return (
      <section className="mx-auto w-full max-w-3xl py-10 text-left" aria-labelledby="proyecto-no-encontrado">
        <h1 id="proyecto-no-encontrado" className="mb-3 text-3xl font-bold text-white">No encuentro ese proyecto</h1>
        <p className="mb-6 leading-7 text-[color:color-mix(in_srgb,var(--color-hologram)_84%,white)]">Puede que el enlace haya cambiado o que el proyecto ya no esté disponible.</p>
        <a href="/" onClick={(evento) => linkInterno(evento, '/', onNavigate)} className="project-navigation-button inline-flex"> <ArrowLeft size={17} /> Volver al portfolio</a>
      </section>
    );
  }

  const anterior = proyectosVisibles[(indice - 1 + proyectosVisibles.length) % proyectosVisibles.length];
  const siguiente = proyectosVisibles[(indice + 1) % proyectosVisibles.length];

  return (
    <article className="mx-auto w-full max-w-5xl text-left" aria-labelledby="detalle-proyecto-titulo">
      <a href="/" onClick={(evento) => linkInterno(evento, '/', onNavigate)} className="mb-6 inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-hologram)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)]">
        <ArrowLeft size={16} /> Volver a proyectos
      </a>

      <header className="grid gap-6 border-b border-[var(--color-hologram-soft)] pb-7 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.85fr)] md:items-end">
        <div>
          <h1 id="detalle-proyecto-titulo" ref={tituloRef} tabIndex="-1" className="text-3xl font-bold leading-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)] sm:text-5xl">{proyecto.titulo}</h1>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
            {proyecto.tecnologias.map((tecnologia) => <span key={tecnologia} className="border border-[var(--color-hologram-soft)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-hologram)]">{tecnologia}</span>)}
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs text-[color:color-mix(in_srgb,var(--color-hologram)_88%,white)]">
          <p><span className="mr-2 text-white">Estado actual</span>{proyecto.estado}</p>
          <p><span className="mr-2 text-white">Prioridad personal</span>{proyecto.prioridad}</p>
        </div>
      </header>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-[color:color-mix(in_srgb,var(--color-hologram)_84%,white)]">{proyecto.situacionActual}</p>

      <figure className="my-7 overflow-hidden border border-[var(--color-hologram-soft)] bg-black/80">
        {esVertical && proyecto.galeria.length > 1 ? (
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-3 sm:gap-5 sm:p-6">
            {proyecto.galeria.slice(0, 3).map((captura, i) => (
              <button
                key={captura}
                type="button"
                onClick={() => abrirGaleria(i)}
                aria-label={`Ampliar captura ${i + 1} de ${proyecto.titulo}`}
                className="group flex items-center justify-center overflow-hidden border border-[var(--color-hologram-soft)] bg-black p-1.5 transition-colors hover:border-[var(--color-hologram)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hologram)]"
              >
                <img
                  src={captura}
                  alt={`Captura ${i + 1} de ${proyecto.titulo}`}
                  onLoad={i === 0 ? (e) => setEsVertical(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth) : undefined}
                  className="max-h-[28rem] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center p-2 sm:p-4">
            <img
              src={proyecto.imagen}
              alt={`Captura de ${proyecto.titulo}`}
              onLoad={(e) => setEsVertical(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)}
              className="mx-auto max-h-[34rem] w-auto max-w-full object-contain"
            />
          </div>
        )}
        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-hologram-soft)] px-4 py-2 font-mono text-[10px] text-[color:color-mix(in_srgb,var(--color-hologram)_78%,white)]">
          <span>Vista del proyecto</span>
          <button type="button" onClick={() => abrirGaleria(0)} className="inline-flex min-h-11 items-center gap-2 px-2 text-xs text-[var(--color-hologram)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-hologram)]"><Images size={15} /> Ver las {proyecto.galeria.length} capturas</button>
        </figcaption>
      </figure>

      <p className="mb-8 max-w-3xl text-base leading-7 text-[color:color-mix(in_srgb,var(--color-hologram)_90%,white)] sm:text-lg">{proyecto.descripcion}</p>

      <div className="divide-y divide-[var(--color-hologram-soft)] border-y border-[var(--color-hologram-soft)]">
        {apartados.map(({ clave, titulo, icono: Icono }) => (
          <section key={clave} className="grid gap-3 py-6 sm:grid-cols-[minmax(10rem,0.65fr)_minmax(0,1.35fr)] sm:gap-8">
            <h2 className="flex items-start gap-2 text-lg font-semibold text-white sm:text-xl"><Icono aria-hidden="true" size={18} className="mt-1 shrink-0 text-[var(--color-hologram)]" />{titulo}</h2>
            <p className="max-w-prose text-sm leading-7 text-[color:color-mix(in_srgb,var(--color-hologram)_84%,white)] sm:text-[15px]">{proyecto.caso[clave]}</p>
          </section>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {proyecto.url && <a href={proyecto.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-[var(--color-hologram)] bg-[var(--color-hologram-soft)] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:bg-[var(--color-hologram)] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)]">Visitar proyecto <ExternalLink size={15} /></a>}
        <a href="/" onClick={(evento) => linkInterno(evento, '/', onNavigate)} className="inline-flex min-h-11 items-center gap-2 border border-[var(--color-hologram-soft)] px-4 py-2.5 font-mono text-xs text-[var(--color-hologram)] transition-colors hover:border-[var(--color-hologram)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)]">Volver a proyectos</a>
      </div>

      {proyectosVisibles.length > 1 && (
        <nav aria-label="Otros proyectos" className="mt-8 grid gap-3 border-t border-[var(--color-hologram-soft)] pt-5 sm:grid-cols-2">
          {[anterior, siguiente].map((otroProyecto, posicion) => (
            <a key={`${posicion}-${otroProyecto.slug}`} href={`/proyectos/${otroProyecto.slug}`} onClick={(evento) => linkInterno(evento, `/proyectos/${otroProyecto.slug}`, onNavigate)} className="group flex min-h-14 items-center justify-between gap-3 border border-[var(--color-hologram-soft)] px-4 py-3 text-sm text-white transition-colors hover:border-[var(--color-hologram)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hologram)]">
              <span className="flex flex-col gap-1"><span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-hologram)]">{posicion === 0 ? 'Anterior' : 'Siguiente'}</span>{otroProyecto.titulo}</span>
              <ArrowRight size={17} className="shrink-0 text-[var(--color-hologram)] transition-transform group-hover:translate-x-1" />
            </a>
          ))}
        </nav>
      )}
      <GaleriaProyectos abierta={galeriaAbierta} proyecto={proyecto} indiceInicial={indiceGaleria} onCerrar={() => setGaleriaAbierta(false)} />
    </article>
  );
}
