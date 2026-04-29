import { FilterState, Screen } from '@/types/filters';

export function filterScreens(screens: Screen[], filters: FilterState): Screen[] {
  return screens.filter((screen) => {
    // Filtro por ciudad
    if (filters.city && screen.location.city !== filters.city) {
      return false;
    }

    // Filtro por tipo de venue
    if (filters.venueTypes.length > 0 && !filters.venueTypes.includes(screen.venue.type)) {
      return false;
    }

    // Filtro por orientación
    if (filters.orientation !== 'all' && screen.specs.orientation !== filters.orientation) {
      return false;
    }

    // Filtro por presupuesto
    const dailyCost = screen.pricing.basePerDay * filters.duration;
    if (dailyCost < filters.budget.min || dailyCost > filters.budget.max) {
      return false;
    }

    // Filtro solo disponibles
    if (filters.onlyAvailable && screen.availability === 'unavailable') {
      return false;
    }

    return true;
  });
}

