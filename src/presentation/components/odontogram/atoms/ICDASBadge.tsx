import { Badge } from "@/components/ui/badge"
import type { ICDASScore } from "@/src/domain/odontogram/types"
import { ICDASService } from "@/src/domain/odontogram/services"
import { ICDAS_LABELS } from "@/src/domain/odontogram/constants"

interface ICDASBadgeProps {
  score: ICDASScore
  showLabel?: boolean
}

export function ICDASBadge({ score, showLabel = true }: ICDASBadgeProps) {
  const color = ICDASService.getColor(score)
  const label = showLabel ? ICDAS_LABELS[score] : score.toString()

  return (
    <Badge 
      style={{ 
        backgroundColor: color, 
        color: score >= 3 ? "#fff" : "#000",
        borderColor: color 
      }}
    >
      {label}
    </Badge>
  )
}
