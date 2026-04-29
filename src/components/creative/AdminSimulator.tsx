'use client';

import { useState } from 'react';
import { X, Check, AlertTriangle } from 'lucide-react';
import { useCreativeStore } from '@/store/creativeStore';
import { useAuditStore } from '@/store/auditStore';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { motion } from 'framer-motion';

interface AdminSimulatorProps {
  onClose: () => void;
}

export function AdminSimulator({ onClose }: AdminSimulatorProps) {
  const { currentCreative, status, setStatus } = useCreativeStore();
  const { addEvent } = useAuditStore();
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectComment, setRejectComment] = useState('');

  if (!currentCreative) {
    return null;
  }

  const handleApprove = () => {
    setStatus('approved');
    addEvent({
      type: 'creative_approved',
      description: 'Creativo aprobado por el operador',
    });
    onClose();
  };

  const handleReject = () => {
    if (!rejectComment.trim()) return;
    
    setStatus('changes_requested', rejectComment);
    addEvent({
      type: 'creative_uploaded',
      description: 'Cambios solicitados por el operador',
      metadata: { comment: rejectComment },
    });
    setShowRejectModal(false);
    onClose();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-6 right-6 w-96 card-base shadow-lg z-50"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-gray-50 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <span className="text-xl">👁️</span>
            <div>
              <h3 className="font-semibold">Panel de Operador</h3>
              <p className="text-xs text-muted">Simulador para demo</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 space-y-4">
          {/* Preview del creativo */}
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <video
              src={currentCreative.url}
              className="w-full h-full object-contain"
              controls
              muted
            />
          </div>

          {/* Info */}
          <div className="text-sm space-y-1">
            <p><span className="text-muted">Archivo:</span> {currentCreative.name}</p>
            <p><span className="text-muted">Duración:</span> {currentCreative.duration}s</p>
            <p><span className="text-muted">Resolución:</span> {currentCreative.resolution}</p>
          </div>

          {/* Acciones */}
          {status === 'pending' && (
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                onClick={() => setShowRejectModal(true)}
                leftIcon={<AlertTriangle className="w-4 h-4" />}
              >
                Pedir cambios
              </Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={handleApprove}
                leftIcon={<Check className="w-4 h-4" />}
              >
                Aprobar
              </Button>
            </div>
          )}

          {status === 'approved' && (
            <div className="p-3 bg-green-50 rounded-lg text-center text-green-700">
              <Check className="w-5 h-5 mx-auto mb-1" />
              <p className="text-sm font-medium">Creativo aprobado</p>
            </div>
          )}

          {status === 'changes_requested' && (
            <div className="p-3 bg-yellow-50 rounded-lg text-center text-yellow-700">
              <AlertTriangle className="w-5 h-5 mx-auto mb-1" />
              <p className="text-sm font-medium">Esperando nueva versión</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Modal para pedir cambios */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Pedir cambios"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted">
            Describe los cambios que necesita el creativo para ser aprobado.
          </p>
          <textarea
            value={rejectComment}
            onChange={(e) => setRejectComment(e.target.value)}
            placeholder="Ej: El logo es demasiado pequeño, el texto no es legible a distancia..."
            className="w-full h-32 px-4 py-3 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <div className="flex gap-3">
            <Button
              variant="ghost"
              className="flex-1"
              onClick={() => setShowRejectModal(false)}
            >
              Cancelar
            </Button>
            <Button
              className="flex-1"
              onClick={handleReject}
              disabled={!rejectComment.trim()}
            >
              Enviar comentarios
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

