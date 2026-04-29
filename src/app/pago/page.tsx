'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaignStore } from '@/store/campaignStore';
import { useOrderStore } from '@/store/orderStore';
import { PaymentMethods, PaymentSummary, PaymentSuccess } from '@/components/payment';
import { Stepper, EmptyState, Button } from '@/components/ui';
import { Skeleton } from '@/components/ui/SkeletonLoader';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useHydrated } from '@/lib/useHydrated';

type PaymentState = 'pending' | 'processing' | 'success' | 'error';

export default function PaymentPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { pricing, selectedScreens, schedule, name } = useCampaignStore();
  const { orderId, status, markAsPaid } = useOrderStore();
  const [paymentState, setPaymentState] = useState<PaymentState>('pending');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'simulated'>('simulated');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Si el pago fue exitoso, mostrar pantalla de éxito (antes del guard de orden
  // porque markAsPaid() cambia status a 'paid' y el guard lo rechazaría)
  if (paymentState === 'success' && orderId) {
    return (
      <PaymentSuccess
        orderId={orderId}
        amount={pricing.total}
        onContinue={() => router.push('/creativo')}
      />
    );
  }

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background">
        <Stepper currentStep={3} completedSteps={[1, 2]} />
        <div className="container-app py-8 max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-8 w-48 mx-auto" />
          <Skeleton className="h-4 w-72 mx-auto" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!orderId || (status !== 'confirmed' && status !== 'paid')) {
    return (
      <div className="min-h-screen bg-background">
        <Stepper currentStep={3} completedSteps={[1, 2]} />
        <div className="container-app py-16">
          <EmptyState
            icon={<AlertCircle className="w-full h-full" />}
            title="No hay orden pendiente"
            description="Primero debes crear y confirmar una orden antes de proceder al pago."
            action={{
              label: 'Crear orden',
              onClick: () => router.push('/orden'),
            }}
          />
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    setPaymentState('processing');

    // Simular procesamiento de pago
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Pago siempre exitoso para la demo
    markAsPaid();
    setPaymentState('success');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Stepper de navegación */}
      <Stepper currentStep={3} completedSteps={[1, 2]} />

      <div className="container-app py-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Checkout</h1>
          <p className="text-muted">
            Completa el pago para confirmar tu campaña
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Columna principal (3/5) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Resumen de orden */}
            <section className="card-base p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-accent text-white text-sm flex items-center justify-center">
                  1
                </span>
                Resumen de orden
              </h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Orden</span>
                  <span className="font-mono">{orderId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Campaña</span>
                  <span>{name || 'Sin nombre'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Pantallas</span>
                  <span>{selectedScreens.length} pantalla(s)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Periodo</span>
                  <span>
                    {schedule?.startDate} - {schedule?.endDate}
                  </span>
                </div>
              </div>
            </section>

            {/* Método de pago */}
            <section className="card-base p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-accent text-white text-sm flex items-center justify-center">
                  2
                </span>
                Método de pago
              </h2>
              <PaymentMethods
                selected={paymentMethod}
                onChange={setPaymentMethod}
              />
            </section>

            {/* Términos */}
            <section className="card-base p-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-5 h-5 rounded border-border text-accent focus:ring-accent mt-0.5"
                />
                <span className="text-sm">
                  Acepto los{' '}
                  <a href="#" className="text-accent underline">
                    términos y condiciones
                  </a>{' '}
                  y la{' '}
                  <a href="#" className="text-accent underline">
                    política de privacidad
                  </a>
                  . Entiendo que mi campaña será revisada antes de publicarse.
                </span>
              </label>
            </section>
          </div>

          {/* Columna sidebar (2/5) */}
          <div className="lg:col-span-2">
            <div className="sticky top-[140px] space-y-4">
              <PaymentSummary pricing={pricing} />

              <Button
                className="w-full"
                size="lg"
                onClick={handlePayment}
                isLoading={paymentState === 'processing'}
                disabled={!acceptedTerms}
                leftIcon={<CreditCard className="w-4 h-4" />}
              >
                {paymentState === 'processing' ? 'Procesando...' : `Pagar ${formatCurrency(pricing.total)}`}
              </Button>

              {/* Seguridad */}
              <div className="flex items-center justify-center gap-2 text-xs text-muted">
                <Lock className="w-3 h-3" />
                Pago seguro con encriptación SSL
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

