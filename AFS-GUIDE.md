# AFS v16 — Developer Guide
### Comprehensive Implementation Standards & Workflow

---

## 1. Initial Setup

```bash
npm install
```

Configure `afs.config.mjs` — the only file you change per project:

```js
export const MODE = 'per-component'; // 'single' | 'per-page' | 'per-component'
export const CRITICAL = true;        // Set false for intranets/admin tools
```

```bash
npm run dev
```

---

## 2. CSS Modes Comparison

| Mode | Output | Best For |
|---|---|---|
| `single` | `app.css` | Small sites / quick projects |
| `per-page` | One CSS per page | Large sites with unique page designs |
| `per-component` | Individual component files | Drupal, WP, Laravel, .NET integrations |

> Change mode in `afs.config.mjs`, then restart `npm run dev`.

---

## 3. Creating a New Page

```bash
npm run page services
```

This generates three files automatically:

| File | Purpose |
|---|---|
| `src/pages/services.pug` | Page template — add content here |
| `src/sass/pages/services.scss` | Page-specific SCSS (per-page mode) |
| `src/sass/layers/_services.scss` | Page styles auto-imported in single mode |

Edit the `.pug` file to include components and fill `block content`.

> **Note on preview files:** `npm run new` creates `*.preview.html` and `*.data.preview.js`
> as placeholders for `npm run showcase`. Both are safe to delete — they have zero
> effect on `npm run dev` or `npm run build`.

---

## 4. Component Implementation (Complete 4-Step Process)

```bash
npm run new testimonial
```

**Step 1 — The Mixin** (`src/components/testimonial/_testimonial.pug`)

```pug
mixin testimonial(data)
  section.testimonial
    .container
      h2.testimonial-title= data.title
      p.testimonial-text= data.text
```

**Step 2 — The Styles** (`src/components/testimonial/testimonial.scss`)

```scss
@use '../../sass/utilities/mixins' as *;

@layer components {
  .testimonial {
    padding-block: var(--space-section);

    &-title { font-size: var(--text-3xl); }
  }
}
```

> Always wrap component styles in `@layer components {}`. This places your styles above
> Bootstrap in the cascade, so your rules always win without needing `!important`.

**Step 3 — Include and Call in Page**

```pug
//- In your page .pug file
include ../components/testimonial/_testimonial.pug

block content
  +testimonial({ title: 'What our clients say', text: '...' })
```

**Step 4 — Link CSS (Per-Component Mode Only)**

```pug
//- In page block componentcss
block componentcss
  link(rel="stylesheet" href="assets/css/components/testimonial.css")
```

---

## 5. Design Tokens

All tokens are CSS custom properties defined globally in `src/sass/tokens/`.
Use these in component SCSS — never hardcode raw values.

### Colors

```scss
/* Brand */
var(--color-primary)          /* purple  #925592 — headings, active nav, buttons  */
var(--color-action)           /* green   #2A845A — Book Now CTA, hover states     */
var(--color-teal)             /* teal    #62A7A4 — dividers, borders, decorative  */

/* Text */
var(--color-text-primary)     /* #000000 — body text, headings                   */
var(--color-text-secondary)   /* #525252 — paragraph text, descriptions           */
var(--color-text-muted)       /* #a3a3a3 — captions, labels, placeholders         */
var(--color-text-on-dark)     /* #ffffff — text on dark/colored backgrounds       */

/* Backgrounds */
var(--color-bg-body)          /* #ffffff — page background                        */
var(--color-bg-subtle)        /* #EEEEF1 — section alternates, card backgrounds   */
var(--color-bg-muted)         /* #F2F2F2 — input backgrounds, light areas         */
var(--color-bg-teal)          /* #EDF6F6 — teal-tinted section backgrounds        */

/* Borders */
var(--color-border)           /* #E8E8E8 — standard borders, dividers             */
var(--color-border-menu)      /* #F0F0F0 — navigation borders                     */
var(--color-border-soft)      /* rgba(232,232,232,0.5) — subtle/ghost borders     */
```

### Typography

