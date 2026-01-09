
export enum ActivityType {
  SIGHTSEEING = 'Sightseeing',
  FOOD = 'Food & Dining',
  ADVENTURE = 'Adventure',
  RELAXATION = 'Relaxation',
  CULTURE = 'Culture',
  TRANSPORT = 'Transport'
}

export interface Activity {
  id: string;
  name: string;
  type: ActivityType;
  cost: number;
  duration: string;
  description: string;
  startTime?: string;
}

export interface Stop {
  id: string;
  city: string;
  country: string;
  arrivalDate: string;
  departureDate: string;
  activities: Activity[];
  costIndex: number; // 1-5
}

export interface Trip {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  coverImage: string;
  stops: Stop[];
  isPublic: boolean;
  totalBudget: number;
}

export interface User {
  name: string;
  email: string;
  photo?: string;
  language: string;
}

export type ViewMode = 'list' | 'calendar' | 'timeline';
