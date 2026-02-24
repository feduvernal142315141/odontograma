import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import type { ICDASScore } from "@/src/domain/odontogram/types"
import { ICDAS_LABELS, ICDAS_DESCRIPTIONS } from "@/src/domain/odontogram/constants"
import { ICDASBadge } from "../atoms"

interface ICDASSliderProps {
  value: ICDASScore
  onChange: (value: ICDASScore) => void
  label?: string
  showDescription?: boolean
}

export function ICDASSlider({ value, onChange, label, showDescription = true }: ICDASSliderProps) {
  return (
    <div className="space-y-4">
      {label && (
        <div className="flex items-center justify-between">
          <Label>{label}</Label>
          <ICDASBadge score={value} />
        </div>
      )}
      <Slider
        min={0}
        max={6}
        step={1}
        value={[value]}
        onValueChange={([v]) => onChange(v as ICDASScore)}
      />
      {showDescription && (
        <div className="space-y-1">
          <p className="text-sm font-medium">{ICDAS_LABELS[value]}</p>
          <p className="text-xs text-muted-foreground">{ICDAS_DESCRIPTIONS[value]}</p>
        </div>
      )}
    </div>
  )
}
