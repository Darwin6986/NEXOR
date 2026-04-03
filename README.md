# NEXOR TECHNOLOGY — Sitio Web Corporativo

Sitio web corporativo completo construido con **Next.js 14 (App Router)**, **TypeScript** y **Tailwind CSS**. Listo para despliegue en **Vercel**.

---

## 🚀 Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
npm run dev

# 3. Abrir http://localhost:3000
```

---

## 📁 Estructura del proyecto

```
nexor-technology/
├── app/
│   ├── layout.tsx              # Layout raíz con Navbar y Footer
│   ├── page.tsx                # Home (/)
│   ├── globals.css             # Estilos globales + fuentes Google
│   ├── servicios/
│   │   ├── page.tsx            # Listado de servicios
│   │   ├── software-a-medida/  # Página servicio 1
│   │   ├── desarrollo-web/     # Página servicio 2
│   │   ├── agentes-ia/         # Página servicio 3
│   │   └── soporte-ti/         # Página servicio 4
│   ├── nosotros/page.tsx       # Página Nosotros
│   ├── contacto/page.tsx       # Página Contacto
│   ├── faq/page.tsx            # Preguntas frecuentes
│   ├── blog/page.tsx           # Blog (placeholder)
│   └── casos-de-exito/         # Casos (placeholder)
├── components/
│   ├── Navbar.tsx              # Navegación sticky responsiva
│   ├── Footer.tsx              # Footer completo
│   ├── ServiceCard.tsx         # Tarjeta de servicio reutilizable
│   ├── CTASection.tsx          # Sección CTA configurable
│   ├── FAQItem.tsx             # Acordeón FAQ animado
│   └── ContactForm.tsx         # Formulario de contacto
├── sections/
│   ├── HeroSection.tsx         # Hero principal
│   ├── ServicesSection.tsx     # Grid de servicios
│   ├── AboutSection.tsx        # Sección nosotros en home
│   └── TestimonialsSection.tsx # Testimonios
├── tailwind.config.ts
├── next.config.js
└── vercel.json
```

---

## 🎨 Sistema de diseño

| Token | Valor |
|-------|-------|
| Color primario | `#22d3ee` (cyan-400) |
| Fondo | `#020817` (navy-950) |
| Fuente display | Syne |
| Fuente body | DM Sans |
| Fuente mono | JetBrains Mono |

### Clases de componentes disponibles
- `.btn-primary` — Botón primario cyan
- `.btn-secondary` — Botón outline cyan
- `.btn-outline` — Botón outline slate
- `.card-glass` — Tarjeta glassmorphism
- `.section-tag` — Etiqueta de sección
- `.gradient-text` — Texto con gradiente cyan
- `.glow-cyan` — Sombra resplandor cyan

---

## 🌐 Páginas incluidas

| Ruta | Página |
|------|--------|
| `/` | Home completo |
| `/servicios` | Listado de servicios |
| `/servicios/software-a-medida` | Software a medida |
| `/servicios/desarrollo-web` | Desarrollo web |
| `/servicios/agentes-ia` | Agentes de IA |
| `/servicios/soporte-ti` | Soporte TI |
| `/nosotros` | Empresa y equipo |
| `/faq` | 12 preguntas frecuentes |
| `/contacto` | Formulario de contacto |
| `/blog` | Placeholder |
| `/casos-de-exito` | Placeholder |

---

## ☁️ Despliegue en Vercel

### Opción 1: CLI
```bash
npm i -g vercel
vercel
```

### Opción 2: GitHub + Vercel Dashboard
1. Sube el proyecto a GitHub
2. Entra a [vercel.com](https://vercel.com) → **New Project**
3. Conecta el repositorio
4. Vercel detecta Next.js automáticamente
5. Clic en **Deploy**

---

## ✏️ Personalización rápida

### Cambiar información de contacto
Busca y reemplaza en todos los archivos:
- `contacto@nexortechnology.com` → tu email
- `+591 7 000-0000` → tu teléfono
- `https://wa.me/59170000000` → tu enlace de WhatsApp

### Cambiar colores
Edita `tailwind.config.ts` → sección `colors`.

### Cambiar fuentes
Edita `app/globals.css` → URL de Google Fonts e importaciones.

---

## 📦 Dependencias

- `next` ^14
- `react` ^18
- `tailwindcss` ^3
- `typescript` ^5

Sin librerías de UI de terceros. Todo con Tailwind puro y SVGs inline.
