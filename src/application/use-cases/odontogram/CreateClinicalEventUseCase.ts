import type { IOdontogramRepository } from "@/src/domain/odontogram/repositories/IOdontogramRepository"
import type { ClinicalEvent } from "@/src/domain/odontogram/types"

export class CreateClinicalEventUseCase {
  constructor(private repository: IOdontogramRepository) {}

  async execute(event: Omit<ClinicalEvent, "id" | "createdAt" | "updatedAt">): Promise<ClinicalEvent> {
    return this.repository.createClinicalEvent(event)
  }
}
