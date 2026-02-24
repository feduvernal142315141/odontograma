import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, AlertCircle, Star } from "lucide-react"
import type { TreatmentSuggestion } from "@/src/domain/odontogram/services"
import { PROCEDURE_CATEGORY_COLORS } from "@/src/domain/odontogram/constants"
import { SurfaceBadge } from "../atoms"

interface TreatmentSuggestionsListProps {
  suggestions: TreatmentSuggestion[]
  onAddPlan: (procedureId: string, surfaces: any[]) => void
}

export function TreatmentSuggestionsList({ suggestions, onAddPlan }: TreatmentSuggestionsListProps) {
  if (suggestions.length === 0) {
    return null
  }

  const getPriorityIcon = (priority: string) => {
    if (priority === "high") return <AlertCircle className="h-4 w-4 text-red-500" />
    if (priority === "medium") return <Star className="h-4 w-4 text-yellow-500" />
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500" />
          Sugerencias Inteligentes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {suggestions.map((suggestion, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  {getPriorityIcon(suggestion.priority)}
                  <span className="font-medium">{suggestion.procedure.name}</span>
                  <Badge
                    style={{
                      backgroundColor: PROCEDURE_CATEGORY_COLORS[suggestion.procedure.category],
                      color: "#fff",
                    }}
                  >
                    {suggestion.procedure.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                {suggestion.surfaces.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {suggestion.surfaces.map((s) => (
                      <SurfaceBadge key={s} surface={s} variant="outline" />
                    ))}
                  </div>
                )}
              </div>
              <Button
                size="sm"
                onClick={() => onAddPlan(suggestion.procedure.id, suggestion.surfaces)}
              >
                <Plus className="h-4 w-4 mr-1" />
                Agregar
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
