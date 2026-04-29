export interface FilterState {
  city: string | null;
  venueTypes: string[];
  orientation: 'all' | 'horizontal' | 'vertical';
  dateRange: {
    start: string | null;
    end: string | null;
  };
  dayparts: string[];
  duration: 7 | 14 | 30;
  budget: {
    min: number;
    max: number;
  };
  onlyAvailable: boolean;
}

export const defaultFilters: FilterState = {
  city: null,
  venueTypes: [],
  orientation: 'all',
  dateRange: {
    start: null,
    end: null,
  },
  dayparts: [],
  duration: 7,
  budget: {
    min: 0,
    max: 50000,
  },
  onlyAvailable: true,
};

export interface Screen {
  id: string;
  name: string;
  venue: {
    type: string;
    name: string;
  };
  location: {
    address: string;
    city: string;
    lat: number;
    lng: number;
  };
  specs: {
    width: number;
    height: number;
    orientation: 'horizontal' | 'vertical';
    resolution: string;
  };
  photo: string;
  pricing: {
    basePerDay: number;
    cpm: number;
  };
  traffic: {
    daily: number;
    peakHours: string[];
  };
  availability: 'available' | 'limited' | 'unavailable';
}

export interface AvailabilitySlot {
  hour: number;
  available: boolean;
}

export interface DayAvailability {
  date: string;
  slots: AvailabilitySlot[];
}

