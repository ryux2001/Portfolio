# Landing comercial de ryux.dev

## Vista local

```sh
pnpm install
pnpm dev
```

Abrir `http://localhost:5173/servicios`. El portfolio se sigue sirviendo en `/`. Para comprobar la compilación y el sitio estático:

```sh
pnpm lint
pnpm build
pnpm preview
```

`node --test tests/servicios-contacto.test.js` comprueba que el servidor permanece cerrado por defecto y que solo confirma cuando el proveedor acepta el envío. Las pruebas sustituyen los servicios externos: no envían mensajes ni escriben en Upstash.

La vista compilada está en `http://localhost:4173/servicios`. Si un lanzador de scripts de pnpm falla en Windows, con las dependencias instaladas se pueden ejecutar directamente `node node_modules/vite/bin/vite.js`, `node node_modules/vite/bin/vite.js build`, `node node_modules/vite/bin/vite.js preview` y `node node_modules/eslint/bin/eslint.js .`.

Vite sirve la página estática. La función de contacto se ejecuta en Vercel (o con `vercel dev` en un proyecto previamente vinculado). Sin la función o sin su configuración, el formulario aparece desactivado.

La cabecera permanece visible al desplazar la página y subraya el enlace de la sección actual. El selector **Sistema / Claro / Oscuro** sigue por defecto la preferencia del dispositivo. Si se elige un tema manualmente, la preferencia se guarda en este navegador y solo afecta a `/servicios`.

## Arquitectura y edición

- `servicios.html` es la segunda entrada de Vite. Contiene los metadatos en español, canonical, Open Graph, Twitter Cards, `noindex` y datos estructurados de la página. `vercel.json` resuelve `/servicios` sin añadir un fallback general para otras rutas.
- `src/servicios/` contiene el layout, el menú, las secciones, el diagrama SVG, el formulario y sus hojas de estilo. La entrada de la landing no importa el CSS global ni los componentes del portfolio.
- `src/servicios/contenido.js` concentra los servicios, casos de uso, preguntas y proceso. Las fichas comerciales utilizan datos y capturas de los proyectos existentes, con explicaciones propias. La captura de VA-Routes muestra la pantalla de acceso sin datos de reparto.
- `public/servicios-assets/` contiene la marca y la imagen social. Esta última es un PNG de 1200 × 630 generado a partir del SVG original en `src/servicios/assets/social.svg`. Manrope se sirve localmente; su licencia OFL está junto a la fuente.
- `lib/servicios/contacto.js` comparte los campos y la validación con `api/servicios/contacto.js`. No se instalaron dependencias nuevas en el proyecto.

## Configuración de contacto

La función permanece cerrada por defecto. El `GET` solo devuelve disponibilidad y enlaces legales configurados. El `POST` rechaza el envío cuando falta alguna condición de activación. Las variables se configuran **solo en el servidor de Vercel**, sin prefijo `VITE_`.

| Variable | Uso |
| --- | --- |
| `SERVICIOS_CONTACT_ENABLED` | Dejar sin definir o en `false` hasta la autorización expresa. Se requiere exactamente `true` para abrir la captación. |
| `SERVICIOS_SITE_ORIGIN` | Origen HTTPS autorizado; por defecto `https://www.rynaldo.com`. |
| `SERVICIOS_PRIVACY_URL` | URL HTTPS de la política de privacidad aprobada, en el origen autorizado. |
| `SERVICIOS_LEGAL_URL` | URL HTTPS del aviso legal aprobado, en el mismo origen. |
| `SERVICIOS_FORMSPREE_ID` | Identificador de un formulario de Formspree dedicado a servicios. Configurar un destino de envío comercial separado. |
| `SERVICIOS_UPSTASH_URL` | URL HTTPS del endpoint REST de Upstash Redis. |
| `SERVICIOS_UPSTASH_TOKEN` | Token de servidor con permisos para el contador del limitador. |
| `SERVICIOS_RATE_LIMIT_SECRET` | Secreto aleatorio de al menos 32 caracteres para derivar las claves del limitador. |

El servidor comprueba origen, tipo y tamaño de la solicitud (hasta 16 KiB), campos, trampa antispam y lectura de privacidad antes de reenviar el contenido. Upstash aplica un máximo de cinco intentos por IP en una ventana de diez minutos; el contador se elimina al vencer y utiliza un identificador derivado, sin guardar la IP en claro. Solo se confirma el envío si Formspree lo acepta. La función no guarda solicitudes ni registra sus datos; la retención en Formspree y en el buzón de destino debe revisarse antes de abrirlo.

## Pendiente antes de abrir al público

1. Revisar las obligaciones legales y fiscales, publicar los textos aprobados y confirmar que el aviso junto al formulario y su casilla de lectura corresponden al tratamiento acordado.
2. Configurar Formspree y Upstash y verificar en un entorno autorizado el envío, el destino y la protección contra spam. Mientras tanto, mantener la captación cerrada y no publicar canales alternativos para solicitudes.
3. Eliminar `noindex` y añadir la URL a un sitemap solo cuando se apruebe la indexación. `noindex` no restringe el acceso: para una revisión privada, usar acceso protegido del entorno de pruebas.

Una evolución posible es incorporar casos de estudio con capturas y detalles actualizados conforme se puedan publicar, y publicar los canales profesionales confirmados en el footer.
