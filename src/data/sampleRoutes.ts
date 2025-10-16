// Sample Sri Lankan bus route data for custom route visualization

export interface RouteStop {
  id: string;
  name: string;
  x: number; // SVG coordinate (0-800)
  y: number; // SVG coordinate (0-600)
  isTerminal?: boolean;
}

export interface BusRoute {
  routeNumber: string;
  routeName: string;
  busType: 'CTB' | 'AC' | 'Semi-Luxury' | 'Highway';
  stops: RouteStop[];
  direction?: 'up' | 'down';
}

// Sample route data based on popular Sri Lankan bus routes
export const sampleRoutes: BusRoute[] = [
  // Route 138 - Colombo to Kandy (CTB)
  {
    routeNumber: '138',
    routeName: 'Colombo - Kandy',
    busType: 'CTB',
    direction: 'up',
    stops: [
      { id: '1', name: 'Colombo Fort', x: 100, y: 500, isTerminal: true },
      { id: '2', name: 'Borella', x: 150, y: 480 },
      { id: '3', name: 'Rajagiriya', x: 200, y: 450 },
      { id: '4', name: 'Kottawa', x: 250, y: 420 },
      { id: '5', name: 'Kaduwela', x: 300, y: 390 },
      { id: '6', name: 'Avissawella', x: 350, y: 350 },
      { id: '7', name: 'Yatiyantota', x: 400, y: 300 },
      { id: '8', name: 'Kegalle', x: 450, y: 250 },
      { id: '9', name: 'Mawanella', x: 500, y: 200 },
      { id: '10', name: 'Kadugannawa', x: 550, y: 150 },
      { id: '11', name: 'Peradeniya', x: 600, y: 120 },
      { id: '12', name: 'Kandy', x: 650, y: 100, isTerminal: true }
    ]
  },

  // Route 245 - Colombo to Galle (AC)
  {
    routeNumber: '245',
    routeName: 'Colombo - Galle (Highway)',
    busType: 'AC',
    direction: 'down',
    stops: [
      { id: '1', name: 'Colombo Fort', x: 100, y: 100, isTerminal: true },
      { id: '2', name: 'Bambalapitiya', x: 120, y: 150 },
      { id: '3', name: 'Wellawatte', x: 140, y: 200 },
      { id: '4', name: 'Dehiwala', x: 160, y: 250 },
      { id: '5', name: 'Mount Lavinia', x: 180, y: 300 },
      { id: '6', name: 'Panadura', x: 220, y: 350 },
      { id: '7', name: 'Kalutara', x: 280, y: 400 },
      { id: '8', name: 'Beruwala', x: 350, y: 430 },
      { id: '9', name: 'Bentota', x: 420, y: 450 },
      { id: '10', name: 'Hikkaduwa', x: 500, y: 480 },
      { id: '11', name: 'Galle', x: 580, y: 500, isTerminal: true }
    ]
  },

  // Route 177 - Colombo to Negombo (Semi-Luxury)
  {
    routeNumber: '177',
    routeName: 'Colombo - Negombo',
    busType: 'Semi-Luxury',
    direction: 'up',
    stops: [
      { id: '1', name: 'Colombo Fort', x: 400, y: 500, isTerminal: true },
      { id: '2', name: 'Pettah', x: 380, y: 480 },
      { id: '3', name: 'Kelaniya', x: 350, y: 450 },
      { id: '4', name: 'Wattala', x: 320, y: 400 },
      { id: '5', name: 'Ja-Ela', x: 290, y: 350 },
      { id: '6', name: 'Seeduwa', x: 260, y: 300 },
      { id: '7', name: 'Katunayake', x: 230, y: 250 },
      { id: '8', name: 'Minuwangoda', x: 200, y: 200 },
      { id: '9', name: 'Gampaha', x: 170, y: 150 },
      { id: '10', name: 'Negombo', x: 150, y: 100, isTerminal: true }
    ]
  },

  // Route 100 - Colombo Circular (CTB)
  {
    routeNumber: '100',
    routeName: 'Colombo City Circular',
    busType: 'CTB',
    direction: 'up',
    stops: [
      { id: '1', name: 'Colombo Fort', x: 400, y: 300, isTerminal: true },
      { id: '2', name: 'Pettah', x: 450, y: 280 },
      { id: '3', name: 'Maradana', x: 500, y: 300 },
      { id: '4', name: 'Borella', x: 520, y: 350 },
      { id: '5', name: 'Narahenpita', x: 500, y: 400 },
      { id: '6', name: 'Nugegoda', x: 450, y: 450 },
      { id: '7', name: 'Maharagama', x: 400, y: 480 },
      { id: '8', name: 'Kottawa', x: 350, y: 450 },
      { id: '9', name: 'Piliyandala', x: 300, y: 400 },
      { id: '10', name: 'Kesbewa', x: 280, y: 350 },
      { id: '11', name: 'Colombo South', x: 320, y: 300 },
      { id: '12', name: 'Colombo Fort', x: 400, y: 300, isTerminal: true }
    ]
  },

  // Route 87 - Colombo to Ratnapura (Highway)
  {
    routeNumber: '87',
    routeName: 'Colombo - Ratnapura (Express)',
    busType: 'Highway',
    direction: 'up',
    stops: [
      { id: '1', name: 'Colombo Fort', x: 150, y: 450, isTerminal: true },
      { id: '2', name: 'Nugegoda', x: 200, y: 420 },
      { id: '3', name: 'Maharagama', x: 250, y: 400 },
      { id: '4', name: 'Homagama', x: 300, y: 370 },
      { id: '5', name: 'Padukka', x: 350, y: 330 },
      { id: '6', name: 'Hanwella', x: 400, y: 280 },
      { id: '7', name: 'Avissawella', x: 450, y: 230 },
      { id: '8', name: 'Kitulgala', x: 500, y: 180 },
      { id: '9', name: 'Kuruwita', x: 550, y: 140 },
      { id: '10', name: 'Ratnapura', x: 600, y: 100, isTerminal: true }
    ]
  }
];

// Function to get route by number
export const getRouteByNumber = (routeNumber: string): BusRoute | undefined => {
  return sampleRoutes.find(route => route.routeNumber === routeNumber);
};

// Function to get routes by bus type
export const getRoutesByType = (busType: 'CTB' | 'AC' | 'Semi-Luxury' | 'Highway'): BusRoute[] => {
  return sampleRoutes.filter(route => route.busType === busType);
};

// Function to get all route numbers
export const getAllRouteNumbers = (): string[] => {
  return sampleRoutes.map(route => route.routeNumber);
};