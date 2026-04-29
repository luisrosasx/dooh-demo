'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useOrderStore } from '@/store/orderStore';
import { useCreativeStore } from '@/store/creativeStore';
import { useAuditStore } from '@/store/auditStore';
import { VideoUpload } from '@/components/creative/VideoUpload';
import { VideoPreview } from '@/components/creative/VideoPreview';
import { CreativeChecklist } from '@/components/creative/CreativeChecklist';
import { ApprovalStatus } from '@/components/creative/ApprovalStatus';
import { VersionHistory } from '@/components/creative/VersionHistory';
import { AdminSimulator } from '@/components/creative/AdminSimulator';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/SkeletonLoader';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { AlertCircle, ArrowRight, Send } from 'lucide-react';
import { useHydrated } from '@/lib/useHydrated';

export default function CreativePage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { status: orderStatus } = useOrderStore();
  const { 
    currentCreative, 
    status, 
    reviewComments, 
    history, 
    notes,
    uploadCreative, 
    uploadNewVersion,
    setNotes 
  } = useCreativeStore();
  const { addEvent } = useAuditStore();
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container-app py-8">
          <Stepper currentStep={4} completedSteps={[1, 2, 3]} />
          <div className="mt-8 space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-80" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (orderStatus !== 'paid') {
    return (
      <div className="min-h-screen bg-background">
        <div className="container-app py-8">
          <Stepper currentStep={4} completedSteps={[1, 2, 3]} />
          <div className="mt-8">
            <EmptyState
              icon={<AlertCircle className="w-12 h-12" />}
              title="Orden no pagada"
              description="Primero debes completar el pago de tu orden antes de subir el creativo."
              action={{
                label: 'Ir a pago',
                onClick: () => router.push('/pago'),
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  const handleUpload = (file: File) => {
    // Simular procesamiento del archivo
    const creativeFile = {
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      duration: 15, // Mock: en real se extraería del video
      resolution: '1920x1080', // Mock
      hasAudio: true, // Mock
    };

    if (currentCreative && status === 'changes_requested') {
      uploadNewVersion(creativeFile);
      addEvent({
        type: 'creative_uploaded',
        description: `Nueva versión de creativo subida (V${history.length + 1})`,
      });
    } else {
      uploadCreative(creativeFile);
      addEvent({
        type: 'creative_uploaded',
        description: 'Creativo subido por primera vez',
      });
    }
  };

  const handleSubmitForReview = () => {
    // En una app real, esto enviaría al backend para revisión
    alert('Creativo enviado para revisión. El operador será notificado.');
  };

  const canProceed = status === 'approved';

  return (
    <div className="min-h-screen bg-background">
      <div className="container-app py-8">
        {/* Stepper */}
        <Stepper currentStep={4} completedSteps={[1, 2, 3]} />

        {/* Header */}
        <div className="flex items-center justify-between mt-8 mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">Sube tu video</h1>
            <p className="text-muted">
              Tu creativo será revisado antes de publicarse en las pantallas.
            </p>
          </div>
          
          {/* Toggle para simular admin (demo) */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdminPanel(!showAdminPanel)}
            className="text-xs"
          >
            {showAdminPanel ? 'Ocultar panel admin' : '👁️ Simular operador'}
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Columna principal (2/3) */}
          <div className="col-span-2 space-y-6">
            {/* Estado de aprobación (prominente) */}
            {currentCreative && (
              <ApprovalStatus
                status={status}
                comments={reviewComments}
                version={history.length}
              />
            )}

            {/* Upload / Preview */}
            {!currentCreative ? (
              <VideoUpload onUpload={handleUpload} />
            ) : (
              <div className="space-y-6">
                <VideoPreview
                  url={currentCreative.url}
                  name={currentCreative.name}
                  canReplace={status === 'changes_requested'}
                  onReplace={handleUpload}
                />

                {/* Checklist de validación */}
                <CreativeChecklist creative={currentCreative} />

                {/* Notas para revisión */}
                <div className="card-base p-6">
                  <h3 className="font-semibold mb-4">Notas para el revisor</h3>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Agrega cualquier comentario o instrucción especial para el equipo de revisión..."
                    className="w-full h-24 px-4 py-3 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            )}

            {/* Historial de versiones */}
            {history.length > 1 && (
              <VersionHistory versions={history} />
            )}
          </div>

          {/* Columna sidebar (1/3) */}
          <div className="col-span-1">
            <div className="sticky top-8 space-y-4">
              {/* Especificaciones requeridas */}
              <div className="card-base p-6">
                <h3 className="font-semibold mb-4">Especificaciones</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Duración</span>
                    <span>10s o 15s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Resolución</span>
                    <span>1920x1080 (H) o 1080x1920 (V)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Formato</span>
                    <span>MP4, MOV</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Peso máximo</span>
                    <span>50 MB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Audio</span>
                    <span>Opcional (sin sonido en la mayoría)</span>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              {currentCreative && (
                <div className="space-y-3">
                  {status === 'pending' && (
                    <Button
                      className="w-full"
                      onClick={handleSubmitForReview}
                      leftIcon={<Send className="w-4 h-4" />}
                    >
                      Enviar a revisión
                    </Button>
                  )}

                  {canProceed && (
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => router.push('/evidencia')}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Ver campaña en vivo
                    </Button>
                  )}
                </div>
              )}

              {/* Tips */}
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-medium text-blue-800 mb-2">💡 Tips</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Usa texto grande y legible</li>
                  <li>• Evita detalles pequeños</li>
                  <li>• Contraste alto funciona mejor</li>
                  <li>• Los primeros 3 segundos son clave</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Panel de Admin (simulador para demo) */}
        {showAdminPanel && currentCreative && (
          <AdminSimulator onClose={() => setShowAdminPanel(false)} />
        )}
      </div>
    </div>
  );
}

