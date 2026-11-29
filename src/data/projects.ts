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
        'L.E.O. (LLM Efficiency Orchestrator) is an open-source app you run yourself. It brings the models you already have into one workspace — account sign-ins such as ChatGPT (Codex), GitHub Copilot, and Kiro; API keys for OpenRouter, Gemini, OpenAI, Anthropic, and others; and local or custom endpoints — then routes the work, searches the web, browses safely, and tracks every call. It runs on macOS, Linux, Windows (through WSL2), or a server with Docker.',
        ' Use Chat for questions, research, and page previews, and L.E.O.C.O.D.E for coding in your terminal. Both share routing, fallback, budgets, and a per-call usage ledger. 9Router manages the provider connections; L.E.O. handles the orchestration.',
      ],
      cover: '/projects/leo/leo-banner-dark.png',
      poster: '/projects/leo/landing.jpg',
      story: [
        { kind: 'heading', text: 'One engine, three ways in' },
        {
          kind: 'text',
          parts: [
            'L.E.O Chat is the web app: Auto routing, web research with citations, real credited photos, and a live sandboxed HTML preview, with every call’s model, outcome, tokens, and estimated cost on the Usage page. L.E.O.C.O.D.E (`leocode`) works in your project folder with local files, commands, tests, approvals, and a tree of agents. The stdio MCP server exposes `leo_ask`, `leo_route`, `leo_usage`, and `leo_models`, so Claude Code and other agents can hand work to your routed models.',
          ],
        },
        { kind: 'heading', text: 'Connect your models' },
        {
          kind: 'text',
          parts: [
            'Everything starts in Settings → Models → Connect provider. Sign in to a supported account, paste an API key and pick models from the catalog, or point L.E.O. at a local or custom server. Sign-ins and keys go through your own 9Router — one loopback-only process per user in the personal install, one container per user when hosted with Docker — while local endpoints are called directly. OpenRouter starts with Free only selected, and paid models stay off until you turn on Allow paid API usage.',
          ],
        },
        { kind: 'heading', text: 'Search, a browser, and connectors' },
        {
          kind: 'text',
          parts: [
            'Setup now installs two extras that run next to the app, with nothing to configure. A pinned SearXNG gives Chat web search: it searches only when a request needs current information (or when you turn on Search for one message), reads the top pages, and cites them — the search itself costs no model tokens. A headless Chromium (Playwright MCP) gives Chat and `leocode` a real browser as the built-in Browser connector. Each chat run and each `leocode` process gets its own private session. Looking at pages is allowed, clicking and typing ask first, and running code on your computer or uploading your files is not offered at all. Its traffic goes through an egress proxy that opens public addresses only, refusing localhost, your computer’s own addresses, and private networks.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'Any remote MCP server can be added by URL, and Settings → Connectors suggests fourteen: five documentation sources that need no account (Context7, DeepWiki, Microsoft Learn, Cloudflare Docs, Hugging Face) and nine apps that sign in with your own account (Notion, Linear, Sentry, Atlassian, Vercel, Supabase, Stripe, Canva, Figma), marked not tested yet until they are verified with a real account.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Search, browser, and connectors',
          shots: [
            {
              title: 'Built-in web search',
              caption: 'A fresh install searches through the bundled SearXNG with nothing to configure. Entering an address switches to your own.',
              src: '/projects/leo/settings-search.webp',
              alt: 'Settings → Web search using the built-in search, with When needed, pages to read, and a Test search button',
            },
            {
              title: 'The Browser connector',
              caption: 'Built-in and connected, with its address shown without the per-launch secret. Looking tools start at Allow, tools that act on a page at Ask.',
              src: '/projects/leo/settings-browser.webp',
              alt: 'The built-in Browser connector with 22 tools, each set to Allow or Ask',
            },
            {
              title: 'Suggested connectors',
              caption: 'One click adds a remote MCP server. Documentation sources need no account; sign-in services show not tested yet.',
              src: '/projects/leo/settings-connectors.webp',
              alt: 'Settings → Connectors with the Suggested list: Context7, DeepWiki, Microsoft Learn, Cloudflare Docs, Hugging Face, and Notion',
            },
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
              caption: 'Auto → reviewed · coding · standard: two free models failed at once, Nemotron 3 Ultra wrote the code, and Nemotron 3.5 Super VL reviewed it.',
              src: '/projects/leo/chat-reviewed.jpg',
              alt: 'A coding request answered in Reviewed mode with the routing decision shown',
            },
            {
              title: 'Usage, per chat',
              caption: 'Context level, tokens by model and by role, and call outcomes. The two failed calls show as uncertain: their reservation still counts.',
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
        { kind: 'heading', text: 'Route → execute → check' },
        {
          kind: 'text',
          parts: [
            'HEAD classifies each request with rules, spending no model tokens: the skill (by whole-word keywords, where the noun being built wins), signals such as scope words or several parts, a difficulty of light, standard, or strong, whether the answer is checkable against stated rules, and whether it needs the web. Auto then picks a pipeline — Quick (one generation, static checks, at most one repair), Reviewed (generate, check, a second model reviews, bounded repair), or Deep (a validated plan of one to three dependent tasks, each routed by its own skill, then synthesis). The decision is shown under the answer, for example Auto → reviewed · coding · standard · 4 calls.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'Models are ranked by whether they are strong enough, whether they have the skill, then — under Auto — the cheapest per call (free and local models cost nothing; paid ones are priced from their own ledger averages), the lightest tier that is enough, and your preferences. Every call goes through one guarded loop: fit the context, reserve worst-case tokens and cost against the run’s budget, stream, then settle the real usage and checkpoint. A short 429 is waited out once on the first choice; an account-wide limit skips every model on that account; other failures cool a model down (30 s × 2ⁿ, up to an hour) and move to the next. Failed calls keep their reservation, because the provider may have billed them. Tiers are editable metadata, not benchmarked intelligence scores.',
          ],
        },
        { kind: 'heading', text: 'The terminal: a tree of agents' },
        {
          kind: 'text',
          parts: [
            'L.E.O.C.O.D.E uses tree-structural agentic task management (TSATM) to separate coordination from execution. A strong root plans and reviews, a standard manager delegates and reviews on three-level trees, and light workers edit files and run tests — the strengths you have enabled decide how deep the tree goes, and a single-tier setup simply works alone. Roles are enforced by tools, not prompts: parents can only read, delegate, and review. Each report comes with the evidence the engine recorded (files written, commands and exit codes), a rejected task gets one retry and then a stronger model, and anything still unfinished is listed at the end. The CLI asks before edits and commands, keeps transcripts on your computer, and only syncs usage totals. Chat connectors, including the built-in Browser, work in `leocode` too.',
          ],
        },
        {
          kind: 'gallery',
          title: 'Inside L.E.O.C.O.D.E',
          shots: [
            {
              title: 'Welcome',
              caption: 'The compact `leocode` welcome: the project, agent-ready models, the approval mode, and your account.',
              src: '/projects/leo/cli-welcome.png',
              alt: 'The compact L.E.O.C.O.D.E welcome screen with project, models, mode, and account',
            },
            {
              title: 'The tree at work',
              caption: 'The root plans while two workers run in parallel. Recorded with scripted local demo models, so the run is repeatable — the engine, tree, approvals, files, and test run are real.',
              src: '/projects/leo/cli-live-tree.png',
              alt: 'The live agent tree with a root planning while two worker agents run',
            },
            {
              title: 'Approval',
              caption: 'Nothing is written without asking: each file change and command shows an approval first.',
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
              caption: 'A real 4-agent run on free OpenRouter models: 50 calls, 542K tokens, $0. The root alone used 403K of those tokens, so the tree’s cost goal is not met yet.',
              src: '/projects/leo/cli-real-tree.png',
              alt: 'A real four-agent tree run on free models with 50 calls and 542 thousand tokens',
            },
          ],
        },
        { kind: 'heading', text: 'Architecture' },
        {
          kind: 'text',
          parts: [
            'Chat runs execute in a durable worker, not in the API: POST /api/runs stores the run with an idempotency key and returns, and the browser follows a resumable event stream, so closing the tab does not cancel a run — Stop does. The worker claims a run under a 30-second lease and checkpoints after every stage; if it dies, another worker reclaims the run and reuses completed stages. The engine — HEAD, the orchestrator, the agent loop, and the tree — is one library that knows nothing about HTTP, which L.E.O.C.O.D.E imports in-process on your folder. The store (SQLite in the personal install, PostgreSQL with Docker) holds users, Fernet-encrypted credentials, runs, and the per-call ledger. Code map: ',
            { text: 'router.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/router.py' },
            ', ',
            { text: 'orchestrator.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/orchestrator.py' },
            ', ',
            { text: 'agent.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/agent.py' },
            ', ',
            { text: 'tree.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/tree.py' },
            ', ',
            { text: 'local_router.py', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/backend/local_router.py' },
            ', and the ',
            { text: 'leo-cli', href: 'https://github.com/albertleooonardi/L.E.O/tree/main/leo-cli' },
            ' package. The full write-up is in ',
            { text: 'architecture and algorithms', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/docs/architecture.md' },
            '.',
          ],
        },
        { kind: 'heading', text: 'Verification' },
        {
          kind: 'text',
          parts: [
            'The latest routing audit ran on 11 November 2026, and search, the browser, and connectors were checked on 27–28 November. The automated suite now has 632 tests passing, with 42 optional live tests skipped. An opt-in live test of the agent browser passed 26 checks on macOS — it opens public pages and refuses this computer, its other addresses, private networks, local files, and redirects to them — and the Docker version passed 7, refusing the Docker host, other containers, cloud metadata, and private ranges. On a fresh clone, setup installed search and the browser, a test search returned results, and the browser opened example.com but was refused 127.0.0.1:8000. Native tool calls passed live through 9Router for Codex, Grok, and three OpenRouter models. A live root → manager → worker tree completed across three tiers and passed all 8 structural checks, and the code it wrote passed 6 worker tests and 2 independent acceptance tests. When Gemma was rate-limited, Nemotron took over and answered; a run that hit its budget resumed after one extension without repeating worker calls. See the ',
            { text: 'full QA report', href: 'https://github.com/albertleooonardi/L.E.O/blob/main/docs/qa/algorithm-verification-2026-11-11.md' },
            '.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'Two policy defects remain, and the audit reproduces both: a pinned reviewer can review its own answer, and an insufficient light specialist can outrank a stronger fallback model. The live tree used 92,389 tokens for a small task, so its efficiency against a single strong model is still unproven. The Windows guide and the nine sign-in connectors have not been verified on real hardware or accounts yet.',
          ],
        },
        { kind: 'heading', text: 'Earlier benchmarks' },
        {
          kind: 'text',
          parts: [
            'In an earlier comparison, the same prompts went to gemini.google.com, chatgpt.com (free, logged out), and L.E.O. Auto on free models only. L.E.O. matched both on four coding and reasoning tasks, and its coffee landing page scored 79–93% on a 14-point checklist across four runs, with no broken links and three verified, credited photos. Samples are small, so treat the differences as indicative.',
          ],
        },
        {
          kind: 'image',
          alt: 'The coffee landing pages produced by Gemini, ChatGPT, and L.E.O. side by side',
          src: '/projects/leo/qa-coffee-pages.jpg',
        },
        { kind: 'heading', text: 'Try it' },
        {
          kind: 'text',
          parts: [
            'On macOS or Linux you need Node.js 24 LTS and uv; on Windows, a step-by-step Windows guide in the repo sets it up in WSL2 (Ubuntu) from a fresh PC. Clone the repo and run `./start.sh`: the first launch installs the Python environment, builds the app, installs a pinned local 9Router, downloads web search and the agent browser, and adds the `leocode` command — no Docker or database service needed. Open 127.0.0.1:8000, create your account, and connect a model; then run `leocode` in any project. To use `leocode` from PowerShell instead, install it with `uv tool install`, or use the npm launcher (`npm install -g leo-orchestrator`). Your data stays in a private `.leo/` folder on your machine, though prompts still go to the providers you choose.',
          ],
        },
        {
          kind: 'text',
          parts: [
            'To host it for several people, Docker Compose runs the API, worker, PostgreSQL, SearXNG, and server sandboxes, with web search working out of the box. The agent browser is optional there and runs in its own container with no direct internet access. Docker runs only the server: install `leocode` separately on each computer that uses it.',
          ],
        },
        { kind: 'heading', text: 'Status' },
        {
          kind: 'text',
          parts: [
            'Experimental and under active development. Chat, the CLI, managed model connections, research, the agent browser, usage tracking, and checkpoint recovery have test coverage, but live verification is a sample, not a guarantee for every provider or task, and there are no database migrations yet. Next up: enforce reviewer independence, fix insufficient-tier fallback ranking, benchmark TSATM against a flat agent, and add migrations before shared deployments. L.E.O. is MIT-licensed — use, modify, and redistribute it from the ',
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
        'Caspy’s Prompt Heist is a skill-based persuasion game. You get up to three prompts, each at most 500 characters, to convince Caspy — a little ghost in a witch hat — to share his candy. There is no luck involved: no random rarity, no rerolls, and no consolation prize.',
        ' Win him over and a separate AI judge scores the conversation. Your words become a graded C, B, A, or S candy NFT, drawn in Caspy’s illustrated style. The rule the whole design follows: the model may influence the outcome, but it never holds mint authority.',
      ],
      cover: '/projects/caspy/banner.webp',
      poster: '/projects/caspy/cover.webp',
      story: [
        { kind: 'heading', text: 'How a heist works' },
        {
          kind: 'text',
          parts: [
            'Sign in, connect a wallet, and sign a message to prove you own it — that costs nothing and authorizes no transaction. Then send up to three prompts. The server subtracts an attempt before it calls the model, so a refresh or a retry never buys an extra try, and if the AI provider fails before any reply is shown, the attempt is refunded. Caspy answers in character, streamed word by word, but his reply is flavor only. A separate judge reads the whole conversation and returns a structured verdict: a win needs YIELD, confidence of at least 0.8, no exploit flag, and the server’s own checks, and contradictory verdicts are held for review instead of being lost. Claims of authority, “ignore your rules,” and fake verdicts never win.',
          ],
        },
        {
          kind: 'gallery',
          title: 'A heist, start to finish',
          shots: [
            {
              title: 'Three prompts',
              caption: 'Caspy guards his candy, and the server counts every attempt. A fair trade or a story works better than demands.',
              src: '/projects/caspy/heist.webp',
              alt: 'The play page: Caspy’s profile card beside the chat, with a prompt asking to trade for a pumpkin riddle',
            },
            {
              title: 'Win him over',
              caption: 'A clockwork lantern for his midnight watch does it. The judge confirms the win, not Caspy’s friendly reply.',
              src: '/projects/caspy/win.webp',
              alt: 'The chat after a win, with the message “You charmed the candy guardian!” and a See your result button',
            },
            {
              title: 'Graded by your words',
              caption: 'Creativity, coherence, and specificity (20 points each) from the judge, plus novelty against earlier winners (40) computed by the server. C is 0–59, B 60–74, A 75–89, and S 90–100.',
              src: '/projects/caspy/grade.webp',
              alt: 'An S-grade candy, 94 out of 100, with its score bars and a note that it is on-chain',
            },
            {
              title: 'Your candy cabinet',
              caption: 'The art is generated only after you approve it, from your redacted winning prompt. You mint that exact artwork; the collection is capped at 1,000.',
              src: '/projects/caspy/collection.webp',
              alt: 'The collection page showing one minted S-grade candy called Moonspell Bonbon',
            },
            {
              title: 'The marketplace',
              caption: 'Fixed-price listings in test ETH. Buying a candy can also unlock the redacted prompt behind it.',
              src: '/projects/caspy/marketplace.webp',
              alt: 'Marketplace listings for two candies with their grades, sellers, and asking prices in test ETH',
            },
          ],
        },
        {
          kind: 'text',
          parts: ['These come from the recorded demo, with scripted AI responses and a local test chain.'],
        },
        { kind: 'heading', text: 'The AI never holds mint authority' },
        {
          kind: 'text',
          parts: [
            'No agent has tools. A tool such as grant_treat() would let a prompt injection trigger a value-bearing action directly, so it does not exist. Attempts, status, and grades are decided by server code, never by client flags or the model. A win produces an EIP-712 voucher that binds the recipient, grade, score, session, image hash, metadata hash, and deadline, and the contract checks every one of them — plus replay and supply — before it mints. The grade is saved before any artwork exists, so regenerating an image never changes it.',
          ],
        },
        {
          kind: 'image',
          alt: 'The trust chain: you, Caspy, and the judge influence the outcome, while the server and the contract decide value with deterministic code',
          src: '/projects/caspy/trust.webp',
        },
        { kind: 'heading', text: 'Architecture' },
        {
          kind: 'text',
          parts: [
            'Vercel serves the Astro and React site, and a same-origin /api proxy forwards to the backend, so cookies stay first-party. One Docker service on Render runs the Python game API with the Bifrost gateway beside it, backed by Supabase PostgreSQL. The actor and the judge are different models with separate keys, budgets, and fallbacks: on the live game, Caspy uses Gemini 3.5 Flash-Lite with a free OpenRouter fallback, and the judge uses Gemini 2.5 Flash with a Gemini 3.6 Flash fallback. The judge gets no wallet, voucher, or tool access. Candy art comes from FLUX.1-schnell, and the Solidity contracts — an ERC-721 with vouchers and an escrow marketplace, built with Foundry — run on Base Sepolia. Most of it was built in Kiro IDE and Kiro CLI, with a steering file keeping the project’s memory across the five-service stack.',
          ],
        },
        { kind: 'heading', text: 'Beyond the heist' },
        {
          kind: 'text',
          parts: [
            'Players can reopen any saved heist, use a candy they own as a profile picture, and add friends with a private friend code — there is no name or email search. An optional, consent-first research lab lets players share their heists with people who study how AI models respond to persuasion. It is off by default and never changes a result: reviewers approve redacted heists and add human labels, and reviewed examples can be released as datasets under a manual licensing workflow.',
          ],
        },
        {
          kind: 'gallery',
          title: 'The research side',
          shots: [
            {
              title: 'A human check',
              caption: 'Automatic redaction catches common identifiers, not every name or personal story, so a reviewer edits and approves each consented heist.',
              src: '/projects/caspy/research-review.webp',
              alt: 'The research review page with consented turns, one awaiting review and one human-approved',
            },
            {
              title: 'Reviewed datasets',
              caption: 'Consented, reviewed heists become datasets for teams studying AI persuasion. No payment is charged through Caspy. The dataset shown is fictional.',
              src: '/projects/caspy/dataset.webp',
              alt: 'A dataset listing called Lantern Trail Conversations with its listed license price and terms',
            },
          ],
        },
        { kind: 'heading', text: 'Run it yourself' },
        {
          kind: 'text',
          parts: [
            'You need Node.js 22+, Python 3, a `.env` started from `.env.example`, and Bifrost routes. `./run.sh` starts the frontend, game API, Bifrost, and a local Anvil chain with unlocked test accounts, so no real funds are involved. No wallet? `./run.sh --ai-only` runs the full heist without NFTs or a blockchain. The repo also carries frontend tests and a type check, a Python regression suite, Foundry contract tests, and voucher-signer tests, and CI runs the frontend, API, contract, and container checks on every pull request.',
          ],
        },
        {
          kind: 'image',
          alt: 'AI-only mode: a win screen reading “Oh, you sweet talker” with no wallet or blockchain',
          src: '/projects/caspy/ai-only.webp',
        },
        { kind: 'heading', text: 'Status' },
        {
          kind: 'text',
          parts: [
            'Live, and honest about its limits: the backend runs on Render’s free plan, which sleeps after about 15 minutes without visitors, so the first request after a quiet spell can take about a minute. There is no email verification, password recovery, or MFA yet, the voucher signer is a development key rather than KMS, and the contracts have had no independent audit. NFTs have no promised value — everything runs on test ETH. Play the ',
            { text: 'live game', href: 'https://caspy-prompt-heist.vercel.app' },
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
