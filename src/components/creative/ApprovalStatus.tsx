'use client';

import { Clock, AlertCircle, CheckCircle, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ApprovalStatusProps {
  status: 'pending' | 'changes_requested' | 'approved';
  comments?: string;
  version: number;
}

const statusConfig = {
  pending: {
    icon: Clock,
    title: 'Pendiente de revisión',
    description: 'Tu creativo está siendo revisado por nuestro equipo.',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-100',
  },
  changes_requested: {
    icon: AlertCircle,
    title: 'Requiere cambios',
    description: 'El operador ha solicitado modificaciones a tu creativo.',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100',
  },
  approved: {
    icon: CheckCircle,
    title: '¡Aprobado!',
    description: 'Tu creativo ha sido aprobado y está listo para publicarse.',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
  },
};

export function ApprovalStatus({ status, comments, version }: ApprovalStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'rounded-2xl border-2 p-6',
        config.bgColor,
        config.borderColor
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn('p-3 rounded-xl', config.iconBg)}>
          <Icon className={cn('w-6 h-6', config.iconColor)} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg">{config.title}</h3>
            {version > 0 && (
              <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full">
                Versión {version}
              </span>
            )}
          </div>
          <p className="text-muted">{config.description}</p>

          {/* Comentarios del operador */}
          {comments && status === 'changes_requested' && (
            <div className="mt-4 p-4 bg-white rounded-xl border border-red-100">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-red-500" />
                <span className="font-medium text-sm">Comentarios del operador:</span>
              </div>
              <p className="text-sm text-gray-700">{comments}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

