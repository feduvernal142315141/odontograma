import { Badge } from "@/components/ui/badge"
import type { NonCariousLesion } from "@/src/domain/odontogram/types"
import { LesionService } from "@/src/domain/odontogram/services"
import { NON_CARIOUS_LESION_LABELS } from "@/src/domain/odontogram/constants"

interface LesionIconProps {
  lesion: NonCariousLesion
  showLabel?: boolean
}

export function LesionIcon({ lesion, showLabel = false }: LesionIconProps) {
  const icon = LesionService.getIcon(lesion)
  const color = LesionService.getColor(lesion)
  const label = NON_CARIOUS_LESION_LABELS[lesion]

  return (
    <Badge 
      style={{ backgroundColor: color, color: "#fff" }}
      title={label}
    >
      {icon} {showLabel && label}
    </Badge>
  )
}
