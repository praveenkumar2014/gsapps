export const EXAMPLE_PROMPTS = [
  'Every pricing tier and monthly price on vercel.com, linear.app and notion.so',
  'The YC W25 batch: company, one-liner, founders and website',
  'All open engineering roles at Stripe with location and team',
  'Top 5 Hacker News stories right now with their top comment',
]

export function ExamplePrompts({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="mt-6 grid w-full max-w-[720px] grid-cols-1 gap-1.5 sm:grid-cols-2">
      {EXAMPLE_PROMPTS.map((p) => (
        <button
          key={p}
          onClick={() => onPick(p)}
          className="truncate rounded-lg border border-edge-soft bg-surface/50 px-3 py-2 text-left text-xs text-muted transition-colors hover:border-brand/40 hover:bg-surface hover:text-fg"
        >
          {p}
        </button>
      ))}
    </div>
  )
}
