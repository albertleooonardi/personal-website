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
    short: 'Routes every task to the cheapest AI model that can do it well',
    description: 'An open-source app that brings your accounts, API providers, and local models into one workspace, routes every task to the cheapest model that can do it well, searches the web, browses safely, and coordinates a tree of coding agents in your terminal.',
    status: 'Open source',
    statusNote: 'no hosted version, install it from GitHub and run it yourself',
    year: '2026',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Astro', 'TypeScript', '9Router', 'SearXNG', 'Playwright MCP', 'Docker', 'MCP', 'pytest'],
    art: 3,
    repo: 'https://github.com/albertleooonardi/L.E.O',
    repoLabel: 'get it on GitHub ↗',
    thumb: '/projects/leo/landing.jpg',
    page: {
      tagline: 'Your models. One place to think, build, and code.',
      about: [
        'An open-source app you run yourself. It brings your AI accounts, API keys, and local models into one place, then sends each task to the cheapest model that can do it well.',
      ],
      cover: '/projects/leo/leo-banner-dark.png',
      poster: '/projects/leo/landing.jpg',
      story: [
        { kind: 'heading', text: 'Three ways to use it' },
        {
          kind: 'text',
          parts: [
            'Chat in the browser, code in your terminal with `leocode`, or connect the MCP server so Claude Code and other agents can use your models too.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside L.E.O Chat',
          shots: [
            {
              title: 'Auto mode',
              caption: 'One call to a free model made this coffee page: 9,206 tokens, 36 seconds.',
              src: '/projects/leo/hero.jpg',
              alt: 'L.E.O Chat in Auto mode next to the live preview of the coffee page it produced',
            },
            {
              title: 'Reviewed mode',
              caption: 'Two free models failed, a third wrote the code, and a fourth reviewed it.',
              src: '/projects/leo/chat-reviewed.jpg',
              alt: 'A coding request answered in Reviewed mode with the routing decision shown',
            },
            {
              title: 'Usage, per chat',
              caption: 'Tokens by model and role, and how each call ended.',
              src: '/projects/leo/chat-usage.jpg',
              alt: 'The per-chat usage panel with tokens by model, role, and outcome',
            },
            {
              title: 'Usage, overall',
              caption: 'Tokens, success rate, and cost across every chat.',
              src: '/projects/leo/usage-page.jpg',
              alt: 'The usage page with tokens, success rate, context, and cost across all chats',
            },
            {
              title: 'Models',
              caption: 'Switch models on or off, and set their strength and skills.',
              src: '/projects/leo/settings-models.jpg',
              alt: 'Settings Models page grouping models by provider with switches, strengths, and skills',
            },
            {
              title: 'Routing',
              caption: 'Auto looks for the best fit first, then the lowest cost.',
              src: '/projects/leo/settings-routing.jpg',
              alt: 'Settings Routing page with Auto, Free first, Local first, and By priority options',
            },
          ],
        },
        { kind: 'heading', text: 'Connect your models' },
        {
          kind: 'text',
          parts: [
            'Sign in to an account, paste an API key, or point L.E.O. at a local server. Paid OpenRouter models stay off until you allow them.',
          ],
        },
        { kind: 'heading', text: 'Search, browser, and connectors' },
        {
          kind: 'text',
          parts: [
            'Web search and a private browser install with the app. The agent can look at pages freely, but asks before it clicks or types.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Search, browser, and connectors',
          shots: [
            {
              title: 'Built-in web search',
              caption: 'Works on a fresh install, with nothing to configure.',
              src: '/projects/leo/settings-search.webp',
              alt: 'Settings → Web search using the built-in search, with When needed, pages to read, and a Test search button',
            },
            {
              title: 'The Browser connector',
              caption: 'Looking is allowed. Acting on a page asks first.',
              src: '/projects/leo/settings-browser.webp',
              alt: 'The built-in Browser connector with 22 tools, each set to Allow or Ask',
            },
            {
              title: 'Suggested connectors',
              caption: 'One click adds a remote MCP server.',
              src: '/projects/leo/settings-connectors.webp',
              alt: 'Settings → Connectors with the Suggested list: Context7, DeepWiki, Microsoft Learn, Cloudflare Docs, Hugging Face, and Notion',
            },
          ],
        },
        { kind: 'heading', text: 'How routing works' },
        {
          kind: 'text',
          parts: [
            'Simple rules read each request, so choosing a model costs no tokens. The task then gets one quick answer, an answer that a second model reviews, or a plan of up to three steps. If a model fails, the next one takes over.',
          ],
        },
        { kind: 'heading', text: 'A tree of agents' },
        {
          kind: 'text',
          parts: [
            'In the terminal, a strong model plans, a mid-level one delegates, and light ones edit files and run tests. It asks before edits and commands.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside L.E.O.C.O.D.E',
          shots: [
            {
              title: 'The tree at work',
              caption: 'The root plans while two workers run in parallel. Recorded with scripted demo models.',
              src: '/projects/leo/cli-live-tree.png',
              alt: 'The live agent tree with a root planning while two worker agents run',
            },
            {
              title: 'Welcome',
              caption: 'Your project, models, approval mode, and account.',
              src: '/projects/leo/cli-welcome.png',
              alt: 'The compact L.E.O.C.O.D.E welcome screen with project, models, mode, and account',
            },
            {
              title: 'Approval',
              caption: 'Each file change and command asks first.',
              src: '/projects/leo/cli-approval.png',
              alt: 'An approval menu showing the file the agent wants to write',
            },
            {
              title: 'Done',
              caption: 'The finished task and the test run it passed.',
              src: '/projects/leo/cli-done.png',
              alt: 'The finished task with the full agent tree drawn as an ASCII graph',
            },
            {
              title: 'A real tree',
              caption: 'Four agents on free models: 50 calls, 542K tokens, $0. The cost goal isn’t met yet.',
              src: '/projects/leo/cli-real-tree.png',
              alt: 'A real four-agent tree run on free models with 50 calls and 542 thousand tokens',
            },
          ],
        },
        { kind: 'heading', text: 'Under the hood' },
        {
          kind: 'text',
          parts: [
            'Chats run in a background worker, so closing the tab doesn’t stop them, and another worker can pick up where one failed. See the ',
            { text: 'architecture notes', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/docs/architecture.md' },
            '.',
          ],
        },
        { kind: 'heading', text: 'Compared with Gemini and ChatGPT' },
        {
          kind: 'text',
          parts: [
            'Using free models only, L.E.O. matched both on four coding and reasoning tasks. Its coffee page scored 79–93% on a 14-point checklist. The samples are small, so treat this as a hint.',
          ],
        },
        {
          kind: 'image',
          alt: 'The coffee landing pages produced by Gemini, ChatGPT, and L.E.O. side by side',
          src: '/projects/leo/qa-coffee-pages.jpg',
        },
        { kind: 'heading', text: 'Tests and known gaps' },
        {
          kind: 'text',
          parts: [
            '632 tests pass. Two routing bugs remain: a pinned reviewer can review its own answer, and a model that is too light can outrank a stronger one. The agent tree’s efficiency isn’t proven yet. Details are in the ',
            { text: 'QA report', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/docs/qa/algorithm-verification-2026-11-11.md' },
            '.',
          ],
        },
        { kind: 'heading', text: 'Try it' },
        {
          kind: 'text',
          parts: [
            'On macOS or Linux, install Node.js 24 LTS and uv, clone the repo, and run `./start.sh`. On Windows, follow the WSL2 guide in the repo. L.E.O. is experimental and MIT-licensed.',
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
