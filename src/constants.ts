import { Vehicle, Comment } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'model-y-juniper',
    name: '2026 Tesla Model Y (Juniper Refresh)',
    description: 'The world\'s best-selling SUV, now further refined with enhanced aerodynamics and comfort.',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000',
    stock: 3,
    specs: {
      range: '330 Miles',
      feature: 'Horizon Light Bar',
      finish: 'Deep Black'
    }
  },
  {
    id: 'model-3-performance',
    name: '2025 Tesla Model 3 Performance',
    description: 'Highland build designed for ultimate speed and handling with a track-ready chassis.',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1000',
    stock: 5,
    specs: {
      range: '363 Miles',
      feature: 'Rear Cabin Display',
      finish: 'Ultra White'
    }
  },
  {
    id: 'model-s-plaid',
    name: '2026 Tesla Model S (Plaid Edition)',
    description: 'Beyond Ludicrous. The quickest accelerating car in production today.',
    image: 'https://images.unsplash.com/photo-1617788131756-61394238e55e?q=80&w=1000',
    stock: 2,
    specs: {
      range: '410 Miles',
      feature: 'Studio Grade Audio',
      finish: 'Lunar Silver'
    }
  },
  {
    id: 'model-x-plaid',
    name: '2026 Tesla Model X (Plaid Edition)',
    description: 'The highest-performance SUV ever built. Features Falcon Wing doors and seating for up to seven.',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=1000',
    stock: 2,
    specs: {
      range: '333 Miles',
      feature: 'Falcon Wing Doors',
      finish: 'Stealth Grey'
    }
  },
  {
    id: 'roadster-2',
    name: '2026 Tesla Roadster',
    description: 'The quickest car in the world, with record-setting acceleration, range and performance.',
    image: 'https://images.unsplash.com/photo-1542362567-b052f7200787?q=80&w=1000',
    stock: 1,
    specs: {
      range: '620 Miles',
      feature: 'SpaceX Thruster Package',
      finish: 'Red Multi-Coat'
    }
  }
];

export const COMMENTS: Comment[] = [
  {
    id: '1',
    user: 'Sarah Jenkins',
    handle: '@sjenk_mars',
    text: "I didn't believe it until my Logistics Agent confirmed the VIN. My 2026 Model Y arrives on Friday!",
    timestamp: '2h ago',
    verified: true
  },
  {
    id: '2',
    user: 'Marcus Thorne',
    handle: '@mthorne_dev',
    text: "The shipping port transition was seamless. Just waiting for the flatbed delivery now. Starship integration is wild.",
    timestamp: '4h ago',
    verified: true
  },
  {
    id: '3',
    user: 'Deepak Rao',
    handle: '@drao_alpha',
    text: "Claimed the grant and the Model S Plaid. The interface for Starlink logistics is purely next-gen.",
    timestamp: '6h ago',
    verified: true
  }
];

export const NAMES = ['James', 'Elena', 'Hiroshi', 'Sofia', 'Liam', 'Amara', 'Chen', 'Zoe', 'Lucas', 'Nia'];
export const CITIES = ['Lagos', 'Texas', 'Berlin', 'Tokyo', 'Singapore', 'Dubai', 'Oslo', 'San Francisco'];
