import { create } from "zustand"
import { persist } from "zustand/middleware"
import type {
  Tooth,
  ClinicalEvent,
  TreatmentPlan,
  ToothGlobalStatus,
  SurfaceTreatment,
  SurfaceCondition,
  ClinicalEventType,
  ToothSurface,
} from "@/components/odontogram/types"
import { OdontogramColorService } from "@/src/domain/odontogram/services/OdontogramColorService"

interface OdontogramState {
  teeth: Tooth[]
  clinicalEvents: ClinicalEvent[]
  treatmentPlans: TreatmentPlan[]

  updateToothGlobalStatus: (toothNumber: number, status: ToothGlobalStatus) => void
  addSurfaceTreatment: (toothNumber: number, treatment: Omit<SurfaceTreatment, "id" | "date">) => void
  addSurfaceCondition: (toothNumber: number, condition: Omit<SurfaceCondition, "id" | "diagnosedDate">) => void
  deleteSurfaceCondition: (toothNumber: number, conditionId: string) => void
  completeTreatment: (toothNumber: number, treatmentId: string) => void
  deleteTreatment: (toothNumber: number, treatmentId: string) => void

  addClinicalEvent: (event: Omit<ClinicalEvent, "id" | "createdAt" | "updatedAt">) => void
  updateClinicalEvent: (eventId: string, updates: Partial<ClinicalEvent>) => void
  deleteClinicalEvent: (eventId: string) => void

  createTreatmentPlan: (plan: Omit<TreatmentPlan, "id" | "createdDate" | "treatments">) => void
  completeTreatmentPlan: (planId: string) => void
  cancelTreatmentPlan: (planId: string) => void

  clearAll: () => void

  getTooth: (toothNumber: number) => Tooth | undefined
  getToothEvents: (toothNumber: number) => ClinicalEvent[]
  getSurfaceColor: (toothNumber: number, surface: ToothSurface) => string
}

const initializeTeeth = (): Tooth[] => {
  const allTeeth: Tooth[] = []
  const quadrants = [
    [11, 12, 13, 14, 15, 16, 17, 18],
    [21, 22, 23, 24, 25, 26, 27, 28],
    [31, 32, 33, 34, 35, 36, 37, 38],
    [41, 42, 43, 44, 45, 46, 47, 48],
  ]

  quadrants.forEach((quadrant) => {
    quadrant.forEach((num) => {
      allTeeth.push({
        number: num,
        globalStatus: "healthy",
        treatments: [],
        surfaceTreatments: [],
        surfaceConditions: [],
        history: [],
      })
    })
  })

  return allTeeth
}

