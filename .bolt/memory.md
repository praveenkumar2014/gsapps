# Project memory

## Product intent & audience

- AI Web Data Agent app: users type natural-language prompts to extract/scrape structured data from the web ("Ask for any data on the web"), Firecrawl-style.
- Audience: developers/technical users evaluating an AI agent product (Personal Team workspace framing, free-tier run limits, upgrade path).
- Core flows: prompt submission → live agent run trace → results views; run history; integration snippets for reuse in external agents.

## Brand personality & voice

- Modern developer-tool aesthetic: confident, technical, concise copy.
- Alexandria is the branded data-provider; "Spark 2" is the engine name (shown with a "New" badge).

## Visual design & UX direction

- Dark-mode app shell, Tailwind-based; orange is the primary accent (active nav, submit arrow, upgrade CTA, support bubble, run-counter ring).
- Layout: slim left sidebar (flame logo, icon nav with tooltips, Agent item active, avatar), top bar (workspace switcher, notification bell with orange count, Help/Docs links, Upgrade button).
- Hero: large headline "Ask for **any data** on the web" above a rich prompt box.
- Prompt box controls: engine selector (Spark 2), Sites popover (add/remove target domains), Schema builder (visual fields + raw JSON toggle), Fast/Medium/Deep effort selector, Alexandria provider pill, circular submit arrow (turns orange when input non-empty).
- Results: tabbed card (Table / JSON / Markdown) with Copy and CSV/JSON export buttons.
- Run view: animated step trace Planning → Searching → Scraping → Extracting with per-step timings, then results.
- Utility bar: "2/5 free daily runs" pill with circular progress ring (decrements per run), History button opening a slide-over of past runs, "Use in your agent" modal with copyable MCP/CLI/API snippets.
- Four clickable example prompts (fill input only, don't auto-run); floating orange support bubble bottom-right.
- Component stack: shadcn/Radix primitives (popovers, dropdowns, tooltips, dialogs, slide-overs).
- Smooth transition from prompt state into run/results state.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; production build verified passing.
- `/api/agent/run` implemented as a mocked async streaming service behind a clean interface so a real backend can replace it without UI changes; run records typed in `agent-types` module (separate from `agent-api`).
- README.md is the authoritative spec; Agents.md contained only a git URL.
- Example prompts intentionally only populate the input field.

## Open questions & assumptions

- Real backend streaming endpoint not yet wired; mock contract assumed sufficient (SSE/async iterable style TBD).
- Auth/user identity for history persistence not implemented; history is client-side only for now.
- Free-tier run count (5/day) is hardcoded; enforcement server-side TBD.
- Whether export formats beyond CSV/JSON are needed is unconfirmed.