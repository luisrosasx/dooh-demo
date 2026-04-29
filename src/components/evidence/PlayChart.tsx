'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format, subHours, startOfHour } from 'date-fns';

interface PlayLog {
  timestamp: string;
  status: 'played' | 'skipped' | 'error';
}

interface PlayChartProps {
  logs: PlayLog[];
}

export function PlayChart({ logs }: PlayChartProps) {
  // Agrupar logs por hora
  const now = new Date();
  const hours = Array.from({ length: 12 }, (_, i) => {
    const hour = startOfHour(subHours(now, 11 - i));
    return {
      hour,
      label: format(hour, 'HH:mm'),
      plays: 0,
    };
  });

  logs.forEach((log) => {
    const logHour = startOfHour(new Date(log.timestamp));
    const hourData = hours.find(
      (h) => h.hour.getTime() === logHour.getTime()
    );
    if (hourData && log.status === 'played') {
      hourData.plays++;
    }
  });

  const chartData = hours.map((h) => ({
    name: h.label,
    plays: h.plays,
  }));

  if (logs.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted">
        No hay datos para mostrar
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPlays" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#737373' }}
            tickLine={false}
            axisLine={{ stroke: '#E5E5E5' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#737373' }}
            tickLine={false}
            axisLine={{ stroke: '#E5E5E5' }}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E5E5',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
            labelStyle={{ fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="plays"
            stroke="#6366F1"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPlays)"
            name="Reproducciones"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

