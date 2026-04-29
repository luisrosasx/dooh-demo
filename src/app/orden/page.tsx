'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaignStore } from '@/store/campaignStore';
import { useOrderStore } from '@/store/orderStore';
import { CampaignForm, ScheduleEditor, ScreensSelected, PriceSummary, CustomerForm } from '@/components/order';
import { Stepper, Button, EmptyState } from '@/components/ui';
import { Skeleton } from '@/components/ui/SkeletonLoader';
import { ShoppingCart, FileText, ArrowRight } from 'lucide-react';
import { useHydrated } from '@/lib/useHydrated';

export default function OrderPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { selectedScreens, name, objective, schedule, pricing, setName, setObjective, setSchedule } = useCampaignStore();
  const { setCustomer, confirmOrder } = useOrderStore();
  const [isConfirming, setIsConfirming] = useState(false);
  const [customerData, setCustomerData] = useState({
    company: '',
    rfc: '',
    email: '',
    phone: '',
  });

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background">
        <Stepper currentStep={2} completedSteps={[1]} />
        <div className="container-app py-8 space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (selectedScreens.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Stepper currentStep={2} completedSteps={[1]} />
        <div className="container-app py-16">
          <EmptyState
            icon={<ShoppingCart className="w-full h-full" />}
            title="No hay pantallas seleccionadas"
            description="Primero debes seleccionar pantallas del inventario para crear una cotización."
            action={{
              label: 'Ir al inventario',
              onClick: () => router.push('/'),
            }}
          />
        </div>
      </div>
    );
  }

  const handleConfirmOrder = async () => {
    setIsConfirming(true);
    
    // Simular delay de confirmación
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setCustomer(customerData);
    confirmOrder();
    
    router.push('/pago');
  };

  const handleDownloadQuote = () => {
    // Mock: Simular descarga de PDF
    alert('PDF de cotización descargado (simulado)');
  };

  const isFormValid = name && objective && schedule?.startDate && schedule?.endDate && customerData.email;

  return (
    <div className="min-h-screen bg-background">
      {/* Stepper de navegación */}
      <Stepper currentStep={2} completedSteps={[1]} />

      <div className="container-app py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Resumen de tu campaña</h1>
          <p className="text-muted">
            Revisa los detalles y confirma tu orden para proceder al pago.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna principal (2/3) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sección: Información de campaña */}
            <section className="card-base p-6">
              <h2 className="text-lg font-semibold mb-6">Información de campaña</h2>
              <CampaignForm
                name={name}
                objective={objective}
                onNameChange={setName}
                onObjectiveChange={setObjective}
              />
            </section>

            {/* Sección: Schedule */}
            <section className="card-base p-6">
              <h2 className="text-lg font-semibold mb-6">Programación</h2>
              <ScheduleEditor
                schedule={schedule}
                onChange={setSchedule}
              />
            </section>

            {/* Sección: Pantallas seleccionadas */}
            <section className="card-base p-6">
              <h2 className="text-lg font-semibold mb-6">
                Pantallas seleccionadas ({selectedScreens.length})
              </h2>
              <ScreensSelected screens={selectedScreens} />
            </section>

            {/* Sección: Datos del cliente */}
            <section className="card-base p-6">
              <h2 className="text-lg font-semibold mb-6">Datos de facturación</h2>
              <CustomerForm
                data={customerData}
                onChange={setCustomerData}
              />
            </section>
          </div>

          {/* Columna sidebar (1/3) */}
          <div className="lg:col-span-1">
            <div className="sticky top-[140px] space-y-4">
              {/* Resumen de precios */}
              <PriceSummary pricing={pricing} schedule={schedule} />

              {/* Botones de acción */}
              <div className="space-y-3">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleConfirmOrder}
                  isLoading={isConfirming}
                  disabled={!isFormValid}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Confirmar orden
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleDownloadQuote}
                  leftIcon={<FileText className="w-4 h-4" />}
                >
                  Guardar cotización (PDF)
                </Button>
              </div>

              {/* Info adicional */}
              <p className="text-xs text-muted text-center">
                Al confirmar, aceptas nuestros términos y condiciones de servicio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

