import type { IOdontogramRepository } from "@/src/domain/odontogram/repositories/IOdontogramRepository"
import type { ToothGlobalStatus } from "@/src/domain/odontogram/types"

export class UpdateToothStatusUseCase {
  constructor(private repository: IOdontogramRepository) {}

  async execute(toothNumber: number, status: ToothGlobalStatus): Promise<void> {
    const tooth = await this.repository.getToothById(toothNumber)
    if (!tooth) throw new Error(`Tooth ${toothNumber} not found`)

    const updatedTooth = {
      ...tooth,
      globalStatus: status,
      history: [
        ...tooth.history,
        {
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
          action: "Estado Global Actualizado",
          description: `Estado cambiado a: ${status}`,
        },
      ],
    }

    await this.repository.updateTooth(updatedTooth)
  }
}
