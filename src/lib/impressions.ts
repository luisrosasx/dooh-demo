interface ScreenTraffic {
  traffic: {
    daily: number;
    peakHours: string[];
  };
}

interface Schedule {
  startDate: string;
  endDate: string;
  dayparts: string[];
  frequency: number;
}

export function estimateImpressions(
  screens: ScreenTraffic[],
  schedule: Schedule
): number {
  const days = getDaysBetween(schedule.startDate, schedule.endDate);
  
  // Factor por daypart
  const daypartFactor = schedule.dayparts.length / 3; // 3 dayparts posibles
  
  // Calcular impresiones por pantalla
  const totalImpressions = screens.reduce((acc, screen) => {
    const dailyImpressions = screen.traffic.daily * (daypartFactor || 1);
    // Factor de atención (~30% del tráfico realmente ve el anuncio)
    const attentionFactor = 0.3;
    // Frecuencia de reproducción
    const frequencyFactor = schedule.frequency / 4; // Base: 4 spots/hora
    
    return acc + dailyImpressions * attentionFactor * frequencyFactor * days;
  }, 0);
  
  return Math.round(totalImpressions);
}

function getDaysBetween(start: string, end: string): number {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function formatImpressions(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

