'use client';

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';

interface PaymentSuccessProps {
  orderId: string;
  amount: number;
  onContinue: () => void;
}

export function PaymentSuccess({ orderId, amount, onContinue }: PaymentSuccessProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full mx-4"
      >
        <div className="card-base p-8 text-center">
          {/* Icono de éxito animado */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>

          {/* Mensaje */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-2xl font-bold mb-2">¡Pago confirmado!</h1>
            <p className="text-muted mb-6">
              Tu orden ha sido procesada exitosamente.
            </p>
          </motion.div>

          {/* Detalles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-sm"
          >
            <div className="flex justify-between">
              <span className="text-muted">Número de orden</span>
              <span className="font-mono font-medium">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Monto pagado</span>
              <span className="font-medium text-accent">{formatCurrency(amount)}</span>
            </div>
          </motion.div>

          {/* Próximo paso */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <div className="p-4 bg-accent-light rounded-xl text-left">
              <p className="font-medium text-accent mb-1">Siguiente paso</p>
              <p className="text-sm text-muted">
                Sube tu video creativo para que podamos revisar y programar tu campaña.
              </p>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={onContinue}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Subir creativo
            </Button>

            <div className="flex items-center justify-center gap-4 text-sm text-muted">
              <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                <Download className="w-4 h-4" />
                Descargar recibo
              </button>
              <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                <Mail className="w-4 h-4" />
                Enviar por correo
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

