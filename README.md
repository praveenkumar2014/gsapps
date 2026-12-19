Build a production-ready, dark-mode AI Web Data Agent web application inspired by Firecrawl's Agent interface ("Ask for any data on the web").

### 1. Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React icons, Framer Motion.
- **State & Data:** React state/Zustand for run history, active schema, target sites, and streaming results.
- **Backend / API Layer (Mocked or Live-Ready):** Create a clean API service layer (`/api/agent/run`) that supports streaming agent status updates and returns structured JSON/tabular data.

### 2. Visual Design System
- **Theme:** Ultra-minimalist, high-contrast dark mode.
- **Palette:**
  - App background: `#09090B` (near-black)
  - Surface / Input cards: `#121214` with `1px solid #27272A` borders
  - Primary Accent: `#FA5D19` (vibrant burnt orange) for highlights, active nav states, badges, and primary CTAs
  - Text: `#FAFAFA` primary, `#A1A1AA` muted secondary
- **Typography:** Clean sans-serif (Inter / Geist) with tight tracking on headings and monospace for JSON schemas and code snippets.

### 3. Locked Shell Layout
- **Left Icon Sidebar (Fixed ~56px width):**
  - Top: Brand flame/spark logo in `#FA5D19`.
  - Vertical icon-only navigation with tooltips and subtle horizontal dividers separating groups:
    1. Overview (Home, Playground, Data Library)
    2. Core Tools (Search, Scrape, Crawl, Map, Extract, **Agent** — set Agent as active with an orange-tinted rounded highlight)
    3. Management (Logs, Usage/Analytics, API Keys, Settings)
  - Bottom: Circular user avatar badge (e.g., `PK`).
- **Top Header Bar:**
  - Left: Workspace switcher dropdown (`Personal Team` with a small orange square icon).
  - Right: Notification bell with orange unread counter badge, System/Theme icon, `Help`, `Docs` link, and a solid `#FA5D19` `Upgrade` button.
- **Sub-Header Utility Bar (Centered above canvas):**
  - Free daily runs pill with circular progress ring (`2/5 free daily runs`).
  - `History` button (opens a slide-over drawer of past agent runs).
  - `Use in your agent` pill button (opens a modal with copyable MCP, CLI, and API integration snippets).

### 4. Main Hero Canvas (Centered Vertically & Horizontally)
- **Headline:** `Ask for any data on the web` — render `any data` in `#FA5D19`.
- **Interactive Prompt Box (Max-width ~720px, rounded-2xl, dark surface):**
  - Auto-expanding textarea with placeholder: `What are you looking for?`
  - **Bottom Control Bar inside the input box:**
    - **Engine Selector:** `Spark 2` dropdown with a small red/orange `New` badge.
    - **`+ Sites` Button:** Opens a popover to add/remove specific target domains or URLs.
    - **`{} Schema` Button:** Opens a modal/drawer to define a structured JSON output schema (with a visual field builder + raw JSON toggle).
    - **Effort / Depth Selector:** `Medium` (with gauge icon) toggling between `Fast`, `Medium`, and `Deep`.
    - **Data Provider Pill:** Orange-tinted dropdown (`Alexandria`) to toggle external data providers/connectors.
    - **Submit Button (Right):** Circular upward arrow (`↑`) that activates in `#FA5D19` when text is entered.
- **Clickable Example Prompts (Directly below input box):**
  - Render 4 clean, muted single-line prompt suggestions that populate the input box on click:
    1. `Every pricing tier and monthly price on vercel.com, linear.app and notion.so`
    2. `The YC W25 batch: company, one-liner, founders and website`
    3. `All open engineering roles at Stripe with location and team`
    4. `Top 5 Hacker News stories right now with their top comment`
- **Floating Support Button:** Fixed bottom-right circular `#FA5D19` chat bubble icon.

### 5. Agent Execution & Results View
When the user submits a prompt:
1. Smoothly transition the hero input to the top (or show a live execution panel below).
2. Display a real-time step-by-step agent trace (e.g., *Planning query → Searching sources → Scraping 4 pages → Extracting structured schema*).
3. Render the extracted output in a tabbed results card with **Table View**, **JSON View**, and **Markdown View**, plus **Copy** and **Export CSV/JSON** buttons.
4. Decrement the daily run counter and save the run to the `History` drawer.
