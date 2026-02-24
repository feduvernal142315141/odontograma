import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import type { ProcedureCategory } from "@/src/domain/odontogram/types"
import { PROCEDURE_CATEGORIES } from "@/src/domain/odontogram/constants"

interface ProcedureCatalogSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: ProcedureCategory | "all"
  onCategoryChange: (category: ProcedureCategory | "all") => void
}

export function ProcedureCatalogSearch({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: ProcedureCatalogSearchProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Buscar procedimiento</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, código o alias..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Categoría</Label>
        <Select
          value={selectedCategory}
          onValueChange={(value) => onCategoryChange(value as ProcedureCategory | "all")}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorías</SelectItem>
            {Object.entries(PROCEDURE_CATEGORIES).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
