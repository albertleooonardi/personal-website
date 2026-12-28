# Albert Leonardi: Personal Portfolio

A compact, black and white portfolio built with Astro and [ObsidianUI](https://www.obsidianui.dev). Frosted-glass panels sit over a single photo, which stays sharp on the home page and blurs behind everything else.

## Pages

| Route | Content |
| --- | --- |
| `/` | Introduction, projects, and experience, on one screen |
| `/projects` | A carousel of the first three projects, then a list of all of them |
| `/projects/<slug>` | Case studies for L.E.O., Caspy, and Aether |
| `/blog` | Biography, timeline, and photos |

## Built with

| Technology | Purpose |
| --- | --- |
| Astro | Static pages, layouts, and components |
| React | ObsidianUI components; hover cards and desktop effects ship JavaScript |
| Tailwind CSS | Component styling and theme tokens |
| ObsidianUI (MIT) | Discover button, badge, and hover card; on desktop also the liquid-metal frame, flip text, hover pictures, entrance motion, and smooth scroll |
| View Transitions | Page-change animation (`PageChange.astro` and `global.css`); a quick fade on phones |
| Geist | Typography, served locally through Fontsource |

To add another ObsidianUI component:

```sh
npx shadcn@latest add @obsidianui/<name>
```

## Getting started

Requirements: Node.js **22.23.4 or newer** and npm **9.6.5 or newer**, matching the installed Astro package’s engine requirements.

Install dependencies from the project directory:

```sh
npm install
```

Start the development server in the background:

```sh
npm run astro -- dev --background
```

The configured port is `4380`. Astro prints the actual local URL when the server starts and selects another port if that one is occupied.

Manage the background server:

```sh
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

### Production build

```sh
npm run build
```

The static website is generated in `dist/`. To inspect that build locally:

```sh
npm run preview
```

The generated `dist/` directory can be deployed to a host that serves static websites. Before deployment, replace the placeholder domain in `astro.config.mjs` and `src/data/site.ts` with the final website URL.

## Customizing the content

| File or directory | What to edit |
| --- | --- |
| `src/data/site.ts` | Name, introduction, role, social links, and background hover cards |
| `src/data/projects.ts` | Project descriptions, technologies, screenshots, and case studies; the first three appear on Home and in the Projects carousel |
| `src/pages/blog/index.astro` | Personal biography, timeline, photo captions, and layout |
| `src/components/Logo.astro` | The logo in the menu and on Home; `public/favicon.svg` and `public/apple-touch-icon.png` are the icons |
| `brand/` | Logo files to use elsewhere: black, white, with the name, and a square icon |
| `public/about/` | Personal photos |
| `public/projects/` | Project screenshots |
| `src/styles/global.css` | Black and white tokens, the glass style, and typography |
| `astro.config.mjs` | Website URL and development-server configuration |

Projects with a `page` field receive a case study at `/projects/<slug>`. Projects with only a `link` open that destination directly. Use `repo` to include a GitHub link. Image paths are relative to `public/`; for example, `public/projects/example.webp` becomes `/projects/example.webp`.

The Blog landing page is a biography rather than a list of articles. An optional Markdown article route and content collection remain in the source; with no articles, Astro may report an empty collection warning during builds.

## Project structure

```text
public/
├── about/                   Personal photos
└── projects/                Project screenshots
src/
├── components/
│   ├── block/, ui/          ObsidianUI components
│   ├── SourceCard.tsx       Names with a hover card
│   └── *.astro              Navigation, galleries, and page parts
├── data/                    Profile and project content
├── layouts/Base.astro       Document layout and background photo
├── lib/                     Helpers
├── pages/                   Routes
└── styles/global.css        Shared visual styles
```

## Content credits

Professional background is based on [Albert’s LinkedIn profile](https://www.linkedin.com/in/albert-leonardi/). The personal photographs were provided by Albert. Aether screenshots come from its [public repository](https://github.com/albertleooonardi/aether).
