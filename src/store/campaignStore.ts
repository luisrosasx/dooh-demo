import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Screen {
  id: string;
  name: string;
  photo: string;
  location: {
    city: string;
    address: string;
  };
  pricing: {
    basePerDay: number;
  };
}

interface Schedule {
  startDate: string;
  endDate: string;
  dayparts: string[];
  frequency: number;
}

interface Pricing {
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
}

interface CampaignState {
  // Datos de campaña
  name: string;
  objective: 'branding' | 'promo' | 'event' | null;
  selectedScreens: Screen[];
  schedule: Schedule | null;
  
  // Precios calculados
  pricing: Pricing;
  
  // Acciones
  setName: (name: string) => void;
  setObjective: (objective: 'branding' | 'promo' | 'event') => void;
  addScreen: (screen: Screen) => void;
  removeScreen: (screenId: string) => void;
  setSchedule: (schedule: Schedule) => void;
  calculatePricing: () => void;
  reset: () => void;
}

const initialPricing: Pricing = {
  subtotal: 0,
  platformFee: 0,
  tax: 0,
  total: 0,
};

export const useCampaignStore = create<CampaignState>()(
  persist(
    (set, get) => ({
      name: '',
      objective: null,
      selectedScreens: [],
      schedule: null,
      pricing: initialPricing,

      setName: (name) => set({ name }),
      
      setObjective: (objective) => set({ objective }),

      addScreen: (screen) => {
        const { selectedScreens } = get();
        if (!selectedScreens.find((s) => s.id === screen.id)) {
          set({ selectedScreens: [...selectedScreens, screen] });
          get().calculatePricing();
        }
      },

      removeScreen: (screenId) => {
        const { selectedScreens } = get();
        set({
          selectedScreens: selectedScreens.filter((s) => s.id !== screenId),
        });
        get().calculatePricing();
      },

      setSchedule: (schedule) => {
        set({ schedule });
        get().calculatePricing();
      },

      calculatePricing: () => {
        const { selectedScreens, schedule } = get();
        
        if (selectedScreens.length === 0) {
          set({ pricing: initialPricing });
          return;
        }

        // Calcular días de campaña (7 días por defecto si no hay schedule)
        const days = schedule
          ? Math.ceil((new Date(schedule.endDate).getTime() - new Date(schedule.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1
          : 7;

        // Subtotal: suma de (precio base * días) por pantalla
        const subtotal = selectedScreens.reduce(
          (acc, screen) => acc + screen.pricing.basePerDay * days,
          0
        );

        // Comisión plataforma (10%)
        const platformFee = subtotal * 0.1;

        // IVA (16%)
        const tax = (subtotal + platformFee) * 0.16;

        // Total
        const total = subtotal + platformFee + tax;

        set({
          pricing: {
            subtotal,
            platformFee,
            tax,
            total,
          },
        });
      },

      reset: () =>
        set({
          name: '',
          objective: null,
          selectedScreens: [],
          schedule: null,
          pricing: initialPricing,
        }),
    }),
    {
      name: 'dooh-campaign',
    }
  )
);

