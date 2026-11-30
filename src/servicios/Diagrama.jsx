import styles from './servicios.module.css'

export function Diagrama() {
  return (
    <figure className={styles.diagrama}>
      <svg viewBox="0 0 520 360" role="img" aria-labelledby="diagrama-titulo diagrama-desc">
        <title id="diagrama-titulo">De una necesidad a una solución digital</title>
        <desc id="diagrama-desc">Una necesidad se conecta con el software a medida, que puede tomar la forma de una web o app, una integración de inteligencia artificial o una automatización.</desc>
        <defs>
          <pattern id="reticula-servicios" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="var(--reticula-diagrama)" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect width="520" height="360" fill="var(--lavanda)" />
        <rect width="520" height="360" fill="url(#reticula-servicios)" />
        <g fill="none" stroke="var(--trama-diagrama)" strokeWidth="1.25">
          <path d="M25 35V24H36m448 0h11v11M25 325v11h11m448 0h11v-11" />
          <path d="M154 181h41m128 0h33m0 0v-71a17 17 0 0 1 17-17h20m-37 88v71a17 17 0 0 0 17 17h20m-37-88h37" />
        </g>
        <path className={styles.recorrido} d="M154 181h41m128 0h33v-71a17 17 0 0 1 17-17h20" fill="none" stroke="var(--acento)" strokeWidth="2" pathLength="1" />
        <circle cx="356" cy="181" r="4" fill="var(--acento)" stroke="var(--lavanda)" strokeWidth="1.5" />
        <g stroke="var(--trama-diagrama)" fill="var(--panel-diagrama)">
          <rect x="39" y="151" width="115" height="60" rx="6" />
          <rect x="393" y="153" width="98" height="56" rx="6" />
          <rect x="393" y="241" width="98" height="56" rx="6" />
        </g>
        <rect x="195" y="137" width="128" height="88" rx="8" fill="var(--acento-fondo)" />
        <rect x="393" y="65" width="98" height="56" rx="6" fill="var(--panel-diagrama)" stroke="var(--acento)" />
        <g fill="none" stroke="var(--acento)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path d="M87 173h18m-9-9v18" />
          <path d="M435 80h15v12h-15zm0 4h15" />
          <path d="m442 166 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
          <path d="M435 261h14m-4-4 4 4-4 4" />
        </g>
        <g fill="none" stroke="var(--sobre-acento)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M253 159l-7 6 7 6m12-12 7 6-7 6m-4-15-4 18" />
        </g>
        <g fill="var(--tinta-diagrama)" textAnchor="middle" fontWeight="750" fontSize="12">
          <text x="96.5" y="198">Tu necesidad</text>
          <text x="442" y="108">Web / app</text>
          <text x="442" y="196">IA aplicada</text>
          <text x="442" y="284" fontSize="11">Automatización</text>
        </g>
        <text x="259" y="194" fill="var(--sobre-acento)" textAnchor="middle" fontWeight="750" fontSize="13">Software a medida</text>
      </svg>
      <figcaption><span>Un punto de partida</span><span>Distintas formas de resolverlo</span></figcaption>
    </figure>
  )
}
