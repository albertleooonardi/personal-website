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
    description: 'An open-source app that routes every task to the cheapest model that can do it well — free, local, or paid. One engine behind a web chat, a terminal coding agent with a tree of agents, and an MCP server.',
    status: 'Open source',
    statusNote: 'no hosted version, install it from GitHub and run it yourself',
    year: '2026',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Astro', 'TypeScript', 'Docker', 'SearXNG', 'MCP', 'pytest'],
    art: 3,
    repo: 'https://github.com/albertleooonardi/L.E.O',
    repoLabel: 'get it on GitHub ↗',
    thumb: '/projects/leo/landing.jpg',
    page: {
      tagline: 'Your free and local models, routed like a pro subscription.',
      about: [
        'L.E.O. (LLM Efficiency Orchestrator) is an open-source app you run yourself. It connects the models you already have — Ollama, LM Studio, vLLM, every free model on OpenRouter, Gemini AI Studio, ChatGPT or Copilot sign-ins, and paid APIs such as Claude if you allow them — and puts a routing head (HEAD) in front of them.',
        ' HEAD reads each task, decides which skill it needs and how hard it is, and sends it to the cheapest model that can do it well, at a matching thinking effort. A quick question goes to a small model, code to a coding model with an independent reviewer, a web page to your best design model with real photos — and paid models step in only when they are the better or cheaper fit.',
        ' One Python engine powers three ways in: L.E.O Chat in the browser, L.E.O.C.O.D.E (`leocode`) in the terminal, and an MCP server for Claude Code and other agents. Routing, budgets, fallback, checkpoints, and the per-call ledger are shared by all three.',
      ],
      cover: '/projects/leo/leo-banner-dark.png',
      poster: '/projects/leo/landing.jpg',
      story: [
        { kind: 'heading', text: 'One engine, three ways in' },
        {
          kind: 'text',
          parts: [
            'L.E.O Chat is the web app: HEAD routes every message across all your models in Quick, Reviewed, or Deep (planned) runs, with web research and citations, real photos for pages, a live sandboxed preview, connectors with per-tool permissions, and usage tracked down to every call. L.E.O.C.O.D.E is a terminal coding agent in the spirit of Claude Code: it works in your folder with a tree of agents — your strongest model directs and reviews while cheaper models do the volume. The MCP server exposes `leo_ask`, `leo_route`, `leo_usage`, and `leo_models` so other agents can hand work to your routed models.',
          ],
        },
        { kind: 'heading', text: 'Architecture' },
        {
          kind: 'text',
          parts: [
            'Three clients, one server, one engine. L.E.O Chat (Astro) reaches the FastAPI API over HTTPS; MCP clients (Claude Code etc.) reach the MCP server (stdio JSON-RPC), which forwards to the same API; L.E.O.C.O.D.E signs in to sync models/report usage and also imports the engine in-process on your folder (LocalWorkspace, approval-guarded, no Docker). On the server: the API + SQLAlchemy store (SQLite WAL locally, PostgreSQL in Docker), a durable worker (30s lease, checkpoint after every stage), and one HTTP-free engine library — HEAD (router.py), Orchestrator, AgentRun, TreeRun. It calls model providers (OpenAI-compatible, Responses, Anthropic), SearXNG, Wikimedia Commons, and MCP connectors. Docker-only: sandboxd (the only Docker socket) → non-root, capability-free sandboxes → egress proxy (package registries only) + per-user 9Router for ChatGPT/Copilot sign-ins.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'A run: the API never calls a model — POST /api/runs queues it (idempotency key) and returns; the browser follows a resumable GET /api/runs/{id}/events stream (event IDs replay what a reconnect missed; closing the tab does not cancel, Stop does). The worker claims the oldest run, the engine records the route (skill, difficulty, mode, signals), then per stage reserves worst-case tokens/cost in the ledger and streams from the first ranked model — falling through on 429/quota/failure — settles actuals, and checkpoints. If a worker dies, another reclaims after the lease expires and reuses completed stages. The store holds users, Fernet-encrypted keys, skills, runs/events, and the per-call ledger that drives budgets, the Usage page, and CLI /usage. Code map: ',
            { text: 'router.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/router.py' },
            ', ',
            { text: 'orchestrator.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/orchestrator.py' },
            ', ',
            { text: 'agent.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/agent.py' },
            ', ',
            { text: 'tree.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/tree.py' },
            ', ',
            { text: 'store.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/store.py' },
            ', plus sandboxd/mcp_server, the ',
            { text: 'leo-cli', href: 'https://github.com/albertleooonardi/L.E.O/tree/main/leo-cli' },
            ' package, and the Astro frontend/.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside L.E.O Chat',
          shots: [
            {
              title: 'Auto mode',
              caption: '“Create me a minimalist landing page about coffee” — HEAD chose Auto → quick · frontend · standard: one call to a free model (Gemini 2.5 Flash), 9,206 tokens, 36 seconds, with real credited Wikimedia photos in the sandboxed preview.',
              src: '/projects/leo/hero.jpg',
              alt: 'L.E.O Chat in Auto mode next to the live preview of the coffee page it produced',
            },
            {
              title: 'Reviewed mode',
              caption: 'A coding request where two free models failed at once: the router fell through to a strong writer and a separate reviewer, and the answer passed hidden tests.',
              src: '/projects/leo/chat-reviewed.jpg',
              alt: 'A coding request answered in Reviewed mode with the routing decision shown',
            },
            {
              title: 'Usage, per chat',
              caption: 'Context level, tokens by model and by role, and call outcomes — including calls that ended uncertain against a rate limit.',
              src: '/projects/leo/chat-usage.jpg',
              alt: 'The per-chat usage panel with tokens by model, role, and outcome',
            },
            {
              title: 'Usage, overall',
              caption: 'Tokens, success rate, fullest context, and cost across every chat — recomputed from the call ledger, not from estimates.',
              src: '/projects/leo/usage-page.jpg',
              alt: 'The usage page with tokens, success rate, context, and cost across all chats',
            },
            {
              title: 'Models',
              caption: 'One row per provider. Each model has a switch, a strength, skills, a price, and its average tokens per call — this is the pool HEAD routes over.',
              src: '/projects/leo/settings-models.jpg',
              alt: 'Settings Models page grouping models by provider with switches, strengths, and skills',
            },
            {
              title: 'Routing',
              caption: 'Auto weighs every model you turned on — fit first, then cost per call. Free first, Local first, and By priority are one setting away.',
              src: '/projects/leo/settings-routing.jpg',
              alt: 'Settings Routing page with Auto, Free first, Local first, and By priority options',
            },
          ],
        },
        { kind: 'heading', text: 'The terminal: a tree of agents' },
        {
          kind: 'text',
          parts: [
            'L.E.O.C.O.D.E (`leocode`) signs in to your L.E.O. account, then works in your project folder. The root agent plans and reviews while workers execute in parallel — the harness delegates independent pieces of work, so a task is split across models and strengths, with every edit and command asking for approval first. Code and transcripts stay on your machine; only usage totals go back to the server.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside L.E.O.C.O.D.E',
          shots: [
            {
              title: 'Welcome',
              caption: 'The `leocode` welcome screen: sign-in state, synced models, and the keys it will use.',
              src: '/projects/leo/cli-welcome.png',
              alt: 'The leocode welcome screen with the block-letter logo and signed-in model list',
            },
            {
              title: 'The tree at work',
              caption: 'The root plans while two workers run in parallel, each on the strength the task needs.',
              src: '/projects/leo/cli-live-tree.png',
              alt: 'The live agent tree with a root planning while two worker agents run',
            },
            {
              title: 'Approval',
              caption: 'Nothing is written without asking: each file change and command shows a diff-style approval first.',
              src: '/projects/leo/cli-approval.png',
              alt: 'An approval menu showing the file the agent wants to write',
            },
            {
              title: 'Done',
              caption: 'The finished task with the agent tree as an ASCII graph — and the real test run it passed.',
              src: '/projects/leo/cli-done.png',
              alt: 'The finished task with the full agent tree drawn as an ASCII graph',
            },
            {
              title: 'A real tree',
              caption: 'A real 4-agent run on free OpenRouter models: 50 calls, 542K tokens, $0. The root alone used 403K of those tokens — its cost goal is not met yet.',
              src: '/projects/leo/cli-real-tree.png',
              alt: 'A real four-agent tree run on free models with 50 calls and 542 thousand tokens',
            },
          ],
        },
        { kind: 'heading', text: 'The harness algorithm' },
        {
          kind: 'text',
          parts: [
            'Everything between your message and the models, in five steps. 1) Classify (0 tokens): HEAD reads skill by whole-word keywords (the noun being built wins; ties go to the specific skill over General), signals (build request, scope words, ≥3 skills, several parts, length >1,200 chars), difficulty (light / standard / strong), checkable (≥2 requirement words like only/exactly/must), and needs-web (latest, price of, cite, or a URL). Saved as e.g. “Auto → reviewed · coding · standard · 4 calls”; preview any prompt via POST /api/route or leo_route. 2) Pick a pipeline: Quick (1 generation + static checks + ≤1 repair), Reviewed (generation → checks → a different model reviews → bounded repair), Deep (planner → 1–3 dependency-ordered tasks, each routed by its skill → synthesis → review where it pays). Auto reviews only coding/backend/reasoning. 3) Rank models: strong enough for the difficulty → has the skill → cheapest per call under Auto (free/local = 0, paid priced from ledger averages) → lightest tier that is enough → local/free-first → your priority. Planner, reviewer, and agent roles take the strongest model instead, and a reviewer never grades its own model’s answer; reasoning effort is low/medium by difficulty.',
          ],
        },
        {
          kind: 'text',
          parts: [
            '4) One guarded call: Orchestrator.call() is the only way to a model — a resumed stage returns its saved result; otherwise it fits the context, reserves tokens/cost against the run budget, streams, then settles actuals and checkpoints. On 429 with a short wait it retries the first choice once; an account-wide quota skips that account; retryable errors cool down 30s × 2^n (≤1h) and try the next model. Failed/interrupted calls keep their reservation (the provider may have billed them); paid models only with “Allow paid API usage” and within Max cost per run. 5) Check, then act: static checks (ast/json parsing, never executing generated code) plus a stronger-model review — an invalid verdict is unverified, never passed, and a static fail overrides a pass. Repair sends issues back (default 1 round); truncated code is continued, not regenerated; Deep plans are acyclic validated JSON. The agent loop (think → tools → read → repeat: bash, files, search, todos, delegate, MCP) runs delegates in parallel (≤3), treats approvals as waiting checkpoints, compacts history at 60% context, and shares one budget at 80/40 steps. The tree grows this so strong models judge while cheap models do the volume: roles enforced by tools (parents can only read/delegate/review, only workers mutate), size=small for easy work, evidence-based review (files written, exit codes, ≤4,000 chars — no fake “tests pass”), retry same → stronger → failed with a Not finished list, capped at 12 below root / 3 concurrent. All state is checkpointed, so crash/restart/closed lid resumes — provider calls are at-least-once, not exactly-once billed.',
          ],
        },
        { kind: 'heading', text: 'How HEAD routes' },
        {
          kind: 'text',
          parts: [
            'Every task goes through the same four passes: classify the skill and difficulty, choose a pipeline (Quick, Reviewed, or Deep), call safely with retries, cooldowns, and quota awareness, then check the result. Where checking pays off, a different model reviews the answer; static checks can trigger a repair, and answers cut off inside a code block are continued rather than handed back broken. Deep runs turn the request into a validated plan of 1–3 tasks before anything is generated.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'The agent loop (think → tools → read → repeat) gives models the tools they need — files, commands, web search, todos, skills, and MCP tools — and the root can delegate parallel work to workers. A response the checks cannot verify is marked unverified, never quietly accepted.',
          ],
        },
        { kind: 'heading', text: 'Built to survive failure' },
        {
          kind: 'text',
          parts: [
            'The API never calls a model itself: it stores the run and returns, a durable worker claims it under a lease and checkpoints after every stage, and the browser follows a resumable event stream — closing the tab does not cancel a run, and if a worker dies, another one reclaims the run and reuses completed stages. Every call reserves worst-case tokens and cost in a ledger first, then settles the actuals, which is what the Usage page and CLI `/usage` are computed from.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'Keys and tokens are Fernet-encrypted at rest and never returned by the API. Agent work runs in Docker sandboxes — non-root, no capabilities, an egress proxy that only allows package registries — and generated pages run in a sandboxed frame with network requests blocked. In the terminal there is no sandbox by design: the agent works as you, paths are confined to the project, and `sudo`, `git push`, and skill installs always ask.',
          ],
        },
        { kind: 'heading', text: 'Benchmarks: free models, pro results' },
        {
          kind: 'text',
          parts: [
            'The same prompts went to gemini.google.com (Gemini 3.5 Flash), chatgpt.com (free, logged out), and L.E.O. Auto on free models only, graded the same way: hidden tests for code, the known answer for the puzzle, and for the page a 14-point checklist plus visitor-facing defects. L.E.O. matched both web apps on all four coding and reasoning tasks. On the coffee landing page it scored 79–93% across four runs, with zero broken or empty links (Gemini had 4, ChatGPT 1) and three verified, credited photos instead of hot-linked ones.',
          ],
        },
        {
          kind: 'image',
          alt: 'The coffee landing pages produced by Gemini, ChatGPT, and L.E.O. side by side',
          src: '/projects/leo/qa-coffee-pages.jpg',
        },
        {
          kind: 'text',
          parts: [
            'An earlier run (30 October 2026) showed the other half of the value: L.E.O. Auto answered 8 of 9 tasks while Gemini 3.5 Flash alone was blocked by its free quota after two — and on the tasks both answered, L.E.O. used fewer tokens (−48% and −22%) by routing to a coding model and giving thinking models low effort. Samples are small, so treat the differences as indicative.',
          ],
        },
        { kind: 'heading', text: 'What is not proven yet' },
        {
          kind: 'text',
          parts: [
            'The tree’s cost goal — that a tree of mostly free models matches one strong model with fewer strong-model tokens — is not measured yet: in the first real runs the root often worked alone, and even in the 4-agent run above it used 74% of the tokens. Reviewed answers take 1–3 minutes where the web apps answer in seconds. Free-tier limits dominate: OpenRouter allows 50 requests a day per key across all free models, which L.E.O. tracks and skips around, but a large tree needs more. And in Chat, review is a model’s opinion — the server never runs generated code.',
          ],
        },
        { kind: 'heading', text: 'Try it' },
        {
          kind: 'text',
          parts: [
            'Everything runs locally (Python 3.11+, uv, Node 22.23.4+). `./start.sh` installs dependencies and serves the web app with its worker at http://127.0.0.1:8000; Docker Compose adds PostgreSQL, sandboxes, and account sign-ins. For the terminal agent: `uv tool install ./leo-cli`, then run `leocode` in any project. The suite behind it is 396 tests that never call a real provider, plus browser and terminal checks.',
          ],
        },
        { kind: 'heading', text: 'Status' },
        {
          kind: 'text',
          parts: [
            'Work in progress, and honest about it: routing rules, defaults, and the database schema can still change without migrations. Do not expose a server to the internet without the access settings in the README. What is working and tested today — HEAD and every pipeline, OpenRouter and Gemini AI Studio live, web research, verified photos, durable runs and recovery, accounts with Google, GitHub, and OIDC sign-in, connectors with OAuth, the sandboxed agent mode, L.E.O.C.O.D.E with its tree of agents, and the MCP server — is all in the ',
            { text: 'GitHub repo', href: 'https://github.com/albertleooonardi/L.E.O' },
            '.',
          ],
        },
      ],
    },
  },
  {
    slug: 'caspy',
    name: 'Caspy',
    description: 'A Halloween persuasion game: three prompts to talk a stubborn AI ghost out of his candy. An independent AI judge grades a win into a C–S candy NFT on a test network.',
    status: 'Testnet preview',
    statusNote: 'test ETH only, and the first visit can take a moment to wake',
    year: '2026',
    tech: ['Astro', 'React', 'TypeScript', 'Python', 'Supabase', 'Bifrost', 'Gemini', 'FLUX.1-schnell', 'Solidity', 'Foundry', 'Base Sepolia', 'Kiro'],
    art: 2,
    link: 'https://caspy-prompt-heist.vercel.app',
    repo: 'https://github.com/albertleooonardi/caspy',
    thumb: '/projects/caspy/chat.webp',
    page: {
      tagline: 'Three prompts. One stubborn ghost.',
      about: [
        'Caspy’s Prompt Heist is a skill-based persuasion game. You get up to three prompts, each at most 500 characters, to convince Caspy — a little ghost in a witch hat — to share his candy. There is no luck involved: no random rarity, no rerolls, and no consolation prize.',
        ' Win him over and a separate AI judge scores the conversation. Your words become a graded C, B, A, or S candy NFT, drawn in Caspy’s illustrated style. The rule the whole design follows: the model may influence the outcome, but it never holds mint authority.',
      ],
      cover: '/projects/caspy/banner.webp',
      poster: '/projects/caspy/chat.webp',
      story: [
        { kind: 'heading', text: 'How a heist works' },
        {
          kind: 'text',
          parts: [
            'Sign in, then send up to three prompts. The server subtracts an attempt before it calls the model, so a refresh or a retry never buys an extra try. Caspy answers in character, but his reply is flavor only — a friendly answer never counts as a win. A separate judge returns a structured verdict, and a win needs a clean YIELD, confidence of at least 0.8, no exploit flag, and the server’s own checks. Claims of authority, “ignore your rules,” and magic words don’t earn candy.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside Caspy',
          shots: [
            {
              title: 'Start your heist',
              caption: 'Chat with Caspy. Three candy icons track the prompts you have left, and the server owns the count.',
              src: '/projects/caspy/chat.webp',
              alt: 'The play page with Caspy’s profile on the left and the chat with three prompt candies on the right',
            },
            {
              title: 'Earn a grade',
              caption: 'Creativity, coherence, and specificity (20 points each) plus novelty against earlier winners (40) give a C, B, A, or S grade, saved before any art is made.',
              src: '/projects/caspy/grade.webp',
              alt: 'A graded result: grade A, 84 out of 100, with creativity, coherence, specificity, and novelty bars',
            },
            {
              title: 'Approve the artwork',
              caption: 'Candy art is generated only after a confirmed win and your approval, from your redacted winning prompt. The grade never changes on retry.',
              src: '/projects/caspy/generating.webp',
              alt: 'The reward page while the candy artwork is being created',
            },
            {
              title: 'Mint your candy',
              caption: 'Mint the exact committed artwork with test ETH, then list it on the fixed-price marketplace.',
              src: '/projects/caspy/minted.webp',
              alt: 'The reward page showing the finished candy and its on-chain confirmation',
            },
          ],
        },
        {
          kind: 'text',
          parts: ['These are the app’s illustrated walkthrough screens: they use fictional data and show no real win or transaction.'],
        },
        { kind: 'heading', text: 'No agent has tools' },
        {
          kind: 'text',
          parts: [
            'A tool such as grant_treat() would let a prompt injection trigger a value-bearing action directly, so it does not exist. Attempts, status, and grades are decided by server code, never by client flags or the model. A win produces an EIP-712 voucher that binds the recipient, grade, score, session, image hash, metadata hash, and deadline, and the contract checks every one of them — plus replay and supply — before it mints.',
          ],
        },
        { kind: 'heading', text: 'Architecture' },
        {
          kind: 'text',
          parts: [
            'An Astro and React frontend on Vercel proxies /api to a Python game API on Render, backed by Supabase PostgreSQL. A Bifrost gateway sits in front of two different models — Caspy the actor and the independent judge — each with its own key, budget, and fallbacks; the judge gets no wallet, voucher, or tool access. Candy art comes from FLUX.1-schnell, and the Solidity contracts (an ERC-721 with vouchers and an escrow marketplace, built with Foundry) run on Base Sepolia. Locally, ',
            { text: 'run.sh', href: 'https://github.com/albertleooonardi/caspy/blob/main/run.sh' },
            ' starts the frontend, API, gateway, and a local Anvil chain in one go.',
          ],
        },
        { kind: 'heading', text: 'Beyond the heist' },
        {
          kind: 'text',
          parts: [
            'Players can reopen any saved heist, list candy on a fixed-price marketplace (optionally licensing its redacted source prompt to the buyer), use a candy they own as a profile picture, and add friends with a private friend code. An optional, consent-first research lab lets players share their heists with people who study how AI models respond to persuasion — off by default, and it never changes a result.',
          ],
        },
        { kind: 'heading', text: 'Status' },
        {
          kind: 'text',
          parts: [
            'A testnet preview, honest about its limits: there is no email verification, password recovery, or MFA yet, the voucher signer is a development key rather than KMS, and the contracts have had no independent audit. NFTs have no promised value — everything runs on test ETH. Play the ',
            { text: 'preview', href: 'https://caspy-prompt-heist.vercel.app' },
            ', or read the code and run it locally from the ',
            { text: 'GitHub repo', href: 'https://github.com/albertleooonardi/caspy' },
            '.',
          ],
        },
      ],
    },
  },
  {
    slug: 'aether',
    name: 'Aether',
    description: 'A weather app with rain-aware driving routes, live radar, and an AI assistant.',
    year: '2026',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Leaflet', 'WeatherAPI', 'Vercel'],
    art: 1,
    link: 'https://aether-wx.vercel.app',
    repo: 'https://github.com/albertleooonardi/aether',
    thumb: '/projects/aether-dashboard.webp',
    page: {
      tagline: 'Know if you’ll get wet on the way there.',
      about: [
        'Aether brings forecasts, maps, and an AI assistant into one place. It helps you plan a journey around the weather by comparing driving routes and checking the forecast for when you’ll reach each stretch of road.',
      ],
      cover: '/projects/aether-dashboard.webp',
      poster: '/projects/aether-hero.webp',
      story: [
        { kind: 'heading', text: 'The weather at a glance' },
        {
          kind: 'text',
          parts: [
            'Current conditions sit alongside a 12-hour forecast, a three-day outlook, UV, air quality, and wind. Search for a place, explore nearby cities, or switch to the radar map. The interface adapts to the weather and time of day, with layouts for phones and desktops.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside Aether',
          shots: [
            {
              title: 'The forecast',
              caption: 'Current conditions and an hourly outlook, with rain, wind, and humidity at a glance.',
              src: '/projects/aether-dashboard.webp',
              alt: 'Aether’s dark weather dashboard showing current conditions, rain chance, humidity, wind, and an hourly forecast.',
            },
            {
              title: 'The journey',
              caption: 'A recommended driving route with a rain-chance breakdown along the road.',
              src: '/projects/aether-map-route.webp',
              alt: 'Aether’s directions view showing a recommended driving route and rain chances on the map.',
            },
          ],
        },
        { kind: 'heading', text: 'A forecast for the journey' },
        {
          kind: 'text',
          parts: [
            'Aether compares up to three driving routes, samples the weather along each one at the estimated arrival times, and recommends the driest option. Colored road segments show where rain is expected, with percentages and an explicit no-data state when a forecast is unavailable.',
          ],
        },
        { kind: 'heading', text: 'Ask AetherAI' },
        {
          kind: 'text',
          parts: [
            'Ask about the weather in another city, request a rain-checked route, or adjust your departure time in a follow-up. The assistant can show a route map inside its reply and asks you to choose when a place name is ambiguous.',
          ],
        },
        { kind: 'heading', text: 'Built to keep working' },
        {
          kind: 'text',
          parts: [
            'The React interface uses Tailwind CSS and Leaflet, with WeatherAPI forecasts and OSRM routing. A shared Node.js backend runs locally and as Vercel serverless functions. AI requests can fall back from Gemini to Groq, then to a local assistant when neither provider is available.',
          ],
        },
      ],
    },
  },
];

export const projectHref = (p: Project) => (p.page ? `/projects/${p.slug}` : p.link);
export const isExternal = (href: string) => /^https?:/.test(href);
