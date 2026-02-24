import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { ToothSurface } from "@/src/domain/odontogram/types"
import { SurfaceBadge } from "../atoms"

interface SurfaceSelectorProps {
  surfaces: ToothSurface[]
  selectedSurfaces: ToothSurface[]
  onChange: (surfaces: ToothSurface[]) => void
  label?: string
}

const ALL_SURFACES: ToothSurface[] = ["mesial", "distal", "facial", "lingual", "oclusal"]

export function SurfaceSelector({ surfaces, selectedSurfaces, onChange, label }: SurfaceSelectorProps) {
  const toggleSurface = (surface: ToothSurface) => {
    if (selectedSurfaces.includes(surface)) {
      onChange(selectedSurfaces.filter((s) => s !== surface))
    } else {
      onChange([...selectedSurfaces, surface])
    }
  }

  const availableSurfaces = surfaces.length > 0 ? surfaces : ALL_SURFACES

  return (
    <div className="space-y-3">
      {label && <Label>{label}</Label>}
      <div className="flex flex-wrap gap-2">
        {availableSurfaces.map((surface) => {
          const isSelected = selectedSurfaces.includes(surface)
          return (
            <div key={surface} className="flex items-center gap-2">
              <Checkbox
                id={`surface-${surface}`}
                checked={isSelected}
                onCheckedChange={() => toggleSurface(surface)}
              />
              <Label
                htmlFor={`surface-${surface}`}
                className="cursor-pointer"
              >
                <SurfaceBadge surface={surface} variant={isSelected ? "default" : "outline"} />
              </Label>
            </div>
          )
        })}
      </div>
    </div>
  )
}