export const useOdontogramStore = create<OdontogramState>()(
  persist(
    (set, get) => ({
      teeth: initializeTeeth(),
      clinicalEvents: [],
      treatmentPlans: [],

      updateToothGlobalStatus: (toothNumber, status) => {
        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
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
              : tooth,
          ),
        }))

        const eventType: ClinicalEventType =
          status === "absent" ? "ausente" : status === "implant" ? "implante" : "diagnosis"

        get().addClinicalEvent({
          visitId: "current-visit",
          toothNumber: toothNumber,
          surfaces: [],
          level: "tooth",
          type: eventType,
          status: "observation",
          authorId: "current-user",
          notes: `Estado global: ${status}`,
        })
      },

      addSurfaceTreatment: (toothNumber, treatment) => {
        const newTreatment: SurfaceTreatment = {
          ...treatment,
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
        }

        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
                  ...tooth,
                  surfaceTreatments: [...tooth.surfaceTreatments, newTreatment],
                  history: [
                    ...tooth.history,
                    {
                      id: crypto.randomUUID(),
                      date: new Date().toISOString(),
                      action: "Tratamiento Agregado",
                      description: `${treatment.type} en ${treatment.surface}: ${treatment.description}`,
                    },
                  ],
                }
              : tooth,
          ),
        }))

        get().addClinicalEvent({
          visitId: "current-visit",
          toothNumber: toothNumber,
          surfaces: [treatment.surface],
          level: "surface",
          type: "plan",
          status: "plan",
          authorId: "current-user",
          notes: `${treatment.type}: ${treatment.description}`,
          priority: "media",
          cost: Number.parseFloat(treatment.price.toString().replace(/[^0-9.]/g, "")) || 0,
        })
      },

      addSurfaceCondition: (toothNumber, condition) => {
        const newCondition: SurfaceCondition = {
          ...condition,
          id: crypto.randomUUID(),
          diagnosedDate: new Date().toISOString(),
        }

        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
                  ...tooth,
                  surfaceConditions: [...tooth.surfaceConditions, newCondition],
                  history: [
                    ...tooth.history,
                    {
                      id: crypto.randomUUID(),
                      date: new Date().toISOString(),
                      action: "Diagnóstico Registrado",
                      description: `${condition.condition} (${condition.severity}) en ${condition.surface}`,
                    },
                  ],
                }
              : tooth,
          ),
        }))

        const icdas = condition.severity === "severe" ? 5 : condition.severity === "moderate" ? 3 : 1

        get().addClinicalEvent({
          visitId: "current-visit",
          toothNumber: toothNumber,
          surfaces: [condition.surface],
          level: "surface",
          type: "diagnosis",
          status: "open",
          authorId: "current-user",
          severity: icdas,
          icdasScore: icdas,
          notes: `${condition.condition}${condition.notes ? `: ${condition.notes}` : ""}`,
        })
      },

      deleteSurfaceCondition: (toothNumber, conditionId) => {
        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
                  ...tooth,
                  surfaceConditions: tooth.surfaceConditions.filter((c) => c.id !== conditionId),
                  history: [
                    ...tooth.history,
                    {
                      id: crypto.randomUUID(),
                      date: new Date().toISOString(),
                      action: "Diagnóstico Eliminado",
                      description: "Diagnóstico eliminado",
                    },
                  ],
                }
              : tooth,
          ),
        }))
      },

      completeTreatment: (toothNumber, treatmentId) => {
        const completedDate = new Date().toISOString()

        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
                  ...tooth,
                  surfaceTreatments: tooth.surfaceTreatments.map((t) =>
                    t.id === treatmentId ? { ...t, status: "completed", completedDate } : t,
                  ),
                  history: [
                    ...tooth.history,
                    {
                      id: crypto.randomUUID(),
                      date: completedDate,
                      action: "Tratamiento Completado",
                      description: "Tratamiento completado",
                    },
                  ],
                }
              : tooth,
          ),
        }))
      },

      deleteTreatment: (toothNumber, treatmentId) => {
        set((state) => ({
          teeth: state.teeth.map((tooth) =>
            tooth.number === toothNumber
              ? {
                  ...tooth,
                  surfaceTreatments: tooth.surfaceTreatments.filter((t) => t.id !== treatmentId),
                  history: [
                    ...tooth.history,
                    {
                      id: crypto.randomUUID(),
                      date: new Date().toISOString(),
                      action: "Tratamiento Eliminado",
                      description: "Tratamiento eliminado",
                    },
                  ],
                }
              : tooth,
          ),
        }))
      },

      addClinicalEvent: (event) => {
        const newEvent: ClinicalEvent = {
          ...event,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }

        set((state) => ({
          clinicalEvents: [...state.clinicalEvents, newEvent],
        }))
      },

      updateClinicalEvent: (eventId, updates) => {
        set((state) => ({
          clinicalEvents: state.clinicalEvents.map((event) =>
            event.id === eventId
              ? {
                  ...event,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : event,
          ),
        }))
      },

      deleteClinicalEvent: (eventId) => {
        set((state) => ({
          clinicalEvents: state.clinicalEvents.filter((event) => event.id !== eventId),
        }))
      },

      createTreatmentPlan: (plan) => {
        const newPlan: TreatmentPlan = {
          ...plan,
          id: crypto.randomUUID(),
          createdDate: new Date().toISOString(),
          treatments: [],
        }

        set((state) => ({
          treatmentPlans: [...state.treatmentPlans, newPlan],
        }))
      },

      completeTreatmentPlan: (planId) => {
        set((state) => ({
          treatmentPlans: state.treatmentPlans.map((plan) =>
            plan.id === planId ? { ...plan, status: "completed" } : plan,
          ),
        }))
      },

      cancelTreatmentPlan: (planId) => {
        set((state) => ({
          treatmentPlans: state.treatmentPlans.map((plan) =>
            plan.id === planId ? { ...plan, status: "cancelled" } : plan,
          ),
        }))
      },

      clearAll: () => {
        set({
          teeth: initializeTeeth(),
          clinicalEvents: [],
          treatmentPlans: [],
        })
      },

      getTooth: (toothNumber) => {
        return get().teeth.find((t) => t.number === toothNumber)
      },

      getToothEvents: (toothNumber) => {
        return get().clinicalEvents.filter((e) => e.toothNumber === toothNumber)
      },

      getSurfaceColor: (toothNumber, surface) => {
        const allEvents = get().clinicalEvents
        return OdontogramColorService.getSurfaceColor(toothNumber, surface, allEvents)
      },
    }),
    {
      name: "odontogram-storage",
    },
  ),
)
