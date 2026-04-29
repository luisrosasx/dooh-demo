export const microcopy = {
  inventory: {
    realtime: 'Disponibilidad en tiempo real',
    impressions: (count: number) => `~${count.toLocaleString()} impresiones estimadas`,
    addedToCart: 'Pantalla agregada al carrito',
    removedFromCart: 'Pantalla removida del carrito',
    noResults: 'No encontramos pantallas con estos filtros',
    tryAdjusting: 'Intenta ajustar los filtros o ampliar el área de búsqueda',
    screensFound: (count: number) => `${count} pantalla${count !== 1 ? 's' : ''} disponible${count !== 1 ? 's' : ''}`,
  },
  availability: {
    available: 'Disponible para reservar',
    limited: 'Pocos horarios disponibles',
    unavailable: 'Sin disponibilidad en estas fechas',
    selectDates: 'Selecciona fechas para ver disponibilidad',
  },
  cart: {
    empty: 'Tu carrito está vacío',
    emptyDescription: 'Selecciona pantallas del inventario para comenzar a crear tu campaña.',
    continue: 'Continuar con la cotización',
  },
  filters: {
    allCities: 'Todas las ciudades',
    selectDates: 'Seleccionar fechas',
    onlyAvailable: 'Solo disponibles',
    moreFilters: 'Filtros',
    clearFilters: 'Limpiar',
    venueType: 'Tipo de ubicación',
    orientation: 'Orientación',
    preferredHours: 'Horarios preferidos',
  },
};

