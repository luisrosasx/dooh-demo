'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaignStore } from '@/store/campaignStore';
import { useCreativeStore } from '@/store/creativeStore';
import { CampaignStatus } from '@/components/evidence/CampaignStatus';
import { PlayLogsTable } from '@/components/evidence/PlayLogsTable';
import { PlayChart } from '@/components/evidence/PlayChart';
import { UpcomingSchedule } from '@/components/evidence/UpcomingSchedule';
import { EvidenceGallery } from '@/components/evidence/EvidenceGallery';
import { AuditTimeline } from '@/components/ui/AuditTimeline';
import { useAuditStore } from '@/store/auditStore';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/SkeletonLoader';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { AlertCircle, Download, RefreshCw, Play } from 'lucide-react';
import { useHydrated } from '@/lib/useHydrated';

interface PlayLog {
  id: string;
  timestamp: string;
  screenId: string;
  screenName: string;
  duration: number;
  status: 'played' | 'skipped' | 'error';
}

export default function EvidencePage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { selectedScreens, schedule, name } = useCampaignStore();
  const { status: creativeStatus } = useCreativeStore();
  const { events, addEvent } = useAuditStore();
  const [playLogs, setPlayLogs] = useState<PlayLog[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaignStatus, setCampaignStatus] = useState<'scheduled' | 'live' | 'completed'>('scheduled');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Limpiar intervalos al desmontar
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container-app py-8">
          <Stepper currentStep={5} completedSteps={[1, 2, 3, 4]} />
          <div className="mt-8 space-y-6">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-80" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (creativeStatus !== 'approved') {
    return (
      <div className="min-h-screen bg-background">
        <div className="container-app py-8">
          <Stepper currentStep={5} completedSteps={[1, 2, 3, 4]} />
          <div className="mt-8">
            <EmptyState
              icon={<AlertCircle className="w-12 h-12" />}
              title="Creativo no aprobado"
              description="Tu creativo debe ser aprobado antes de que la campaña pueda publicarse."
              action={{
                label: 'Ver creativo',
                onClick: () => router.push('/creativo'),
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Función para generar logs simulados
  const generateMockLogs = () => {
    if (!selectedScreens.length || isGenerating) return;

    setIsGenerating(true);
    setCampaignStatus('live');

    // Agregar evento de publicación si es la primera vez
    if (playLogs.length === 0) {
      addEvent({
        type: 'campaign_published',
        description: 'Campaña publicada en pantallas',
      });
    }

    // Generar logs cada 2 segundos
    intervalRef.current = setInterval(() => {
      const randomScreen = selectedScreens[Math.floor(Math.random() * selectedScreens.length)];
      const statuses: PlayLog['status'][] = ['played', 'played', 'played', 'played', 'skipped']; // 80% played
      
      const newLog: PlayLog = {
        id: Math.random().toString(36).substring(2, 11),
        timestamp: new Date().toISOString(),
        screenId: randomScreen.id,
        screenName: randomScreen.name,
        duration: 15,
        status: statuses[Math.floor(Math.random() * statuses.length)],
      };

      setPlayLogs((prev) => [newLog, ...prev].slice(0, 100)); // Máximo 100 logs
      
      addEvent({
        type: 'play_recorded',
        description: `Reproducción en ${randomScreen.name}`,
      });
    }, 2000);

    // Detener después de 30 segundos para la demo
    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsGenerating(false);
    }, 30000);
  };

  const handleExport = (format: 'csv' | 'pdf') => {
    // Mock export
    alert(`Exportando proof-of-play en formato ${format.toUpperCase()}...`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container-app py-8">
        {/* Stepper */}
        <Stepper currentStep={5} completedSteps={[1, 2, 3, 4]} />

        {/* Header */}
        <div className="flex items-center justify-between mt-8 mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              {name || 'Tu campaña'} está en vivo
            </h1>
            <p className="text-muted">
              Monitorea las reproducciones y descarga evidencia.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Botón para simular plays */}
            <Button
              variant={isGenerating ? 'secondary' : 'primary'}
              onClick={generateMockLogs}
              disabled={isGenerating}
              leftIcon={isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            >
              {isGenerating ? 'Generando plays...' : 'Simular reproducciones'}
            </Button>

            {/* Export */}
            <div className="flex border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => handleExport('csv')}
                className="px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
              >
                <Download className="w-4 h-4 inline mr-1" />
                CSV
              </button>
              <button
                onClick={() => handleExport('pdf')}
                className="px-4 py-2 text-sm border-l border-border hover:bg-gray-100 transition-colors"
              >
                PDF
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Columna principal (2/3) */}
          <div className="col-span-2 space-y-6">
            {/* Estado de campaña */}
            <CampaignStatus
              status={campaignStatus}
              schedule={schedule}
              screensCount={selectedScreens.length}
            />

            {/* Gráfica de reproducciones */}
            <div className="card-base p-6">
              <h2 className="font-semibold mb-4">Reproducciones por hora</h2>
              <PlayChart logs={playLogs} />
            </div>

            {/* Tabla de logs */}
            <div className="card-base p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">
                  Registro de reproducciones
                  {playLogs.length > 0 && (
                    <span className="text-sm font-normal text-muted ml-2">
                      ({playLogs.length} registros)
                    </span>
                  )}
                </h2>
              </div>
              <PlayLogsTable logs={playLogs} />
            </div>

            {/* Galería de evidencia */}
            <EvidenceGallery screens={selectedScreens} />
          </div>

          {/* Columna sidebar (1/3) */}
          <div className="col-span-1 space-y-6">
            {/* Próximos horarios */}
            <UpcomingSchedule schedule={schedule} screens={selectedScreens} />

            {/* Timeline de eventos */}
            <div className="card-base p-6">
              <h3 className="font-semibold mb-4">Historial de campaña</h3>
              <AuditTimeline events={events} />
            </div>

            {/* Estadísticas rápidas */}
            <div className="card-base p-6">
              <h3 className="font-semibold mb-4">Estadísticas</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted">Total reproducciones</span>
                  <span className="font-semibold text-lg">
                    {playLogs.filter((l) => l.status === 'played').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted">Tasa de éxito</span>
                  <span className="font-semibold text-lg text-green-600">
                    {playLogs.length > 0
                      ? Math.round(
                          (playLogs.filter((l) => l.status === 'played').length /
                            playLogs.length) *
                            100
                        )
                      : 0}
                    %
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted">Pantallas activas</span>
                  <span className="font-semibold text-lg">
                    {new Set(playLogs.map((l) => l.screenId)).size} / {selectedScreens.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

