'use client';

import { useState, useEffect } from 'react';
import GoogleMap from './GoogleMap';
import { MapPin, Navigation, Bus } from 'lucide-react';

interface RouteMapProps {
  route: {
    id: number;
    name: string;
    startPoint: string;
    endPoint: string;
    distance: number;
    intermediateStops?: Array<{
      name: string;
      distanceFromStart: number;
      estimatedTravelTime: number;
    }>;
  };
  buses?: Array<{
    id: number;
    busNumber: string;
    type: 'CTB' | 'PRIVATE';
    isAC: boolean;
  }>;
  className?: string;
}

// Sri Lankan coordinates for major cities and towns
const sriLankanCoordinates: Record<string, { lat: number; lng: number }> = {
  // Major Cities
  'Colombo': { lat: 6.9271, lng: 79.8612 },
  'Kandy': { lat: 7.2906, lng: 80.6337 },
  'Galle': { lat: 6.0535, lng: 80.2210 },
  'Jaffna': { lat: 9.6615, lng: 80.0255 },
  'Negombo': { lat: 7.2083, lng: 79.8358 },
  'Anuradhapura': { lat: 8.3114, lng: 80.4037 },
  'Trincomalee': { lat: 8.5874, lng: 81.2152 },
  'Batticaloa': { lat: 7.7102, lng: 81.6924 },
  'Matara': { lat: 5.9549, lng: 80.5550 },
  'Ratnapura': { lat: 6.6823, lng: 80.3995 },
  'Badulla': { lat: 6.9934, lng: 81.0550 },
  'Nuwara Eliya': { lat: 6.9497, lng: 80.7891 },
  'Kurunegala': { lat: 7.4818, lng: 80.3609 },
  'Puttalam': { lat: 8.0362, lng: 79.8267 },
  'Kalmunai': { lat: 7.4098, lng: 81.8344 },
  'Vavuniya': { lat: 8.7514, lng: 80.4971 },
  'Chilaw': { lat: 7.5759, lng: 79.7951 },
  'Embilipitiya': { lat: 6.3421, lng: 80.8498 },
  'Monaragala': { lat: 6.8729, lng: 81.3507 },
  'Hambantota': { lat: 6.1241, lng: 81.1185 },
  
  // Additional towns and stops
  'Peradeniya': { lat: 7.2599, lng: 80.5977 },
  'Maharagama': { lat: 6.8464, lng: 79.9265 },
  'Mount Lavinia': { lat: 6.8382, lng: 79.8627 },
  'Moratuwa': { lat: 6.7730, lng: 79.8816 },
  'Panadura': { lat: 6.7132, lng: 79.9026 },
  'Kalutara': { lat: 6.5854, lng: 79.9607 },
  'Beruwala': { lat: 6.4788, lng: 79.9823 },
  'Bentota': { lat: 6.4256, lng: 79.9951 },
  'Ambalangoda': { lat: 6.2359, lng: 80.0535 },
  'Hikkaduwa': { lat: 6.1407, lng: 80.0990 },
  'Unawatuna': { lat: 6.0106, lng: 80.2487 },
  'Weligama': { lat: 5.9754, lng: 80.4293 },
  'Mirissa': { lat: 5.9487, lng: 80.4606 },
  'Tangalle': { lat: 6.0235, lng: 80.7953 },
  'Tissamaharama': { lat: 6.2749, lng: 81.2876 },
  
  // Hill Country
  'Hatton': { lat: 6.8917, lng: 80.5954 },
  'Dimbulla': { lat: 6.9667, lng: 80.5333 },
  'Haputale': { lat: 6.7678, lng: 80.9595 },
  'Ella': { lat: 6.8667, lng: 81.0500 },
  'Bandarawela': { lat: 6.8315, lng: 80.9866 },
  'Welimada': { lat: 6.9047, lng: 80.9088 },
  
  // Northern Province
  'Mannar': { lat: 8.9810, lng: 79.9037 },
  'Kilinochchi': { lat: 9.3847, lng: 80.4021 },
  'Mullaittivu': { lat: 9.2670, lng: 80.8142 },
  
  // Eastern Province  
  'Ampara': { lat: 7.2971, lng: 81.6747 },
  'Polonnaruwa': { lat: 7.9403, lng: 81.0188 },
  
  // Sabaragamuwa
  'Kegalle': { lat: 7.2513, lng: 80.3464 },
  'Mawanella': { lat: 7.2517, lng: 80.4517 },
  'Balangoda': { lat: 6.6516, lng: 80.6979 }
};

