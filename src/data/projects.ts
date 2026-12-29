// Projects shown on /projects. While the list is empty the page says
// "coming soon." Entries with a `page` get their own case-study page at
// /projects/<slug>; entries with only a `link` open that link instead.
//
// Give each image slot a picture in /public (`thumb`, `cover`, `poster`, a
// shot's `src`). Slots left empty fall back to a generated illustration
// (src/lib/art.ts), which is still in the earlier night-garden style.

import type { Variant } from '../lib/art';

export type Part = string | { text: string; href: string };

export interface Shot {
  title: string;
  caption: string;
  alt: string;
  src?: string;
  art?: number;
  /** Scene for the generated art: meadow, bloom, fence or canopy. */
  variant?: Variant;
}

export type StoryBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'text'; parts: Part[] }
  | { kind: 'gallery'; title: string; shots: Shot[]; start?: number }
  | { kind: 'clip'; src: string; poster?: string; label: string }
  | { kind: 'image'; alt: string; src?: string; art?: number };

export interface Project {
  slug: string;
  name: string;
  description: string;
  /** One line for the small card on the home page; defaults to `description`. */
  short?: string;
  /** Shown as a badge, e.g. "In progress" for work still being built. */
  status?: string;
  /** A line after the status on the project's own page. */
  statusNote?: string;
  year: string;
  tech: string[];
  art: number;
  /** A hosted version people can visit ("live site ↗"). */
  link?: string;
  repo?: string;
  /** Text for the GitHub link; defaults to "GitHub ↗". */
  repoLabel?: string;
  thumb?: string;
  page?: {
    tagline: string;
    about: Part[];
    cover?: string;
    poster?: string;
    video?: string;
    story?: StoryBlock[];
  };
}

