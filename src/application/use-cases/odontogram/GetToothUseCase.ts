import type { IOdontogramRepository } from "@/src/domain/odontogram/repositories/IOdontogramRepository"
import type { Tooth } from "@/src/domain/odontogram/types"

export class GetToothUseCase {
  constructor(private repository: IOdontogramRepository) {}

  async execute(toothNumber: number): Promise<Tooth | null> {
    return this.repository.getToothById(toothNumber)
  }
}
