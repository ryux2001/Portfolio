import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Eye, Images, LayoutGrid } from 'lucide-react';
import { proyectosVisibles } from '../../data/proyectos';
import GaleriaProyectos from '../GaleriaProyectos';
import { useAccessibility } from '../../context/AccessibilityContext';

export const Proyectos = ({ onOpenProject }) => {
  const [indice, setIndice] = useState(0);
  const [vista, setVista] = useState('galeria');
  const [galeriaAbierta, setGaleriaAbierta] = useState(false);
  const [proyectoGaleria, setProyectoGaleria] = useState(null);
  const { animacionesActivas } = useAccessibility();
  const proyecto = proyectosVisibles[indice];
  const hayVariosProyectos = proyectosVisibles.length > 1;

  if (!proyecto) return null;

  const cambiarProyecto = (direccion) => {
    setIndice((actual) => (actual + direccion + proyectosVisibles.length) % proyectosVisibles.length);
  };

  const abrirGaleria = (proyectoSeleccionado) => {
    setProyectoGaleria(proyectoSeleccionado);
    setGaleriaAbierta(true);
  };

  const abrirCaso = (evento, proyectoSeleccionado) => {
    if (
      !onOpenProject
      || evento.button !== 0
      || evento.metaKey
      || evento.ctrlKey
      || evento.shiftKey
      || evento.altKey
    ) return;

    evento.preventDefault();
    onOpenProject(`/proyectos/${proyectoSeleccionado.slug}`);
  };

  return (
    <section aria-labelledby="proyectos-titulo" className="w-full max-w-6xl">
      <div className="mb-5 flex flex-col gap-4 border-b border-[var(--color-hologram-soft)] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="proyectos-titulo" className="text-2xl font-bold uppercase tracking-[0.08em] text-white sm:text-3xl">Proyectos</h2>
          <p aria-live="polite" className="mt-1 font-mono text-xs text-[var(--color-hologram)]">
            {vista === 'galeria'
              ? `${String(indice + 1).padStart(2, '0')} / ${String(proyectosVisibles.length).padStart(2, '0')}`
              : `${String(proyectosVisibles.length).padStart(2, '0')} proyectos`}
          </p>
        </div>

        <div role="group" aria-label="Vista de proyectos" className="inline-flex self-start border border-[var(--color-hologram-soft)] bg-black/40 p-1 sm:self-auto">
          <button
            type="button"
            aria-pressed={vista === 'galeria'}
            onClick={() => setVista('galeria')}
            className={`inline-flex min-h-[40px] items-center justify-center gap-2 border px-3 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors sm:text-xs ${
              vista === 'galeria'
                ? 'border-[var(--color-hologram)] bg-[var(--color-hologram-soft)] text-white'
                : 'border-transparent text-[var(--color-hologram)] hover:border-[var(--color-hologram-soft)] hover:bg-[var(--color-hologram-faint)]'
            }`}
          >
            <Images size={15} aria-hidden="true" />
            Galería
          </button>
          <button
            type="button"
            aria-pressed={vista === 'cards'}
            onClick={() => setVista('cards')}
            className={`inline-flex min-h-[40px] items-center justify-center gap-2 border px-3 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors sm:text-xs ${
              vista === 'cards'
                ? 'border-[var(--color-hologram)] bg-[var(--color-hologram-soft)] text-white'
                : 'border-transparent text-[var(--color-hologram)] hover:border-[var(--color-hologram-soft)] hover:bg-[var(--color-hologram-faint)]'
            }`}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            Cards
          </button>
        </div>
      </div>

      {vista === 'galeria' ? (
        <>
          <motion.article
            key={proyecto.id}
            initial={animacionesActivas ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animacionesActivas ? 0.25 : 0 }}
            className="grid overflow-hidden border border-[var(--color-hologram-soft)] bg-black/70 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)]"
          >
            <button
              type="button"
              onClick={() => abrirGaleria(proyecto)}
              aria-label={`Ver galería de ${proyecto.titulo}`}
              className="group relative min-h-64 overflow-hidden border-b border-[var(--color-hologram-soft)] bg-black text-left lg:min-h-0 lg:border-b-0 lg:border-r"
            >
              <img
                src={proyecto.imagen}
                alt={`Vista previa de ${proyecto.titulo}`}
                className="absolute inset-0 size-full object-cover opacity-65 transition duration-500 group-hover:scale-[1.025] group-hover:opacity-40 group-focus-visible:scale-[1.025] group-focus-visible:opacity-40"
              />
              <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.12em] text-white">
                <span className="inline-flex items-center gap-2 border border-[var(--color-hologram)] bg-black/75 px-3 py-2 text-[var(--color-hologram)]">
                  <Eye size={16} /> Ver galería
                </span>
                <span className="text-[var(--color-hologram)]">{proyecto.galeria.length} capturas</span>
              </span>
            </button>

            <div className="flex min-w-0 flex-col p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <h3 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl">{proyecto.titulo}</h3>
                <span className="border border-[var(--color-hologram-soft)] bg-[var(--color-hologram-faint)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-hologram)]">{proyecto.estado}</span>
              </div>

              <div className="mb-5">
                <p id={`descripcion-proyecto-${proyecto.id}`} tabIndex="0" className="hologram-scrollbar max-h-48 overflow-y-auto pr-3 text-sm leading-6 text-[color:color-mix(in_srgb,var(--color-hologram)_88%,white)] sm:max-h-56 sm:text-[15px]">
                  {proyecto.descripcion}
                </p>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {proyecto.tecnologias.map((tech) => (
                  <span key={tech} className="border border-[var(--color-hologram-soft)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-hologram)]">{tech}</span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  href={`/proyectos/${proyecto.slug}`}
                  onClick={(evento) => abrirCaso(evento, proyecto)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--color-hologram)] bg-[var(--color-hologram-soft)] px-4 py-3 font-mono text-xs text-white transition-colors hover:bg-[var(--color-hologram)] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)]"
                >
                  Ver caso completo <ArrowRight size={15} />
                </a>
                {proyecto.url && (
                  <a href={proyecto.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--color-hologram-soft)] px-4 py-3 font-mono text-xs text-[var(--color-hologram)] transition-colors hover:border-[var(--color-hologram)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-hologram)]">
                    Visitar proyecto <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" disabled={!hayVariosProyectos} onClick={() => cambiarProyecto(-1)} className="project-navigation-button" aria-label="Proyecto anterior">
              <ChevronLeft size={20} /> Anterior
            </button>
            <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-hologram)] sm:flex">
              <Images size={15} /> Selecciona un proyecto
            </div>
            <button type="button" disabled={!hayVariosProyectos} onClick={() => cambiarProyecto(1)} className="project-navigation-button" aria-label="Proyecto siguiente">
              Siguiente <ChevronRight size={20} />
            </button>
          </div>
        </>
      ) : (
        <div className="hologram-scrollbar grid max-h-[min(52dvh,34rem)] grid-cols-1 gap-4 overflow-y-auto p-2 pr-3 sm:grid-cols-2 xl:grid-cols-3" aria-label="Todos los proyectos">
          {proyectosVisibles.map((proyectoCard, cardIndice) => (
            <motion.article
              key={proyectoCard.id}
              initial={animacionesActivas ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: animacionesActivas ? 0.25 : 0, delay: animacionesActivas ? cardIndice * 0.06 : 0 }}
              className="flex min-w-0 flex-col overflow-hidden border border-[var(--color-hologram-soft)] bg-black/65 transition-colors hover:border-[var(--color-hologram)]"
            >
              <button
                type="button"
                onClick={() => abrirGaleria(proyectoCard)}
                aria-label={`Abrir galería de ${proyectoCard.titulo}, ${proyectoCard.galeria.length} capturas`}
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-hologram-soft)] bg-black text-left"
              >
                <img
                  src={proyectoCard.imagen}
                  alt={`Vista previa de ${proyectoCard.titulo}`}
                  loading="lazy"
                  className="size-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.035] group-hover:opacity-100 group-focus-visible:scale-[1.035] group-focus-visible:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white sm:bottom-4 sm:left-4 sm:right-4">
                  <span className="inline-flex items-center gap-1.5 border border-[var(--color-hologram)] bg-black/75 px-2.5 py-2 text-[var(--color-hologram)]">
                    <Eye size={14} aria-hidden="true" /> Ver capturas
                  </span>
                  <span className="bg-black/60 px-2 py-1 text-[var(--color-hologram)]">{String(proyectoCard.galeria.length).padStart(2, '0')} imágenes</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold leading-tight text-white sm:text-xl">{proyectoCard.titulo}</h3>
                  <span className="shrink-0 border border-[var(--color-hologram-soft)] bg-[var(--color-hologram-faint)] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--color-hologram)]">
                    {proyectoCard.estado}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-6 text-[color:color-mix(in_srgb,var(--color-hologram)_88%,white)]">
                  {proyectoCard.descripcion}
                </p>

                <ul className="mb-5 flex flex-wrap gap-2" aria-label={`Tecnologías de ${proyectoCard.titulo}`}>
                  {proyectoCard.tecnologias.map((tech) => (
                    <li key={tech} className="border border-[var(--color-hologram-soft)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--color-hologram)]">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href={`/proyectos/${proyectoCard.slug}`}
                    onClick={(evento) => abrirCaso(evento, proyectoCard)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-[var(--color-hologram)] bg-[var(--color-hologram-soft)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.04em] text-white transition-colors hover:bg-[var(--color-hologram)] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hologram)] sm:text-xs"
                  >
                    Ver caso <ArrowRight size={14} aria-hidden="true" />
                  </a>
                  {proyectoCard.url && (
                    <a
                      href={proyectoCard.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar ${proyectoCard.titulo}`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-[var(--color-hologram-soft)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.04em] text-[var(--color-hologram)] transition-colors hover:border-[var(--color-hologram)] hover:bg-[var(--color-hologram-faint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hologram)] sm:text-xs"
                    >
                      Visitar web <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <GaleriaProyectos
        abierta={galeriaAbierta}
        proyecto={proyectoGaleria || proyecto}
        indiceInicial={0}
        onCerrar={() => setGaleriaAbierta(false)}
      />
    </section>
  );
};
