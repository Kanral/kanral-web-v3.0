# KANRAL — Design System & Visual Specification (`DESIGN.md`)

Especificación visual y técnica extraída del template original **Swiss Bubble Poster** (`astro-association-template.tsx`) y adaptada a **Kanral Studio**.

---

## 1. Principios de Diseño
- **Estética Póster Suizo**: Composición enmarcada dentro de un borde perimetral de color (`aa-frame`), tipografía display condensada de alto impacto, retículas con líneas finas (`1px solid var(--aa-line)`), y contraste editorial limpio.
- **Burbujas Generativas (`<canvas>`)**: Campos de burbujas con semilla determinista (`seed`), deriva orgánica, dispersión al pasar el cursor y *pop* interactivo al hacer clic.
- **Movimiento con Propósito**: Órbitas concéntricas detrás del Hero, brújula **KR** cuya aguja sigue al cursor en tiempo real, contadores animados al entrar en viewport y cintas cruzadas con parallax suave.

---

## 2. Sistema de Color y Tokens CSS (`--aa-*`)

El sistema soporta **4 paletas** intercambiables desde el navbar (`cobalt`, `aurora`, `nebula`, `solar`) y **Modo Oscuro / Claro** (`data-theme="dark" | "light"`).
**Paleta por defecto**: `cobalt` en **Modo Oscuro**.

### Paleta Principal: `Cobalt`
- **Accent (`--aa-blue`)**: `#2233ff` (en dark mode: `#8d9cff` / `#7f93ff` para contraste AA/AAA)
- **Frame (`--aa-frame`)**: `#8d9cff` (dark: `#141d52`)
- **Bubble Field (`colors`)**:
  `["#2f47ff", "#1a2cff", "#3d63ff", "#1e88ff", "#27b4f5", "#12d0ff", "#1fe3c0", "#41ef96", "#7f93ff", "#b5c3ff", "#dfe6ff", "#0f1fc4", "#5a46ff"]`

### Paletas Alternativas
| Paleta | Accent | Frame | Uso |
| :--- | :--- | :--- | :--- |
| **Aurora** | `#00876a` | `#86dcc2` | Verde esmeralda / cian |
| **Nebula** | `#6a22ff` | `#c3a8ff` | Violeta / magenta |
| **Solar** | `#e23d00` | `#ffb48c` | Naranja / ámbar |

### Superficies y Tintas
- **Dark Mode**:
  - `--aa-paper`: `#080c1a` (fondo principal de la hoja)
  - `--aa-ink`: `#f2f5f9` (texto principal)
  - `--aa-muted`: `rgba(242, 245, 249, 0.65)` (texto secundario)
  - `--aa-line`: `rgba(141, 156, 255, 0.18)` (bordes y divisores `1px`)
- **Light Mode**:
  - `--aa-paper`: `#ffffff`
  - `--aa-ink`: `#0b1026`
  - `--aa-muted`: `rgba(11, 16, 38, 0.62)`
  - `--aa-line`: `rgba(34, 51, 255, 0.16)`

---

## 3. Tipografía y Escala
- **Display (`--aa-display`)**: `'Space Grotesk', system-ui, sans-serif` — pesos `700`–`800`, `letter-spacing: -0.03em`, `line-height: 0.96`.
- **Body (`--aa-body`)**: `'Figtree', system-ui, sans-serif` — pesos `400`–`600`, `line-height: 1.6`.
- **Mono (`--aa-mono`)**: `'JetBrains Mono', ui-monospace, monospace` — para etiquetas `aa-label`, códigos `#01`–`#04`, metadata y métricas.
- **Titulares (`aa-h2`)**: `clamp(2rem, 4.8cqi, 3.8rem)`
- **Bajada (`aa-lede`)**: `clamp(1rem, 1.5cqi, 1.22rem)`

---

## 4. Layout y Contenedores
- **Marco Perimetral (`.aa-frame`)**: Envuelve toda la página con un padding de `clamp(10px, 1.8vw, 22px)` en el color `--aa-frame`.
- **Hoja Interior (`.aa-sheet`)**: Contenedor redondeado (`border-radius: 16px`), fondo `--aa-paper`, `container-type: inline-size` para que toda la tipografía y grillas respondan con `cqi` (container query units).
- **Ancho de Secciones (`.aa-in`)**: Todas las secciones internas usan `.aa-in` (`max-width: 1200px`, centrado) y `.aa-pad` para mantener alineación vertical perfecta.

---

## 5. Catálogo de Componentes
1. **Navbar Sticky (`.aa-nav`)**:
   - Izquierda: `LogoMark` (**KR** dentro de anillo con flecha que sigue al cursor) + wordmark SVG oficial de Kanral (`/brand/kanral-wordmark-light.svg`).
   - Centro: Enlaces de sección en mayúsculas (`NOSOTROS`, `SERVICIOS`, `HERRAMIENTAS`, `EQUIPO`).
   - Derecha: Selector de 4 paletas (`.aa-swatches`), toggle Light/Dark y CTA principal.
2. **Hero Wordmark con Burbujas (`.aa-wm`)**:
   - Wordmark SVG oficial de Kanral usado como máscara (`maskImage`) sobre el `<canvas>` de burbujas (`density={2}`, `scale={0.4}`), con órbitas concéntricas detrás y `LogoMark` **KR** a la derecha.
3. **Banda de Burbujas + Cintas Cruzadas (`.aa-band` / `.aa-ribbons`)**:
   - Banda horizontal de burbujas con el isotipo **KR** calado en el centro.
   - Cintas diagonales cruzadas con texto continuo (`kanral.com` + `LogoMark` **KR**).
4. **Tarjetas Numeradas con Hover de Burbujas (`.aa-card` / `.kanral-bcard`)**:
   - Número gigante (`01`–`04`), badge de estado, barra de progreso y banda superior de burbujas que se revela al hacer hover.
   - **Regla de Armonía Cromática en Burbujas**: Las cabeceras de burbujas en tarjetas secundarias reciben el array `colors` completo de la paleta activa (`colors[0]` como fondo sólido y `colors[1..n]` como círculos sólidos 100% opacos de tamaños variados, igual que `<Bubbles>` en Servicios; nunca `rgba` monocromáticos).
5. **Vertical Tabs (`Cómo trabajamos`)**:
   - Columna izquierda con 4 pestañas interactivas (`#01`–`#04`) y columna derecha con panel amplio de detalle y cabecera de burbujas Cobalt.
6. **Herramientas Gratis (4 Mini-Servicios Interactivos)**:
   - *Auditoría GEO*, *Diagnóstico de Madurez*, *Calculadora de ROI* y *Recomendador*, con gráficos SVG minimalistas y modal interactivo.
7. **Fundadores (`Liderazgo`)**:
   - Tarjetas clicables con foto (`/team/rodrigo.webp`, `/team/victor.webp`) que abren un modal/dossier completo con cita, bio y stack tecnológico.
8. **Footer**:
   - Banda de burbujas con isotipo **KR** calado centrado, tagline, enlaces y botón `BACK TO TOP ↑`.
