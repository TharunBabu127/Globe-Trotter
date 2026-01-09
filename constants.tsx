
import React from 'react';
import { Trip, ActivityType } from './types';

export const COLORS = {
  primary: '#714B67', // Odoo-like Purple
  secondary: '#FFB800', // Highlight Gold
  accent: '#10b981', // Success Green
  danger: '#ef4444',
  gray: '#64748b'
};

export const MOCK_TRIPS: Trip[] = [
  {
    id: '1',
    name: 'European Summer Tour',
    description: 'Exploring the classic cities of Europe with a focus on art and gastronomy.',
    startDate: '2024-06-15',
    endDate: '2024-06-30',
    coverImage: 'https://picsum.photos/id/10/800/400',
    isPublic: true,
    totalBudget: 4500,
    stops: [
      {
        id: 's1',
        city: 'Paris',
        country: 'France',
        arrivalDate: '2024-06-15',
        departureDate: '2024-06-18',
        costIndex: 4,
        activities: [
          {
            id: 'a1',
            name: 'Louvre Museum Visit',
            type: ActivityType.CULTURE,
            cost: 25,
            duration: '4h',
            description: 'Guided tour of the world\'s largest art museum.'
          },
          {
            id: 'a2',
            name: 'Seine River Cruise',
            type: ActivityType.SIGHTSEEING,
            cost: 40,
            duration: '2h',
            description: 'Romantic evening cruise with dinner.'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Japan Adventure',
    description: 'Neon lights of Tokyo to the serene temples of Kyoto.',
    startDate: '2024-10-10',
    endDate: '2024-10-25',
    coverImage: 'https://picsum.photos/id/101/800/400',
    isPublic: false,
    totalBudget: 6000,
    stops: []
  }
];

export const POPULAR_DESTINATIONS = [
  { name: 'Tokyo', country: 'Japan', image: 'https://picsum.photos/id/103/400/300', cost: '$$$' },
  { name: 'Rome', country: 'Italy', image: 'https://picsum.photos/id/104/400/300', cost: '$$' },
  { name: 'Bali', country: 'Indonesia', image: 'https://picsum.photos/id/105/400/300', cost: '$' },
  { name: 'New York', country: 'USA', image: 'https://picsum.photos/id/106/400/300', cost: '$$$$' }
];
