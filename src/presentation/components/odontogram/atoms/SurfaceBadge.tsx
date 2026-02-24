import { Badge } from "@/components/ui/badge"
import type { ToothSurface } from "@/src/domain/odontogram/types"

interface SurfaceBadgeProps {
  surface: ToothSurface
  variant?: "default" | "secondary" | "outline"
  onClick?: () => void
}

const SURFACE_LABELS: Record<ToothSurface, string> = {
  mesial: "M",
  distal: "D",
  facial: "V/F",
  lingual: "L/P",
  oclusal: "O/I",
}

export function SurfaceBadge({ surface, variant = "secondary", onClick }: SurfaceBadgeProps) {
  return (
    <Badge 
      variant={variant}
      onClick={onClick}
      className={onClick ? "cursor-pointer hover:opacity-80" : undefined}
    >
      {SURFACE_LABELS[surface]}
    </Badge>
  )
}