```scss
/* Font families */
var(--font-primary)    /* QF — body text                    */
var(--font-display)    /* QF — headings                     */
var(--font-mono)       /* Courier New — code blocks         */

/* Font sizes (all fluid — scale with viewport) */
var(--text-xs)         /* 11→12px   */
var(--text-sm)         /* 13→14px   */
var(--text-base)       /* 15→16px   */
var(--text-md)         /* 16→18px   */
var(--text-lg)         /* 18→20px   */
var(--text-xl)         /* 20→24px   */
var(--text-2xl)        /* 24→32px   */
var(--text-3xl)        /* 30→42px   */
var(--text-4xl)        /* 36→52px   */
var(--text-5xl)        /* 48→80px   */

/* Font weights */
var(--font-light)      /* 200 */
var(--font-thin)       /* 300 */
var(--font-regular)    /* 400 */
var(--font-medium)     /* 500 */
var(--font-semi)       /* 600 */
var(--font-bold)       /* 700 */

/* Line heights */
var(--leading-tight)   /* 1.2  — headings       */
var(--leading-normal)  /* 1.6  — body text      */
var(--leading-loose)   /* 1.8  — relaxed text   */

/* Letter spacing */
var(--tracking-tight)  /* -0.025em */
var(--tracking-wide)   /*  0.05em  */
```

### Spacing

```scss
/* Rem scale */
var(--space-1)    /*  4px  */    var(--space-2)    /*  8px  */
var(--space-3)    /* 12px  */    var(--space-4)    /* 16px  */
var(--space-5)    /* 20px  */    var(--space-6)    /* 24px  */
var(--space-8)    /* 32px  */    var(--space-10)   /* 40px  */
var(--space-12)   /* 48px  */    var(--space-16)   /* 64px  */
var(--space-20)   /* 80px  */    var(--space-24)   /* 96px  */

/* Section spacing (fluid — responds to viewport) */
var(--section-padding-y)   /* clamp(2rem, 5vw, 5rem) */

/* Border radius */
var(--radius-sm)    /*  4px  */    var(--radius-md)    /*  8px  */
var(--radius-lg)    /* 12px  */    var(--radius-xl)    /* 16px  */
var(--radius-2xl)   /* 24px  */    var(--radius-full)  /* 9999px — pill/circle */

/* Shadows */
var(--shadow-sm)   /* subtle lift        */
var(--shadow-md)   /* card shadow        */
var(--shadow-lg)   /* dropdown shadow    */
var(--shadow-xl)   /* modal/overlay      */

/* Z-index scale */
var(--z-dropdown)  /* 100  */
var(--z-sticky)    /* 200  */
var(--z-overlay)   /* 300  */
var(--z-modal)     /* 400  */
```

---

## 6. SCSS Mixins Library

Import in any component SCSS: `@use '../../sass/utilities/mixins' as *;`

| Category | Usage |
|---|---|
| Responsive | `@include respond-to('md')` · `'lg'` · `'xl'` |
| Fluid Typography | `fluid-px(18, 32)` · `@include fluid-steps(font-size, (16px, 24px, 36px))` |
| Layout Helpers | `@include flex-center` · `@include flex-between` · `@include img-cover` |
| Spacing / Position | `@include margin-inline(auto)` · `@include visually-hidden` |
| Interactions | `@include truncate(2)` · `@include hover-anim` |

```scss
// Responsive breakpoints
@include respond-to('md') { ... }   // 768px+
@include respond-to('lg') { ... }   // 1024px+
@include respond-to('xl') { ... }   // 1280px+

// Fluid font size — 2 values
font-size: fluid-px(18, 32);

// Fluid font size — multiple steps across breakpoints
@include fluid-steps(font-size, (16px, 24px, 36px));

// Layout
@include flex-center;      // display flex + align center + justify center
@include flex-between;     // display flex + align center + justify space-between
@include img-cover;        // width 100%, height 100%, object-fit cover

// Typography
@include truncate(2);      // 2-line clamp
@include visually-hidden;  // accessible hide (screen readers only)

// Interaction
@include hover-anim;       // transition: all 300ms ease
```

---

