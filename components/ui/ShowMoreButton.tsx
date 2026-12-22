import { ChevronDown, ChevronUp } from "lucide-react"

interface ShowMoreButtonProps {
  shown: number
  total: number
  /** Plural name of the listed items, e.g. "talks" */
  noun: string
  controls: string
  onShowMore: () => void
  onShowLess: () => void
}

export const ShowMoreButton = ({
  shown,
  total,
  noun,
  controls,
  onShowMore,
  onShowLess,
}: ShowMoreButtonProps) => {
  const allShown = shown >= total
  const Icon = allShown ? ChevronUp : ChevronDown

  return (
    <div className="flex flex-col items-center gap-2 mt-8">
      <button
        type="button"
        onClick={allShown ? onShowLess : onShowMore}
        aria-controls={controls}
        className="inline-flex items-center gap-1 min-h-11 px-4 rounded-md border border-nord4 text-sm font-medium
          text-accent hover:bg-nord6 transition-colors
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {allShown ? "Show less" : "Show more"}
        <span className="sr-only"> {noun}</span>
        <Icon className="w-4 h-4" aria-hidden="true" />
      </button>
      <p role="status" className="text-xs tabular-nums text-nord3">
        Showing {shown} of {total}
        <span className="sr-only"> {noun}</span>
      </p>
    </div>
  )
}
