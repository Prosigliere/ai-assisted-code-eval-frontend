import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type ScoreTone = "green" | "amber" | "red" | "gray"

const toneVariantMap: Record<ScoreTone, "score-green" | "score-amber" | "score-red" | "score-gray"> = {
  green: "score-green",
  amber: "score-amber",
  red: "score-red",
  gray: "score-gray",
}

function getTone(value: number, scale: 10 | 100): ScoreTone {
  const normalized = scale === 100 ? value : value * 10
  if (normalized >= 70) return "green"
  if (normalized >= 40) return "amber"
  if (normalized > 0) return "red"
  return "gray"
}

function ScorePill({
  value,
  scale = 10,
  className,
}: {
  value: number
  scale?: 10 | 100
  className?: string
}) {
  const tone = getTone(value, scale)
  return (
    <Badge variant={toneVariantMap[tone]} className={cn("tabular-nums", className)}>
      {value}/{scale}
    </Badge>
  )
}

export { ScorePill, getTone }
export type { ScoreTone }