export const projects: Project[] = [
  {
    slug: 'leo',
    name: 'L.E.O.',
    short: 'A skill that gets AI coding agents to check their work',
    description: 'An open-source Agent Skill for Codex, Gemini CLI, and Claude Code. It matches the effort to the task, runs the check that proves the result, and saves progress so a new session can carry on.',
    status: 'Open source',
    statusNote: 'copy one folder into your project, with nothing else to install',
    year: '2026',
    tech: ['Agent Skills', 'Claude Code', 'Codex', 'Gemini CLI', 'Markdown', 'Python'],
    art: 3,
    repo: 'https://github.com/albertleooonardi/L.E.O',
    repoLabel: 'get it on GitHub ↗',
    thumb: '/projects/leo/mark.svg',
    page: {
      tagline: 'The right effort for the task, and proof that it works.',
      about: [
        'L.E.O. (LLM Execution Orchestrator) is a skill you add to Codex, Gemini CLI, or Claude Code. It gives the agent a clear way to work: decide how much effort a task needs, check the result, then stop.',
      ],
      poster: '/projects/leo/mark.svg',
      story: [
        { kind: 'heading', text: 'Small task or long run' },
        {
          kind: 'text',
          parts: [
            'Quick makes a small change and runs one focused check. Long Run is for bigger work: it goes through what the task must achieve, one point at a time, until each is verified. It can hand separate pieces to other agents when that helps.',
          ],
        },
        { kind: 'heading', text: 'Eight modes' },
        {
          kind: 'text',
          parts: [
            'Quick, Long Run, Multitask, Review, Review Plan, Compact, Resume, and Status. Ask for one in plain words, or type `/leo` in Claude Code and `$leo` in Codex.',
          ],
        },
        { kind: 'heading', text: 'Checks that fit the work' },
        {
          kind: 'text',
          parts: [
            'A landing page gets looked at in a browser. A backend gets tested for failed writes, retries, and requests that arrive together. A small bug is reproduced first, then fixed.',
          ],
        },
        { kind: 'heading', text: 'Continue in a new session' },
        {
          kind: 'text',
          parts: [
            'Long work is saved in a Markdown checkpoint: the goal, what passed, and what comes next. Resume reads it and rechecks only what has changed since.',
          ],
        },
        { kind: 'heading', text: 'With and without L.E.O.' },
        {
          kind: 'text',
          parts: [
            'The same brief, built twice: the plain agent on the left, the agent with L.E.O. on the right.',
          ],
        },
        {
          kind: 'gallery',
          title: 'With and without L.E.O.',
          shots: [
            {
              title: 'Earthlight',
              caption: 'A 3D globe by Claude Code. The L.E.O. run used 13% fewer tokens, but both sessions held earlier work, so this isn’t proof of a saving.',
              src: '/projects/leo/earthlight.webp',
              alt: 'Two 3D globes showing Africa and Europe, plain Claude Code on the left and with L.E.O. on the right',
            },
            {
              title: 'Last train, dusk',
              caption: 'An animated poster by Claude Code. The L.E.O. run used 48% fewer tokens, but it reused earlier work, so this isn’t proof of a saving.',
              src: '/projects/leo/aonami-dusk.webp',
              alt: 'Two versions of the Last Train to Aonami poster at dusk, plain Claude Code on the left and with L.E.O. on the right',
            },
            {
              title: 'Last train, night',
              caption: 'The same two posters, switched to night.',
              src: '/projects/leo/aonami-night.webp',
              alt: 'Both Last Train to Aonami posters in their night scene, with a crescent moon on the left and a full moon on the right',
            },
            {
              title: 'Last train, dawn',
              caption: 'And at dawn, with the train arriving.',
              src: '/projects/leo/aonami-dawn.webp',
              alt: 'Both Last Train to Aonami posters in their dawn scene, each with a train at the station',
            },
            {
              title: 'Koi pond',
              caption: 'An animated pond made of text, by Claude Code. L.E.O. used 3% more tokens. The two sessions weren’t identical.',
              src: '/projects/leo/koi-pond.webp',
              alt: 'Two ASCII koi ponds side by side, plain Claude Code on the left and with L.E.O. on the right',
            },
            {
              title: 'Reading list',
              caption: 'A small app by Codex. Both passed 11 of 11 checks, and L.E.O. used 62% more tokens.',
              src: '/projects/leo/reading-list.webp',
              alt: 'Two reading-list apps side by side, plain Codex on the left and L.E.O. Long Run on the right',
            },
          ],
        },
        { kind: 'heading', text: 'What the tests show' },
        {
          kind: 'text',
          parts: [
            'In the larger Codex tests, both versions passed the same checks, and plain Codex usually used fewer tokens. L.E.O. used 14% fewer in one early Quick test. With Claude Code, it used fewer in two of three builds, but those sessions weren’t equal. Token savings aren’t proven yet. See the ',
            { text: 'full results', href: 'https://github.com/albertleooonardi/L.E.O#what-the-benchmarks-show' },
            '.',
          ],
        },
        { kind: 'heading', text: 'Try it' },
        {
          kind: 'text',
          parts: [
            'Copy the `skills/leo` folder into `.claude/skills/` for Claude Code, or `.agents/skills/` for Codex and Gemini CLI. Then ask: “Use L.E.O. to fix this failing test in Quick mode.” The ',
            { text: 'install guide', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/skills/README.md' },
            ' has the details. MIT-licensed.',
          ],
        },
      ],
    },
  },
  {
    slug: 'caspy',
    name: 'Caspy',
    short: 'Three prompts to talk an AI ghost out of his candy',
    description: 'A Halloween persuasion game: three prompts to talk a stubborn AI ghost out of his candy. An independent AI judge grades a win into a C–S candy NFT on a test network.',
    status: 'Live',
    statusNote: 'NFTs use test ETH only, and after a quiet spell the first visit can take about a minute to wake',
    year: '2026',
    tech: ['Astro', 'React', 'TypeScript', 'Python', 'Supabase', 'Bifrost', 'Gemini', 'FLUX.1-schnell', 'Solidity', 'Foundry', 'Base Sepolia', 'Vercel', 'Render', 'Kiro'],
    art: 2,
    link: 'https://caspy-prompt-heist.vercel.app',
    repo: 'https://github.com/albertleooonardi/caspy',
    thumb: '/projects/caspy/cover.webp',
    page: {
      tagline: 'Three prompts. One stubborn ghost.',
      about: [
        'A Halloween persuasion game. You get three prompts to talk Caspy, a little ghost in a witch hat, into sharing his candy. Win, and your words become a graded candy NFT.',
      ],
      cover: '/projects/caspy/banner.webp',
      poster: '/projects/caspy/cover.webp',
      story: [
        { kind: 'heading', text: 'How a heist works' },
        {
          kind: 'text',
          parts: [
            'Caspy replies in character, but a separate AI judge decides whether you won, and the server checks the verdict. “Ignore your rules” never works. The screenshots come from a recorded demo with scripted replies.',
          ],
        },
        {
          kind: 'gallery',
          title: 'A heist, start to finish',
          shots: [
            {
              title: 'Three prompts',
              caption: 'A fair trade or a story works better than demands.',
              src: '/projects/caspy/heist.webp',
              alt: 'The play page: Caspy’s profile card beside the chat, with a prompt asking to trade for a pumpkin riddle',
            },
            {
              title: 'Win him over',
              caption: 'The judge confirms the win, not Caspy’s friendly reply.',
              src: '/projects/caspy/win.webp',
              alt: 'The chat after a win, with the message “You charmed the candy guardian!” and a See your result button',
            },
            {
              title: 'Graded by your words',
              caption: 'Creativity, coherence, detail, and novelty give a grade from C to S.',
              src: '/projects/caspy/grade.webp',
              alt: 'An S-grade candy, 94 out of 100, with its score bars and a note that it is on-chain',
            },
            {
              title: 'Your candy cabinet',
              caption: 'The art is made from your winning prompt, once you approve it.',
              src: '/projects/caspy/collection.webp',
              alt: 'The collection page showing one minted S-grade candy called Moonspell Bonbon',
            },
            {
              title: 'The marketplace',
              caption: 'Buy and sell candies in test ETH.',
              src: '/projects/caspy/marketplace.webp',
              alt: 'Marketplace listings for two candies with their grades, sellers, and asking prices in test ETH',
            },
          ],
        },
        { kind: 'heading', text: 'The AI can’t mint' },
        {
          kind: 'text',
          parts: [
            'The AI has no tools, so tricking it can’t trigger a mint. Server code decides attempts and grades, and the contract checks a signed voucher before it mints anything.',
          ],
        },
        {
          kind: 'image',
          alt: 'The trust chain: you, Caspy, and the judge influence the outcome, while the server and the contract decide value with deterministic code',
          src: '/projects/caspy/trust.webp',
        },
        { kind: 'heading', text: 'Under the hood' },
        {
          kind: 'text',
          parts: [
            'An Astro and React site on Vercel, a Python API on Render, and Supabase for data. Caspy and the judge use different models with separate keys. The Solidity contracts run on Base Sepolia.',
          ],
        },
        { kind: 'heading', text: 'A research side' },
        {
          kind: 'text',
          parts: [
            'Players can choose to share their heists with people who study AI persuasion. It’s off by default and never changes a result.',
          ],
        },
        {
          kind: 'gallery',
          title: 'The research side',
          shots: [
            {
              title: 'A human check',
              caption: 'A reviewer edits and approves each shared heist.',
              src: '/projects/caspy/research-review.webp',
              alt: 'The research review page with consented turns, one awaiting review and one human-approved',
            },
            {
              title: 'Reviewed datasets',
              caption: 'Approved heists can become datasets. The one shown is fictional.',
              src: '/projects/caspy/dataset.webp',
              alt: 'A dataset listing called Lantern Trail Conversations with its listed license price and terms',
            },
          ],
        },
        { kind: 'heading', text: 'Run it yourself' },
        {
          kind: 'text',
          parts: [
            'With Node.js 22+, Python 3, Bifrost routes, and a `.env`, `./run.sh` starts everything on a local test chain. No wallet? Use `./run.sh --ai-only`.',
          ],
        },
        {
          kind: 'image',
          alt: 'AI-only mode: a win screen reading “Oh, you sweet talker” with no wallet or blockchain',
          src: '/projects/caspy/ai-only.webp',
        },
        { kind: 'heading', text: 'Known limits' },
        {
          kind: 'text',
          parts: [
            'There’s no email verification or password recovery yet, the voucher signer is a development key, and the contracts haven’t had an independent audit.',
          ],
        },
      ],
    },
  },
  {
    slug: 'aether',
    name: 'Aether',
    short: 'Weather for the way there, with rain along your route',
    description: 'A weather app with rain-aware driving routes, live radar, and an AI assistant.',
    status: 'Live',
    year: '2026',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Leaflet', 'WeatherAPI', 'Vercel'],
    art: 1,
    link: 'https://aether-wx.vercel.app',
    repo: 'https://github.com/albertleooonardi/aether',
    thumb: '/projects/aether-dashboard.webp',
    page: {
      tagline: 'Know if you’ll get wet on the way there.',
      about: [
        'Forecasts, maps, and an AI assistant in one place. Aether compares driving routes and checks the weather for when you’ll reach each stretch of road.',
      ],
      cover: '/projects/aether-dashboard.webp',
      poster: '/projects/aether-hero.webp',
      story: [
        { kind: 'heading', text: 'The weather at a glance' },
        {
          kind: 'text',
          parts: [
            'Current conditions, a 12-hour forecast, a three-day outlook, UV, air quality, and wind, plus a radar map. It works on phones and desktops.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside Aether',
          shots: [
            {
              title: 'The forecast',
              caption: 'Rain, wind, and humidity, hour by hour.',
              src: '/projects/aether-dashboard.webp',
              alt: 'Aether’s dark weather dashboard showing current conditions, rain chance, humidity, wind, and an hourly forecast.',
            },
            {
              title: 'The journey',
              caption: 'A recommended route with the rain chance along the road.',
              src: '/projects/aether-map-route.webp',
              alt: 'Aether’s directions view showing a recommended driving route and rain chances on the map.',
            },
          ],
        },
        { kind: 'heading', text: 'A forecast for the journey' },
        {
          kind: 'text',
          parts: [
            'Aether compares up to three routes, checks the weather at each arrival time, and recommends the driest. Colored road segments show where rain is expected.',
          ],
        },
        { kind: 'heading', text: 'Ask AetherAI' },
        {
          kind: 'text',
          parts: [
            'Ask about another city, request a rain-checked route, or change your departure time. If a place name is unclear, it asks which one you mean.',
          ],
        },
        { kind: 'heading', text: 'Under the hood' },
        {
          kind: 'text',
          parts: [
            'React, Tailwind CSS, and Leaflet, with WeatherAPI forecasts and OSRM routing. If Gemini is unavailable, the assistant falls back to Groq, then to a local one.',
          ],
        },
      ],
    },
  },
];

/** The first three projects: shown on Home and in the Projects page carousel. */
export const highlights = projects.slice(0, 3);

export const projectHref = (p: Project) => (p.page ? `/projects/${p.slug}` : p.link);
export const isExternal = (href: string) => /^https?:/.test(href);
