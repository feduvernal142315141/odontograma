import type { IOdontogramRepository } from "@/src/domain/odontogram/repositories/IOdontogramRepository"
import type { Tooth, ClinicalEvent, TreatmentPlan, ProcedurePlan } from "@/src/domain/odontogram/types"
import { useOdontogramStore } from "@/lib/odontogram-store"

export class OdontogramRepositoryZustand implements IOdontogramRepository {
  async getAllTeeth(): Promise<Tooth[]> {
    return useOdontogramStore.getState().teeth
  }

  async getToothById(toothNumber: number): Promise<Tooth | null> {
    return useOdontogramStore.getState().getTooth(toothNumber) || null
  }

  async updateTooth(tooth: Tooth): Promise<void> {
    const state = useOdontogramStore.getState()
    state.teeth = state.teeth.map(t => t.number === tooth.number ? tooth : t)
  }

  async getAllClinicalEvents(): Promise<ClinicalEvent[]> {
    return useOdontogramStore.getState().clinicalEvents
  }

  async getClinicalEventsByTooth(toothNumber: number): Promise<ClinicalEvent[]> {
    return useOdontogramStore.getState().getToothEvents(toothNumber)
  }

  async createClinicalEvent(event: Omit<ClinicalEvent, "id" | "createdAt" | "updatedAt">): Promise<ClinicalEvent> {
    const newEvent: ClinicalEvent = {
      ...event,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    useOdontogramStore.getState().addClinicalEvent(event)
    return newEvent
  }

  async updateClinicalEvent(id: string, updates: Partial<ClinicalEvent>): Promise<void> {
    useOdontogramStore.getState().updateClinicalEvent(id, updates)
  }

  async deleteClinicalEvent(id: string): Promise<void> {
    useOdontogramStore.getState().deleteClinicalEvent(id)
  }

  async getAllTreatmentPlans(): Promise<TreatmentPlan[]> {
    return useOdontogramStore.getState().treatmentPlans
  }

  async createTreatmentPlan(plan: Omit<TreatmentPlan, "id" | "createdDate">): Promise<TreatmentPlan> {
    useOdontogramStore.getState().createTreatmentPlan(plan)
    return { ...plan, id: crypto.randomUUID(), createdDate: new Date().toISOString(), treatments: [] }
  }

  async updateTreatmentPlan(id: string, updates: Partial<TreatmentPlan>): Promise<void> {
    const state = useOdontogramStore.getState()
    state.treatmentPlans = state.treatmentPlans.map(p => p.id === id ? { ...p, ...updates } : p)
  }

  async getAllProcedurePlans(): Promise<ProcedurePlan[]> {
    return []
  }

  async createProcedurePlan(plan: Omit<ProcedurePlan, "id" | "createdAt" | "updatedAt">): Promise<ProcedurePlan> {
    return { ...plan, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  }

  async updateProcedurePlan(id: string, updates: Partial<ProcedurePlan>): Promise<void> {
  }

  async deleteProcedurePlan(id: string): Promise<void> {
  }

  async clearAll(): Promise<void> {
    useOdontogramStore.getState().clearAll()
  }
}

export const odontogramRepository = new OdontogramRepositoryZustand()
