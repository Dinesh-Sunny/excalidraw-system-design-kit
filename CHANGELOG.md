# Changelog

All notable changes to the kit. Versions follow [Semantic Versioning](https://semver.org): new items = minor, renames or removals = major.

## [Unreleased]

## [1.13.0] - 2026-11-28
Storage internals: how databases spread, copy and protect your data. The library now has 4,466 items.
- 4 new data blocks, each with its own icon, a sourced lesson and real tools: Consistent Hash Ring (tokens and virtual nodes, so adding a node moves only a small slice of keys), Quorum Replication (R + W > N, QUORUM and LOCAL_QUORUM), Write-Ahead Log (log first, one sequential flush per commit, replay after a crash) and Presigned Upload URL (short-lived signed links so big files go straight to object storage).
- A new "Storage internals" starter pack (11 blocks).
- Practice: the Coding Agent question has a new "Background agents" scenario that builds in Git Worktree, Code Search Index, Preview Environment and Merge Queue, with three new deep dives.
- Two new starting points in the estimator, File Storage and Sync and RAG Pipeline, with the same numbers as their practice questions.
- Fix: a practice link with a step that isn't a number (like `#q=url-shortener&s=scale`) now opens the first step instead of a blank page.

## [1.12.0] - 2026-11-21
Coding agents: everything around an agent that ships code. The library now has 4,462 items.
- 4 new blocks, each with its own icon, a sourced lesson and real tools: Git Worktree (one task, one branch, one folder, so many agents work in one repo at once), Code Search Index (n-gram index sharded by blob id, from GitHub's code search engine), Merge Queue (each PR tested with the latest main and the PRs ahead, so main stays green) and Preview Environment (a short-lived copy of the app with its own link for every pull request).
- A new "Coding agents" starter pack (13 blocks) with a Practise pill for the Coding Agent question.
- Two new starting points in the estimator, Video Streaming and Web Crawler, with the same numbers as their practice questions. The estimates step of those questions now opens them directly.

## [1.11.0] - 2026-11-14
Observability and security, plus four new starter packs. The library now has 4,458 items.
- 4 new ops blocks, each with its own icon, a sourced lesson and real tools: OTel Collector (receivers, processors and exporters, agent-to-gateway with tail sampling), SLO / Error Budget (multiwindow burn-rate alerts from the Google SRE workbook), Audit Log (who, what, when and where, with a signed digest chain) and Policy Engine (OPA or Cedar, default deny, decision logs).
- 4 new starter packs: Observability, Security and auth, Search, and Video and media. Packs with a design that has a practice question get a Practise pill.
- Block previews for Cache, Redis, Memcached, Read Replica, Shard, Message Queue, SQS, RabbitMQ, CDN, Load Balancer, Object Storage, Multi-region, Uptime and the new SLO block now have "Size it with your numbers": one tap opens the estimator right on that idea in "How the numbers connect" (`estimate/#go=links&n=<node>`).

## [1.10.0] - 2026-11-07
Agent infrastructure: run agents at scale, safely. The library now has 4,454 items.
- New full design: Agent Runtime Platform (control plane, fair run queue, workers with leases, a checkpoint per step, a microVM per run, LLM gateway, spend caps, MCP gateway and replayable traces), with a practice question: 6 deep dives, 2026 upgrades, a "Runs that last" round and two scenarios (background coding agents, support agents at scale).
- 4 new agent blocks, each with its own icon, a sourced lesson and real tools: MicroVM Sandbox (Firecracker / gVisor), Trace Store + Replay (OpenTelemetry GenAI spans), Spend Cap / Cost Meter and MCP Gateway (2026-07-28 MCP spec: stateless, Mcp-Method and Mcp-Name headers).
- A new "Agent infrastructure" starter pack (14 blocks) with a Practise pill.
- Deep links such as `#pack=`, `#board` or a section now scroll straight to the content instead of stopping at the hero.
- "LLM Gateway" boxes in practice designs now link to the AI Gateway block, and the how-to guide card shows the current version.

## [1.9.1] - 2026-11-05
A proper data model kit, so the data model step needs no back and forth. The library now has 4,449 items.
- ERD tables in one format: table name on top, then column, keys (PK FK UQ IX NN) and type in aligned rows, `→ table.id` for foreign keys, `-- note` for notes, and a footer for the database, indexes, shard key and the "because". One new row = one new line.
- Relation lines use crow's-foot ends (one / many) and stay attached when you move the tables.
- New: Data Model Card (tables, DB choice, index per query, shard key, where big, hot and temporary data go), Keys and Types (PK FK UQ IX NN, bigint vs uuid, varchar, text, timestamp in UTC, jsonb, enum), Join Table (N : M with a composite key), Wide-Column Table (partition and clustering keys), Query Check (every API call has a fast path), and a worked Google Docs example (users, permissions, documents, edits, snapshots, plus what is not a table).
- The two existing Data Model items use the new format (same names and ids).
- All in the Interview starter pack; Practice's data step links to it.

## [1.9.0] - 2026-11-05
Emoji, an Estimator and a Tools menu. The library now has 4,443 items (up from 479).
- Every Unicode emoji (Emoji 18, from emojibase-data 18.0.0) in a new `sd:emoji/` section: 1,923 emoji plus all 2,040 skin-tone versions, named with the official Unicode name and searchable tags, for example `sd:emoji/ Rocket - travel places transport space emoji`.
- Blocks site: an Emoji category with the 9 Unicode groups, a skin-tone picker, search, recently used, keyboard arrows, and one tap to copy any emoji into Excalidraw. Emoji also show up under block search results.
- Tools menu in the header on every page, with quick links into the estimator (latency budget, uptime budget, how the numbers connect, what-ifs, interview script, numbers worth knowing) and the 45-min playbook.
- Estimator page (`/estimate/`): rough numbers in (users, writes, reads per write, peak, sizes, years, copies, latency and availability targets), non-functional requirements out as a sticky note you can copy to Excalidraw, as text, Markdown or a link. Cards with the maths for writes, reads, storage, bandwidth, cache and servers; a latency budget built from real latency numbers; an uptime budget with parts-in-a-row maths; blocks that fit the numbers. Starting points match the practice questions.
- Learn on the same page: why we estimate, how to use it, how every number connects (tap along the chain from inputs to results to design choices), what-if comparisons, a five-point interview script revealed one at a time, and words to know.
- Practice estimates step links to the estimator with the same numbers; every footer links to it.

## [1.8.1] - 2026-11-04
- Core Entities: a checklist note and a Core Entities Map (entity boxes with 1 : N links) for the step right after requirements. Both are in the Interview starter pack, and the Interview Flow note now has the Core entities step (2 min). The library now has 479 items.

## [1.8.0] - 2026-11-02
LangChain Deep Agents. The library now has 477 items.
- 11 new agent blocks for the `deepagents` harness: Todo List (write_todos), Task Tool (spawn sub-agent), Async Sub-agents, Backend Router (State / Store / Disk), AGENTS.md Memory, Agent Middleware, Filesystem Permissions, Code Interpreter (eval, QuickJS), Agent Server (LangSmith Deployment), Agent Event Stream and ACP (agent in editor).
- 5 new agentic patterns: Deep Agent Anatomy, Middleware Hooks (the 6 hooks placed in one loop, with ordering and jump_to), Middleware Stack (harness middleware plus limits, retries, fallback and PII), Sub-agent Delegation (isolated, fork, async) and Backend Routing.
- A new "Deep Agents (LangChain)" starter pack.

## [1.7.1] - 2026-11-02
- 5 loop links (`sd:link/`) for drawing loops on the canvas: Loop Arrow, Tool Call Loop (LLM calls a tool, the result comes back), Self Loop (repeat until done), Agent Loop Ring (think, act, observe) and Retry Loop (dashed, with backoff). The library now has 461 items.

## [1.7.0] - 2026-11-02
Frontend system design. The library now has 456 items (up from 371).
- 39 new frontend building blocks (`sd:fe/`), each with its own icon, a sourced lesson, nested concepts and real tools: rendering (CSR, SSG, ISR, streaming SSR, React Server Components, islands, app shell + router, micro-frontends, design system), state and data (global store, server-state cache, normalized cache, GraphQL client, forms, URL state, optimistic updates), network and realtime (API client, WebSocket, SSE, polling, offline outbox), the browser platform (Service Worker, IndexedDB, storage and cookies, Web Workers, HTTP cache), performance (code splitting, virtualized lists, infinite scroll, responsive images, prefetch, debounce, Core Web Vitals, RUM) and quality (accessibility, i18n, CSP + XSS, auth in the browser, feature flags).
- 10 Angular and hybrid mobile blocks: Signals + Zoneless, Deferrable Views (@defer), RxJS Streams (NgRx), Hybrid App Shell (Ionic + Capacitor), Live Updates (OTA), Deep Links, Push Notifications, Secure Storage + Biometrics, Money Formatting and App Hardening; Angular, Ionic and RxJS tools on the frontend blocks.
- 15 frontend patterns (`sd:fep/`): Idempotent Payment Submit, Critical Rendering Path, Rendering Strategies, Streaming SSR + Hydration, Stale-While-Revalidate, Optimistic Update, Offline-First Sync, Realtime Options, Virtualized Infinite List, Micro-Frontends, Browser Auth (BFF), Web Caching Layers, Responsive Images, Frontend Observability and the JavaScript Event Loop.
- 12 frontend full designs with practice questions in the RADIO flow (Requirements, Architecture, Data model, Interface, Optimizations): News Feed, Autocomplete, Chat App, Photo Gallery, E-commerce Storefront, Video Player, Collaborative Editor, Email Client, Spreadsheet Grid, Travel Booking, Mobile Money App and Admin Dashboard - each with deep dives, 2026 upgrades, a question-specific round and scenarios (low-end phones, accessibility first, offline, global audience, huge scale).
- 7 frontend interview notes: React to Angular, RADIO Framework, Frontend Requirements, Core Web Vitals, State Placement, Component API and Frontend Optimizations.
- 4 new starter packs: Frontend interview starter, Frontend performance, Frontend data and realtime, Mobile fintech frontend.
- Frontend and Frontend patterns have their own filters on the site, and "frontend" is a search chip.

## [1.6.0] - 2026-10-31
The library now has 371 items (up from 314), plus Practice, Explore and a lesson in many blocks on the site.
- 4 new starter packs: Realtime apps (sockets, fan-out, calls, shared editing and push), Payments (idempotency, sagas, the outbox and a ledger), Data pipeline (change capture, streams, batch jobs and the lakehouse) and AI interview research (the five new research designs with the blocks they lean on). 17 packs in all.
- A pack that holds a full design now has a Practise button that opens that design's interview question, so Payments takes you straight to practising the Payment System, and Realtime apps to the Chat System.
- AI interview research: 5 new full designs with practice questions - AI Interview Research Platform, Live AI Moderator, Interview Media Pipeline, Insight Synthesis Engine and Research Knowledge Base - covering AI-moderated video interviews, adaptive probing, resumable uploads, grounded quotes, theme clustering and cited answers across studies, with scenarios for global brands, startups, health research, async answers, screen share, EU residency, weekly waves and MCP access.
- Explore: a new page that turns the whole kit into one mind map you can walk into (area -> block -> concepts -> plain explanation), with gliding motion; double-click any block on the practice canvas (or tap Go inside) to walk its ideas the same way.
- Production agents: Production Agent Platform design and practice question (8 deep dives, customer rollout and AI Voice Tutor scenarios), 4 new agent patterns (Agent Harness, Context Engineering, Durable Human-in-the-Loop, Scoped Credentials) and 8 new blocks (Context Compaction, Agent Filesystem, Context Hub, Run Config, Agent Channels, Agent Auth Handler, Credential Broker, Agent Eval Harness), with sourced concept trees.
- Tools in every block: real products for 150 blocks (open source and managed, linked to official docs), so searching "supabase", "langsmith" or "sentry" finds the right block; designs show an example stack block by block (AI Voice Tutor, Workplace Knowledge Agent), and practice shows the tools as each block lands.
- 6 new blocks: SSR Web App, Typed Classifier, Visual Renderer (2D / 3D), Agent Harness, Error Tracking and Uptime / Status.
- Workplace Knowledge Agent: a new full design for permission-aware enterprise agents on a work graph (hybrid retrieval, rerank, permissions checked twice, model per stage, Read/Draft/Act skills with approval, audit + evals) with a practice question, 7 deep dives and three scenarios: rollout for one big customer, regulated bank and startup on day one.
- AI Voice Tutor: a new full design (voice, live canvas, router, learner model, spaced repetition, planner, evals) with a practice question at interview depth - latency budget, barge-in, generative UI, memory, consistent grading, Read/Draft/Act - and three scenarios: onboarding tutor at work, exam prep at scale and kids mode.
- 6 new blocks, each with its own icon and a sourced lesson: WebRTC SFU (LiveKit), Turn Detector (VAD), Realtime Sync (CRDT), Generative UI, Spaced Repetition (FSRS) and Learner Model.
- Four more lessons: Monitoring, Alerting (SLO burn rates), Distributed Lock and Feature Flags.
- Four more lessons: Human Approval, PII Redaction, Stream Processor (Flink) and Data Warehouse.
- Six more lessons: Token & Cost Metering, AI Gateway / Model Router, Citations, Context Builder, Dead Letter Queue and Workflow Engine.
- Six more lessons: Idempotency Store, Bloom Filter, Agent Skills, Tools (function calling), Prompt Cache and Batch Inference.
- AI search: 3 more designs with practice questions (Search Relevance Eval Loop, Agentic Search Loop, Pipeline Migration) and 6 more sourced lessons: Late Interaction (ColBERT), AI Answer Engine, Circuit Breaker, Scheduler / Cron, LLM Tracing and Headless Browser Farm.
- Lessons: Vector Index (HNSW knobs, BBQ quantisation with oversample and rescore, filtered search, object-storage indexes) and MCP Server (transports, OAuth scopes, code execution with MCP, tool poisoning).
- Two more sourced lessons: Guardrails (prompt injection, structured outputs, small classifiers first) and Semantic Cache (distance thresholds vs provider prompt caching).
- 3 new blocks for AI search designs: AI Answer Engine, Late Interaction (ColBERT) and Headless Browser Farm.
- 8 new AI search practice questions (new "AI search" filter) with requirements, estimates, APIs, data models, per-block notes and deep-dive answers. Six more sourced lessons: Keyword Index (BM25), Reranker, Offline Evals, LLM-as-Judge, OLAP DB (ClickHouse) and Bot / Crawler.
- AI search and AEO: 8 new full designs - AI Answer Engine (the 4 gates to a citation), AI Visibility Tracker, Noise-aware Visibility Score, Prompt Universe, Analytics Agent + MCP, AI Crawler Analytics, Dual-served Content and Site Audit Crawler - plus an "AI search and AEO" starter pack.
- Eight more sourced lessons: API Gateway, DNS, Object Storage (S3), Search Index (Elasticsearch), Read Replica, Shard, Embedding Model and Hybrid Retriever. 19 blocks now have a full lesson.
- 11 new modern blocks, each with its own icon: Edge Function, Service Mesh, Distributed Lock, Autoscaler, Idempotency Store, Lakehouse (Iceberg), OLAP DB (ClickHouse), Bloom Filter, Prompt Cache, Batch Inference and Agent Skills. The library now has 303 items.
- Eight new lessons, every fact checked against official docs: Load Balancer (routing methods, health checks, draining), Rate Limiter (token bucket vs windows, 429), Kafka (partitions, consumer groups, KRaft), Message Queue (visibility timeout, retries, dead letters), PostgreSQL (B-tree, MVCC, WAL, pooling), Cassandra (partition keys, quorum, LSM writes), LLM (tokens, prefill and decode, prompt caching, batching) and AI Agent (the loop, MCP, approvals, stop limits). Each comes with its own hands-on tool.
- New lessons: CDN (cache keys, TTLs, s-maxage, purge vs versioned files, with a play-a-minute TTL simulator) and Vector DB (embeddings, HNSW vs IVF, recall, hybrid search, with an exact vs graph-walk neighbour explorer). Ten hands-on tools are ready for the next lessons: load balancer, rate limiter, Kafka, message queue, B-tree index, quorum, CDN, vectors, LLM call planner and the agent loop.
- Lesson diagrams speak the kit's visual language: the same 12 category colours and legend names as the Colour legend block, an icon on every box, and the In real systems map is drawn with the real kit blocks (tap one to open it).
- Search everything with Cmd/Ctrl + K (or the Search button in the header once you scroll): blocks, designs, practice questions, starter packs and sections in one panel, grouped with thumbnails. Understands short forms (lb, db, k8s, mq, s3), forgives small typos (kafak), highlights matches, and takes filters: in:cache, level:hard, company:meta, type:practice, is:saved. Recent searches, recently viewed and popular picks before you type. Keyboard: arrows to move, Enter to open, Cmd/Ctrl + Enter copies to Excalidraw, Shift + Enter saves, Tab switches scope. Full screen on phones.
- Header: Sponsor is the main button; Get the kit sits beside it. The logo glides to the top of the page and resets search and filters.
- Practice cards are now the same cards as Blocks: same size, grid, title, details line, row heading and hover buttons (Copy, View in blocks, Save).
- Block preview top: a small section chip (tap it to see the whole section), a bigger title, and save, share and close in one quiet group.
- Redis lesson: Play a request is a clear button at the start of Inside; Play a busy minute leads Try it; the diagrams have the same zoom bar as the block picture (pinch or Ctrl + scroll too); arrow labels never get cut; number tiles no longer open new tabs (sources stay at the bottom); the licence note reads as Good to know.
- Faster scrolling: the small buttons on every card and the category bar no longer use a live blur (there were 481 blurred elements redrawn on every scroll step), and rows that are off screen are skipped until they come into view.
- Search in the header: once the page search scrolls away, a compact search appears in the header on Blocks, Practice and the sponsor pages (a search icon that opens a full-width bar on smaller screens; press / anywhere). On Blocks and Practice it filters right there; from the sponsor pages it takes you to the block results.
- Fix: opening a block now always shows that block's picture. Blocks without a full lesson were swapping the picture for their "In real systems" map right after opening, which looked like a different design. The picture only follows the reading inside a full lesson (Redis today), and there the label on the diagram is a "show the block" button.
- Smooth scrolling: the block rows, category bar and section bar scroll sideways only, so scrolling the page over a row no longer gets caught (each row could scroll 12 px up and down because of the hover lift). Rows snap gently instead of forcefully. In the block preview, scrolling over the picture now scrolls the reading column; pinch or Ctrl + scroll zooms, and once zoomed in, scrolling moves around the picture. On phones a finger on the picture scrolls the page.
- Block preview, calmer top: one Copy to Excalidraw button, Practise for designs, and a More menu holding Copy image, Copy SVG, the downloads and the library name (a bottom sheet on phones).
- Learn section bar: tapping a section now lands exactly on it, with the right tab lit, on desktop and phones. On phones the picture slides away in sections where it isn't needed, without shifting the page.
- One header everywhere: the same header (with the live star count and theme switch) on Blocks, Practice and the sponsor pages. Practice now opens with the same hero as Blocks: big serif headline, one line, the same search bar, and its filters as chips. The decorative toolbar at the top of the Blocks hero is gone, since it looked clickable.
- Learn inside the block preview (pilot: Redis). Open Redis and read from simple to deep: what it is with a friendly sticky-note analogy, how it works inside (6 steps you can tap or play, lit up on a diagram), numbers worth knowing (with sources), a hands-on cache playground (request keys, watch hits, misses and LRU or LFU evictions, play a busy minute), choices you'll make, what to use instead, when it breaks and how you'd notice, its job in real interview designs, lines to say in the interview with the follow-ups they ask next, and a gentle check-yourself. The picture on the left follows what you read; a section bar keeps your place.
- In real systems, for every block: what it usually comes after and talks to (a small map you can tap), and its job in each interview design that uses it, with a link to practise that design.
- Practice start card: the setup screen is now one card with a sentence - "Practise the Classic version with any interviewer, at my pace" - where each highlighted word is a choice. Defaults are ready, so it is one tap to start. No more lists of labels, counts and step chips.
- Practice step bar: when the steps don't fit, they fold into the current step name plus a row of step dots (tap any dot to jump), so the canvas never gets pushed off screen at laptop widths.
- Layout check across every page at 320 to 1440 px, light and dark: header fits at 768 px, the board bar fits small phones, menus open as a bottom sheet on phones, the scorecard reads well before you answer anything, and the design camera no longer shows half of the title while you build.
- One website: Blocks and Practice now share the same header (a Blocks | Practice switch on every page, plus Sponsor, Star and Get the kit) and the same footer (Blocks · Practice · 45-min playbook · Sponsor), including the sponsor pages.
- Blocks to Practice: a "Continue practising" row on the home page with your progress, a Practise button and progress badge on every design card, "Practise them step by step" on the Designs row, and every block preview lists the interview questions that use it (Redis shows URL Shortener, Rate Limiter, Chat System...). The design preview shows the level and your progress, and the closing band and Interview starter pack lead to practice.
- Practice to Blocks: search (press /), Surprise me, Copy and Save on every question card, and "Questions that use <block>" filtering. In the design step, every block you place or tap can be opened in the blocks, saved to your board or copied. A ⋯ menu holds Copy, Save to board, Open in the blocks, Share, Copy as image, Download .excalidraw and Suggest a change; the scorecard gains Save to board and Helpful? feedback. Practice questions show up in Recently viewed, and your board is shared across both.
- Practice, set up your interview: before you start, pick a scenario (Classic plus two real-world twists per question, like "Celebrity scale" or "Realtime feed" for News Feed), an interviewer (Amazon, Google, Meta, Microsoft, Uber, Stripe, Apple - each with what they care about and their typical follow-ups) and a mode (Learn, or Mock with the 45-minute timer running). Scenarios add their own requirements, estimates, deep dives and extra blocks to the design; scenario and interviewer items are tagged on the board. Change it any time from the chip next to the title.
- Practice freshness: every question gains a "2026 upgrades" step (today's defaults, like two-stage ML ranking, lakehouse analytics, passkeys) and one question-specific step (for example "Abuse & safety" for URL Shortener, "Ranking" for News Feed), so no two questions play the same. Content reviewed Oct 2026 and kept fresh by the monthly trends check.
- Practice design step: back to the side panel with the camera following the flow, plus zoom out, Fit and zoom in buttons on the canvas.
- Practice layout pass: one focal point per step. The board builds in the middle and the "Your turn" card sits right under the last answer, so your eyes and cursor stay in one place; on the design step the card floats over the canvas just under the blocks, and the camera keeps the blocks above it. Back and the main button sit together in the centre of the bottom bar. Empty board headings are hidden until something lands. The scorecard now counts first-try answers when you skip the self-rating.
- Practice: every step now plays like the design step. Requirements land as sticky notes (what it does / how well), estimates as you pick the right order of magnitude (with the calculator beside them), API calls fill a code card, data models become table cards, deep-dive answers and wrap-up notes collect on the board. One tap per answer, a thinking prompt when it's wrong ("That one comes from Customer Support Agent. Picture someone using Chat System: what do they actually do?", "Too big. A day has about 100,000 seconds..."), the right option glows after two misses, progress per step and "right first time" counts.
- Practice design step rebuilt: tap the block you think comes next and it lands on the canvas at once (no second click), with the reason right beside it. A wrong pick shakes, crosses out and gives a thinking prompt ("Follow the request: what does Users talk to next to GET /{code}?") instead of the answer; after two misses the right block glows. The canvas camera glides to fit the blocks placed so far, so they read large, and the new block pulses. Tap any block on the canvas to see why it is there. Progress bar per block (green first try, orange after a retry), "6 of 7 right first time" at the end, keys 1-4 to pick.
- Practice tools for every step: build your requirements as chips, a live back-of-envelope calculator (users, writes, reads, size, years → QPS, peaks, storage), an API builder, a data model builder (tables, fields, store type, partition key), and "Your move: which block comes next?" while the design builds, with instant feedback. Hints one at a time, "Compare with a strong answer" marks what you covered and what's worth adding, a "How did you do?" rating on every step, and a scorecard at the end that sends you back to your weakest step.
- Practice redesign: a full-screen workspace with the steps as tabs at the top, one centred column to read and answer in, and one action button always in the same place at the bottom right (Show answer, then Next). The design step fills the screen with the canvas and a one-line reason per block; deep dives come one question at a time. Less text everywhere. Enter or the right arrow moves on, the left arrow goes back.
- Practice mode (`/practice/`): all 21 full designs as guided interviews in 7 steps - requirements, estimates, API, data model, the high-level design built one block at a time (with why each block is there), deep dives as tap-to-reveal questions, and wrap-up with a self-check. Every step shows what the interviewer checks and a line to say out loud. 45-minute timer, progress saved in your browser, filters by track, level and company (from public candidate reports), and Copy to Excalidraw at the end. Linked from the top bar and from every design's preview.
- Block preview zoom: click the picture to zoom in where you clicked (click again to fit), scroll or pinch to zoom up to 800%, drag to move around, zoom buttons with the current %, full screen, and + / - / 0 keys. Zooming switches to the vector picture so text stays sharp.
- Site design pass: calmer hero (one quiet trust line, fewer chips), one "Made in the open" row with Star, Share and Follow menus, stories only when real ones exist, a single sponsor slot when there are none, a tidier block preview (Copy to Excalidraw, Copy image, Copy SVG, More menu, one-line "Helpful?"), a lighter "Keep exploring", and the badge snippet moved to the README. Links with #i=, #pack= and section hashes now work without a reload.
- Site: a "New" pill under the toolbar, live trust line (stars and downloads once they pass a threshold, last updated), "Paste into" strip, and a "Made in the open" section: stories from people using the kit (`docs/love.json`, real quotes only), share buttons, a "Made with System Design Kit" badge, release notifications (Watch, RSS) and who makes it.
- Site: one gentle "Share" nudge after your second copy; share on the download thank-you; structured data for search engines.
- Sponsor page: secure checkout and public stats called out, plus a live audience line.
- Site: "How is this block?" in every preview - one tap opens a short GitHub form with the block already filled in (or say it's useful with a heart). New issue forms: block feedback, request a block, something to polish.
- Site: help links go straight to the right place (Q&A for questions, Ideas for ideas); end-of-list links to request a block, show what you built and share an idea.
- Site: gentle motion (content rises in as you scroll, hover lifts, smoother pop-ups and FAQ), off when your system asks for reduced motion.
- Site: the board bar's close button now just hides the bar (your board stays saved); clearing lives on the board page with Undo.
- Sponsor page: "Backed by" is centred, and Questions sit beside a short intro with ways to reach us.
- Site: copy any block straight to Excalidraw (paste with Cmd/Ctrl V, also in Excalidraw+ and Obsidian), copy as image (Docs, Slides, Notion, Slack) or SVG (Figma), download PNG, SVG or .excalidraw.
- Site: 12 starter packs (Interview starter, Classic web backend, RAG starter, AI agents and MCP and more) that paste as one laid-out board.
- Site: save blocks to your own board, then copy or download them all at once; share a board or a block by link.
- Site: a new block preview with browse arrows, keyboard keys (arrows, C, S), swipe on phones, "More like this" and the packs it belongs to.
- Site: lists end with "Keep exploring" (next section, packs, every section, surprise me) instead of stopping; recently viewed row; back to top.
- Sponsors: a contextual sponsor spot in the block preview and at the end of each list (a sponsor can target sections with `cats`).
- Sponsors: a sponsor page (tiers for people and companies, founding offer, FAQ), a Sponsor button on the site and in the repo, a thank-you step after download, a "Backed by" row, README sponsors section and BACKERS.md. All driven by `generator/sponsor.json`.

## [1.5.0] - 2026-10-27
- Canvas fit: groups and flows now fit next to the rest of your design. Clients Group and AI Clients Group are a 2 x 2 grid. Long one-row flows (Transactional Outbox, Write-Through, Prompt Chaining, Evaluator-Optimizer, Orchestrator-Workers, Parallelization, Human-in-the-Loop, 3-Tier, First Request) wrap into compact shapes.
- Notes sit under each diagram instead of beside it, so items grow down, not sideways.
- Every block is 160 x 100 (120 with a two-line title) and snaps to the 20 px grid; one block height per diagram.
- Subtitles use 20 px, in line with the Excalidraw type scale. New "Canvas fit rules" in CONTRIBUTING.md.
- Item names are unchanged, so search and existing boards keep working.

## [1.4.0] - 2026-10-27
- Icons: every block now has its own icon (about 55 new ones), so no two blocks look alike. Databases show PG / My, caches show Redis vs Memcached, and AI, RAG, agent and LLMOps blocks each get a clear symbol.
- Section tiles widen to fit long titles.
- Item names are unchanged, so search and existing boards keep working.
- Site: light / dark toggle, GitHub star button, a Get the kit guide for excalidraw.com, Obsidian and Excalidraw+, a live demo, self-hosted fonts, and fixes for small screens.

## [1.3.0] - 2026-10-27
First public release.
- Namespace: every item now starts with `sd:` (`sd:<section>/ <Item> - <tags>`) so the kit never mixes with other libraries.
- Sections renumbered 00-21 with divider tiles `SD NN SECTION - ...`.
- Removed the plain arrow item (too simple to be useful).

## [1.2.0] - 2026-10-27
- AI area: `ai/` models (13), `agent/` agents and orchestration (17), `rag/` retrieval (11), `llmops/` safety and evals (11).
- `agentic/` patterns (12): prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer, autonomous agent, multi-agent supervisor, agentic RAG, memory, human-in-the-loop, MCP architecture, A2A.
- 5 new full designs: coding agent, deep research agent, customer support agent, realtime voice agent, enterprise AI gateway.

## [1.1.0] - 2026-10-27
- Devices: laptop, tablet, smart TV, smartwatch, voice speaker, car, kiosk, partner API/SDK, bot.
- AI clients: AI chat app, AI agent, MCP client, IDE copilot, voice AI, browser agent, automation/webhook, CLI.
- Starters: Clients Group, AI Clients Group, First Request (classic), First Request (AI).
- Laptop device frame. `client` and `clients` now find every client item.

## [1.0.0] - 2026-10-27
- 232 items: interview notes, building blocks, zones, arrows, UI parts, device frames, 13 screens, 12 patterns, 16 full designs.
