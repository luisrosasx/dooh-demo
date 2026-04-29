import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Customer {
  company: string;
  rfc?: string;
  email: string;
  phone: string;
}

interface OrderState {
  orderId: string | null;
  customer: Customer | null;
  status: 'pending' | 'confirmed' | 'paid' | 'cancelled';
  
  // Acciones
  setCustomer: (customer: Customer) => void;
  confirmOrder: () => string;
  markAsPaid: () => void;
  reset: () => void;
}

const generateOrderId = () => {
  return `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orderId: null,
      customer: null,
      status: 'pending',

      setCustomer: (customer) => set({ customer }),

      confirmOrder: () => {
        const orderId = generateOrderId();
        set({ orderId, status: 'confirmed' });
        return orderId;
      },

      markAsPaid: () => set({ status: 'paid' }),

      reset: () =>
        set({
          orderId: null,
          customer: null,
          status: 'pending',
        }),
    }),
    {
      name: 'dooh-order',
    }
  )
);

