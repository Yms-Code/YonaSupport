# YONA SUPPORT — Sitio personal / Freelancer

Sitio estático (HTML + CSS + JS, sin frameworks ni build) migrado desde Lovable
y preparado para publicarse gratis con **GitHub Pages**.

## Estructura

```
yonasupport/
├── index.html            # Terminal (inicio / hero)
├── blog.html             # Hangar de redacción (listado de artículos)
├── blog/                 # Un archivo HTML por artículo
│   ├── la-gran-solucion-digital.html
│   └── ...
├── desarrollo.html       # Hangar de desarrollo (servicios / aplicativos)
├── portafolio.html       # Artículos disponibles (catálogo)
├── contacto.html         # Redes + formulario (Google Forms con reCAPTCHA)
├── 404.html              # Página de error (GitHub Pages la usa automáticamente)
├── .nojekyll             # Desactiva Jekyll en GitHub Pages
└── assets/
    ├── css/styles.css    # Toda la estética (colores, glow, paneles, animaciones)
    ├── js/main.js        # Idioma ES/EN, menú móvil, reCAPTCHA
    └── img/              # Imágenes optimizadas (WebP/JPG) y favicon
```

## Publicar en GitHub Pages

1. Crea un repositorio (p. ej. `yonasupport` o `TU_USUARIO.github.io`).
2. Sube el contenido de esta carpeta a la rama `main`.
3. En **Settings → Pages**, elige *Deploy from a branch* → `main` / `(root)`.
4. El sitio quedará en `https://TU_USUARIO.github.io/yonasupport/`
   (o `https://TU_USUARIO.github.io/` si el repo se llama `TU_USUARIO.github.io`).

Todas las rutas son relativas, así que funciona en ambos casos y con dominio propio.

## Cómo editar contenido

| Qué                     | Dónde                                                        |
|-------------------------|--------------------------------------------------------------|
| Texto del inicio        | `index.html` → bloque `.hero`                                |
| Nuevo artículo          | Duplica un archivo de `blog/` y añade su tarjeta en `blog.html` |
| Servicios / proyectos   | `desarrollo.html` → copia un bloque `.project-card`         |
| Catálogo                | `portafolio.html` → copia un bloque `.shop-card`            |
| Redes sociales          | `contacto.html` (`.social-chip`) y el `<footer>` de cada página |
| Textos de menú/botones  | `assets/js/main.js` → objeto `I18N` (ES y EN)               |
| Colores                 | `assets/css/styles.css` → variables en `:root`              |

### Bilingüe (ES / EN)

- Textos cortos de interfaz: atributo `data-i18n="clave"` + diccionario en `main.js`.
- Contenidos largos: dos elementos hermanos, uno con `data-lang="es"` y otro con
  `data-lang="en"`. El CSS muestra solo el idioma activo.

## Pendientes importantes tras publicar

> **reCAPTCHA:** la clave del sitio está registrada para el dominio de Lovable.
> Entra a <https://www.google.com/recaptcha/admin>, abre la clave y añade tu nuevo
> dominio (`TU_USUARIO.github.io` o tu dominio propio). Sin esto, la verificación
> de la página de Contacto mostrará "dominio no válido".

> **AdSense / Analytics:** los IDs originales ya están incluidos en el `<head>`.
> En AdSense debes agregar y verificar el nuevo dominio.

## Cambios respecto al sitio original

- Se omitió la sección **CEO** (carta digital / CV), tal como se solicitó.
- Se omitió el panel de administración (`/box`), que dependía de Supabase.
- El contenido (artículos, servicios, catálogo, redes) ahora vive directamente
  en el HTML, sin base de datos.
