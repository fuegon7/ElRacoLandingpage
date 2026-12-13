# El RACÓ

Landing y carta estáticas con Astro. El sitio público usa componentes Astro, CSS y pequeños scripts del navegador. TinaCMS edita el contenido versionado como JSON.

## Desarrollo

Usa Node.js 24 para trabajar con Astro y TinaCMS.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

| Idioma | Landing | Carta |
| --- | --- | --- |
| Castellano | `/` | `/carta/` |
| Català | `/ca/` | `/ca/carta/` |
| English | `/en/` | `/en/menu/` |

El resultado de producción queda en `dist/`. Configura `SITE_URL` en el entorno de compilación con la URL pública para generar los enlaces canonical y hreflang.

## Edición con TinaCMS

Ejecuta `npm run dev:cms` y abre `http://localhost:4321/admin/index.html`. Los cambios guardados aparecen en `content/`. Los documentos `es`, `ca` y `en` contienen los textos de cada idioma. Los datos compartidos del negocio y las fotos principales están en `content/business/general.json`.

Usa el mismo identificador al traducir un plato o una categoría. Los identificadores de platos destacados del documento del negocio se buscan en la carta de cada idioma. Los precios e ingredientes se guardan en la carta de cada idioma.

Para publicar el panel, conecta el repositorio a TinaCloud, configura `TINA_BRANCH`, `TINA_CLIENT_ID` y `TINA_TOKEN` según `.env.example` y compila con `npm run build:cms`. Configura un nuevo despliegue cuando cambie el contenido de la rama publicada. El panel permite la edición mediante formularios.

La exportación contiene un teléfono de demostración y datos de ubicación, precios y alérgenos de muestra. Una vez confirmados los datos de las tres cartas, puedes desactivar el aviso de demostración desde los datos compartidos del negocio.

### Publicación del panel

Publica `dist/`. `npm run build` excluye siempre `/admin/`. Usa `npm run build:cms` para incluir el panel una vez conectado el repositorio a TinaCloud. Ejecuta el servidor de edición local solo en localhost. Guarda `TINA_TOKEN` como secreto del entorno de compilación y versiona `tina/tina-lock.json` cuando cambie el esquema.

Las imágenes del editor se guardan en `public/assets/`. El archivo `public/_headers` aplica cabeceras a `/assets/*` en alojamientos con soporte para ese formato, como Netlify o Cloudflare Pages. En otros alojamientos, configura las mismas cabeceras en el servidor o CDN. El panel usa los permisos de colaborador de TinaCloud y puede guardar en una rama editorial si el proyecto usa ese flujo.

### Horario, promociones y reseñas

En **Datos compartidos del negocio** puedes cambiar el horario semanal. Deja los dos turnos vacíos en los días de cierre. La dirección y las coordenadas también se gestionan ahí.

Añade el nombre o texto de la oferta en los idiomas correspondientes dentro de **Página principal por idioma** y activa **Mostrar promociones** en los datos compartidos. La hamburguesa del mes tiene sus propios campos y se muestra con independencia de las promociones.

La sección de ubicación muestra el enlace de reseñas cuando se guarda la ficha oficial de Google. El campo de valoración es opcional y debe actualizarse cuando cambie la nota.

### Aviso legal

El pie enlaza al aviso legal en cada idioma. Actualiza los campos de la colección **Aviso legal** en TinaCMS antes de publicar la versión definitiva. El domicilio debe identificar la dirección completa. Los campos registrales, de autorización previa y de códigos de conducta se rellenan cuando correspondan al titular o a su actividad.

## GitHub Pages

El workflow **Deploy Astro to GitHub Pages** comprueba los tipos, compila con la acción oficial de Astro y prepara `dist/`. Se ejecuta al subir cambios a `main` y también se puede lanzar manualmente. El despliegue se ejecuta en `main` cuando el repositorio tiene Pages activado con **GitHub Actions** como origen. GitHub exige un plan compatible para publicar desde un repositorio privado.

La URL prevista es `https://fuegon7.github.io/ElRacoLandingpage/`. El workflow define `SITE_URL` y `SITE_BASE_PATH` para ese destino. El desarrollo local y las compilaciones de otros alojamientos usan la raíz por defecto. Si cambia el destino, ajusta las dos variables del workflow.

Pages publica la versión estática con `npm run build`. El panel de TinaCMS y sus credenciales quedan fuera de ese despliegue.

## Mapa de ubicación

El mapa de **Dónde estamos** usa MapLibre y los mapas vectoriales de OpenFreeMap/OpenStreetMap. Las coordenadas se editan en **Datos compartidos del negocio** de TinaCMS. El mapa se carga automáticamente al acercarse a la sección y el enlace a Google Maps permite abrir la ruta por separado.
