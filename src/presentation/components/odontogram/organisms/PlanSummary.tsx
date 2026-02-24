import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign } from "lucide-react"
import type { PlanTotals } from "@/src/domain/odontogram/services"
import { PlanCalculationService } from "@/src/domain/odontogram/services"
import { PROCEDURE_CATEGORY_COLORS } from "@/src/domain/odontogram/constants"

interface PlanSummaryProps {
  totals: PlanTotals
  currency: "USD" | "NIO"
  exchangeRate: number
}

export function PlanSummary({ totals, currency, exchangeRate }: PlanSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Resumen del Plan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Duración Total</span>
            </div>
            <p className="text-2xl font-bold">
              {PlanCalculationService.formatDuration(totals.totalDuration)}
            </p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Costo Total</span>
            </div>
            <p className="text-2xl font-bold">
              {PlanCalculationService.formatCurrency(totals.totalCost, currency, exchangeRate)}
            </p>
          </div>
        </div>

        {Object.keys(totals.byCategory).length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Por Categoría</p>
            <div className="space-y-2">
              {Object.entries(totals.byCategory).map(([category, cost]) => {
                const categoryKey = category as keyof typeof PROCEDURE_CATEGORY_COLORS
                return (
                  <div key={category} className="flex items-center justify-between">
                    <Badge
                      style={{
                        backgroundColor: PROCEDURE_CATEGORY_COLORS[categoryKey],
                        color: "#fff",
                      }}
                    >
                      {category}
                    </Badge>
                    <span className="font-medium">
                      {PlanCalculationService.formatCurrency(cost, currency, exchangeRate)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