export default function RouteMap({ route, buses = [], className = "" }: RouteMapProps) {
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: 7.8731, lng: 80.7718 }); // Center of Sri Lanka
  const [markers, setMarkers] = useState<Array<{
    position: { lat: number; lng: number };
    title: string;
    icon?: string;
  }>>([]);
  const [routePath, setRoutePath] = useState<Array<{ lat: number; lng: number }>>([]);

  useEffect(() => {
    const generateRouteData = () => {
      // Get coordinates for start and end points
      const startCoords = sriLankanCoordinates[route.startPoint] || { lat: 6.9271, lng: 79.8612 };
      const endCoords = sriLankanCoordinates[route.endPoint] || { lat: 7.2906, lng: 80.6337 };
      
      // Calculate center point between start and end
      const centerLat = (startCoords.lat + endCoords.lat) / 2;
      const centerLng = (startCoords.lng + endCoords.lng) / 2;
      setMapCenter({ lat: centerLat, lng: centerLng });

      // Create markers for start, end, and intermediate stops
      const routeMarkers = [
        {
          position: startCoords,
          title: `${route.startPoint} (Start)`,
          icon: '/icons/bus-start.png'
        }
      ];

      // Add intermediate stops
      if (route.intermediateStops) {
        route.intermediateStops.forEach((stop, index) => {
          const coords = sriLankanCoordinates[stop.name] || {
            // Generate approximate coordinates between start and end
            lat: startCoords.lat + ((endCoords.lat - startCoords.lat) * (index + 1) / (route.intermediateStops!.length + 1)),
            lng: startCoords.lng + ((endCoords.lng - startCoords.lng) * (index + 1) / (route.intermediateStops!.length + 1))
          };
          
          routeMarkers.push({
            position: coords,
            title: stop.name,
            icon: '/icons/bus-stop.png'
          });
        });
      }

      routeMarkers.push({
        position: endCoords,
        title: `${route.endPoint} (End)`,
        icon: '/icons/bus-end.png'
      });

      setMarkers(routeMarkers);

      // Create route path
      const path = [startCoords];
      
      if (route.intermediateStops) {
        route.intermediateStops.forEach((stop, index) => {
          const coords = sriLankanCoordinates[stop.name] || {
            lat: startCoords.lat + ((endCoords.lat - startCoords.lat) * (index + 1) / (route.intermediateStops!.length + 1)),
            lng: startCoords.lng + ((endCoords.lng - startCoords.lng) * (index + 1) / (route.intermediateStops!.length + 1))
          };
          path.push(coords);
        });
      }
      
      path.push(endCoords);
      setRoutePath(path);
    };

    generateRouteData();
  }, [route]);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Route Information Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-blue-900 dark:to-indigo-800 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 flex items-center">
            <MapPin className="h-6 w-6 mr-2" />
            Route Map: {route.name}
          </h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-blue-700 dark:text-blue-300">
              <Navigation className="h-4 w-4 mr-1" />
              {route.distance} km
            </div>
            {buses.length > 0 && (
              <div className="flex items-center text-blue-700 dark:text-blue-300">
                <Bus className="h-4 w-4 mr-1" />
                {buses.length} buses
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-blue-700 dark:text-blue-300">
          <div>
            <span className="font-medium">From:</span> {route.startPoint}
          </div>
          <div className="mx-4 flex-1 border-t-2 border-dashed border-blue-300 dark:border-blue-600"></div>
          <div>
            <span className="font-medium">To:</span> {route.endPoint}
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-200 dark:border-gray-700">
        <GoogleMap
          center={mapCenter}
          zoom={9}
          className="w-full h-96 md:h-[500px]"
          markers={markers}
          route={routePath}
          onMapLoad={() => {}} // Empty callback to satisfy interface
          routeInfo={{
            name: route.name,
            startPoint: route.startPoint,
            endPoint: route.endPoint,
            distance: route.distance
          }}
        />
      </div>

      {/* Bus Information */}
      {buses.length > 0 && (
        <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 border-2 border-gray-200 dark:border-gray-700">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Bus className="h-5 w-5 mr-2" />
            Buses on this Route ({buses.length})
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {buses.map((bus) => (
              <div
                key={bus.id}
                className={`p-3 rounded-lg border-2 ${
                  bus.type === 'CTB'
                    ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-700'
                    : bus.isAC
                    ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-700'
                    : 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-700'
                }`}
              >
                <div className="text-sm font-bold text-gray-900 dark:text-white">
                  {bus.busNumber}
                </div>
                <div className="flex gap-1 mt-1">
                  <span className={`px-2 py-1 text-xs font-bold rounded ${
                    bus.type === 'CTB' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
                  }`}>
                    {bus.type}
                  </span>
                  {bus.isAC && (
                    <span className="px-2 py-1 text-xs font-bold rounded bg-green-500 text-white">
                      AC
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Map Legend */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        <h5 className="font-bold text-gray-900 dark:text-white mb-3">Map Legend</h5>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-gray-700 dark:text-gray-300">Start Point</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span className="text-gray-700 dark:text-gray-300">End Point</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-gray-700 dark:text-gray-300">Bus Stops</span>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-1 bg-red-500 mr-2"></div>
            <span className="text-gray-700 dark:text-gray-300">Route Path</span>
          </div>
        </div>
      </div>
    </div>
  );
}