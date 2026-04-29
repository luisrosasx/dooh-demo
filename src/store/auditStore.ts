import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuditEvent {
  id: string;
  timestamp: string;
  type: 'order_created' | 'payment_completed' | 'creative_uploaded' | 'creative_approved' | 'campaign_published' | 'play_recorded';
  description: string;
  metadata?: Record<string, string | number | boolean>;
}

interface AuditState {
  events: AuditEvent[];
  addEvent: (event: Omit<AuditEvent, 'id' | 'timestamp'>) => void;
  getEventsByType: (type: AuditEvent['type']) => AuditEvent[];
  clearEvents: () => void;
}

export const useAuditStore = create<AuditState>()(
  persist(
    (set, get) => ({
      events: [],

      addEvent: (event) => {
        const newEvent: AuditEvent = {
          ...event,
          id: Math.random().toString(36).substring(2, 11),
          timestamp: new Date().toISOString(),
        };
        
        set((state) => ({
          events: [...state.events, newEvent],
        }));
      },

      getEventsByType: (type) => {
        return get().events.filter((e) => e.type === type);
      },

      clearEvents: () => set({ events: [] }),
    }),
    {
      name: 'dooh-audit',
    }
  )
);

