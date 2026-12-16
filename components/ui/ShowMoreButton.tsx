import { ChevronDown, ChevronUp } from "lucide-react"

interface ShowMoreButtonProps {
  expanded: boolean
  onToggle: () => void
  controls: string
  moreLabel: string
  lessLabel?: string
}

export const ShowMoreButton = ({
  expanded,
  onToggle,
  controls,
  moreLabel,
  lessLabel = "Show less",
}: ShowMoreButtonProps) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-controls={controls}
      className="inline-flex items-center gap-1 min-h-11 px-4 rounded-md border border-nord4 text-sm font-medium
        text-accent hover:bg-nord6 transition-colors
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {expanded ? lessLabel : moreLabel}
      {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
  )
}