## 7. Asset Management

### Icons

Place SVG files in `src/assets/icons/`. Use webkit-mask to allow color control via `currentColor`:

```scss
.my-icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background-color: currentColor;
  -webkit-mask: url('../../assets/icons/name.svg') no-repeat center / contain;
  mask: url('../../assets/icons/name.svg') no-repeat center / contain;
}
```

> Do not use Font Awesome or Bootstrap Icons in component SCSS — webkit-mask SVGs are the standard.

### Images & Fonts

| Content | Source Folder | Notes |
|---|---|---|
| Site images | `src/assets/images/` | Auto-copied to `dist/assets/images/` |
| Figma exports | `src/assets/figma/` | Auto-copied to `dist/assets/figma/` |
| Fonts | `src/assets/fonts/` | Auto-copied to `dist/assets/fonts/` |
| Icons (SVG) | `src/assets/icons/` | Auto-copied to `dist/assets/icons/` |

Reference in Pug:

```pug
img(src="assets/images/photo.jpg" alt="Description")
```

Reference in SCSS:

```scss
background-image: url('../../assets/images/bg.png');
```

---

## 8. JavaScript Workflow

### A — Alpine.js (interactive UI)

Add a new data component to `src/js/components.js` inside the `alpine:init` listener:

```js
Alpine.data('myComponent', () => ({
  open: false,
  toggle() { this.open = !this.open; }
}));
```

Use in Pug:

```pug
div(x-data="myComponent")
  button(@click="toggle") Open
  div(x-show="open") Content
```

Built-in Alpine components already available: `navbar`, `modal`, `tabs`, `accordion`,
`counter`, `themeToggle`, `form`, `heroVideo`, `carousel`.

### B — Vendor Libraries

1. Place the minified file in `src/js/vendor/`
2. It auto-copies to `dist/assets/js/vendor/` on every build
3. Reference in the page via `block scripts`:

```pug
block scripts
  script(src="assets/js/vendor/my-library.min.js")
```

### C — Component-Specific JS

Create a JS file inside the component folder:

```
src/components/testimonial/testimonial.js
```

Reference it in the page:

```pug
block scripts
  script(src="assets/js/testimonial.js")
```

> `watch:js` automatically copies `src/js/**/*` to `dist/assets/js/` during `npm run dev`.

---

## 9. Utility Classes & Auto-Scanner

The AFS build scanner reads all `.pug`, `.html`, and `.js` files and auto-generates
`*.utilities.generated.scss` with only the classes actually used. No manual registration needed.

```pug
//- Fluid font size (min 24px, mid 36px, max 48px)
h2.fs-24f36f48

//- Spacing utilities
section.mb-5.pb-3.px-4

//- Flex with gap
.d-flex.g-16
```

> **Never edit** `*.utilities.generated.scss` files manually — they are overwritten on every build.

---

## 10. Production & PurgeCSS

```bash
npm run build        // Standard compile → dist/
npm run build:prod   // PurgeCSS + Minify + Inline Critical CSS
```

**Critical Safety Note:** If a class added via Alpine.js or dynamic JS disappears in
production, PurgeCSS could not find it in static templates. Wrap the entire `@layer` block:

```scss
/* purgecss start ignore */
@layer components {
  .is-scrolled { background: var(--color-bg-body); }
  .is-open     { display: block; }
}
/* purgecss end ignore */
```

> Wrap at the `@layer` level — not individual rules — to ensure the layer declaration itself is preserved.

---

## 11. CLI Reference (Full Command List)

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server and watchers (Pug, SCSS, JS, Assets) |
| `npm run page <name>` | Create new page — Pug template, SCSS, and layer file |
| `npm run new <name>` | Create new component — Pug mixin, SCSS, and preview placeholder |
| `npm run build` | Standard compile to `dist/` folder |
| `npm run build:prod` | Production build — PurgeCSS + Minify + Inline Critical CSS |
| `npm run showcase` | Generate component library preview site |
| `npm run doctor` | Run diagnostic audit on project configuration |
| `npm run format` | Prettier auto-format for Pug, SCSS, and JS |
