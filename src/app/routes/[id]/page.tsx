'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Bus, Clock, MapPin, ArrowLeft, ArrowRight, Wind, Thermometer } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import CustomRouteMap from '@/components/CustomRouteMap';
import { getRouteByNumber, sampleRoutes } from '@/data/sampleRoutes';
import { BusWithTimetables, Route, Timetable, Direction } from '@/types';

export default function RouteDetails() {
  const params = useParams();
  const routeId = params.id as string;
  const [buses, setBuses] = useState<BusWithTimetables[]>([]);
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState<Route | null>(null);
  const [selectedDirection, setSelectedDirection] = useState<Direction>(Direction.FORWARD);

  useEffect(() => {
    const fetchBusesAsync = async () => {
      try {
        const response = await fetch(`/api/routes/${routeId}/buses`);
        const data = await response.json();
        setBuses(data);
        if (data.length > 0) {
          setRoute(data[0].route);
        }
      } catch (error) {
        console.error('Error fetching buses:', error);
      } finally {
        setLoading(false);
      }
    };

    if (routeId) {
      fetchBusesAsync();
    }
  }, [routeId]);

  const getNextBus = (timetables: Timetable[]) => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    // Filter timetables by selected direction
    const directionTimetables = timetables.filter(t => t.direction === selectedDirection);
    const nextBus = directionTimetables.find(t => t.departureTime > currentTime);
    return nextBus || directionTimetables[0]; // Return first bus of next day if no more buses today
  };

  const getDirectionBuses = () => {
    return buses.filter(bus => 
      bus.timetables.some(timetable => timetable.direction === selectedDirection)
    );
  };

  const getRouteStops = () => {
    if (!route || !route.intermediateStops) return [];
    
    const stops = [
      { name: route.startPoint, distanceFromStart: 0, estimatedTravelTime: 0 },
      ...route.intermediateStops,
      { name: route.endPoint, distanceFromStart: route.distance, estimatedTravelTime: route.averageDuration }
    ];

    // Reverse stops for reverse direction
    return selectedDirection === Direction.REVERSE ? [...stops].reverse() : stops;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-300">Loading...</div>
      </div>
    );
  }

  const directionBuses = getDirectionBuses();
  const routeStops = getRouteStops();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => window.history.back()}
                className="mr-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
              <Bus className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                {route ? `${route.name} Route` : 'Route Details'}
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {route && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Route Information
                </h2>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">
                      {selectedDirection === Direction.FORWARD 
                        ? `${route.startPoint} → ${route.endPoint}`
                        : `${route.endPoint} → ${route.startPoint}`
                      }
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Average Duration: {route.averageDuration} minutes
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Distance: {route.distance} km
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Route Stops */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Route Stops ({selectedDirection === Direction.FORWARD ? 'Forward' : 'Return'})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {routeStops.map((stop, index) => (
                    <div key={index} className="text-sm text-gray-600 dark:text-gray-300 border-b pb-2">
                      <strong>{stop.name}</strong> 
                      {selectedDirection === Direction.FORWARD 
                        ? ` (${stop.distanceFromStart} km)`
                        : ` (${route.distance - stop.distanceFromStart} km)`
                      }
                      <div className="text-xs text-gray-500">
                        ~{stop.estimatedTravelTime} min from start
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Direction Toggle */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Select Direction
          </h3>
          <div className="flex gap-4">
            <button
              onClick={() => setSelectedDirection(Direction.FORWARD)}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                selectedDirection === Direction.FORWARD
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <ArrowRight className="h-4 w-4 mr-2" />
              Forward: {route?.startPoint} → {route?.endPoint}
            </button>
            <button
              onClick={() => setSelectedDirection(Direction.REVERSE)}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                selectedDirection === Direction.REVERSE
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Return: {route?.endPoint} → {route?.startPoint}
            </button>
          </div>
        </div>

        {/* Route Map */}
        {route && (
          <CustomRouteMap
            routeNumber={route.id.toString()}
            routeName={`${route.startPoint} - ${route.endPoint}`}
            busType={directionBuses.length > 0 && directionBuses[0].type === 'CTB' ? 'CTB' : 
                    directionBuses.some(bus => bus.isAC) ? 'AC' : 'Semi-Luxury'}
            stops={[
              { id: '1', name: route.startPoint, x: 100, y: 100, isTerminal: true },
              ...route.intermediateStops?.map((stop, index) => ({
                id: (index + 2).toString(),
                name: stop.name,
                x: 100 + (index + 1) * 100,
                y: 100 + (index + 1) * 50,
                isTerminal: false
              })) || [],
              { id: 'end', name: route.endPoint, x: 600, y: 400, isTerminal: true }
            ]}
            direction={selectedDirection === Direction.FORWARD ? 'up' : 'down'}
          />
        )}

        {/* Buses Grid */}
        <div className="grid gap-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Available Buses - {selectedDirection === Direction.FORWARD ? 'Forward' : 'Return'} Direction ({directionBuses.length})
          </h3>
          
          {directionBuses.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                No buses found for this direction.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {directionBuses.map((bus) => {
                const nextBus = getNextBus(bus.timetables);
                
                // Determine card color based on bus type and AC status
                const getCardStyle = () => {
                  if (bus.type === 'CTB') {
                    return 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 border-2 border-red-200 dark:border-red-700';
                  } else if (bus.isAC) {
                    return 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-2 border-green-200 dark:border-green-700';
                  } else {
                    return 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-2 border-blue-200 dark:border-blue-700';
                  }
                };
                
                return (
                  <div
                    key={bus.id}
                    className={`${getCardStyle()} rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer`}
                    onClick={() => window.location.href = `/buses/${bus.id}/timetable`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className={`text-lg font-bold ${
                          bus.type === 'CTB' 
                            ? 'text-red-900 dark:text-red-100' 
                            : bus.isAC 
                              ? 'text-green-900 dark:text-green-100'
                              : 'text-blue-900 dark:text-blue-100'
                        }`}>
                          Bus {bus.busNumber}
                        </h4>
                        <div className="flex gap-2 mt-1">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold shadow-md ${
                            bus.type === 'CTB' 
                              ? 'bg-red-500 text-white'
                              : 'bg-blue-500 text-white'
                          }`}>
                            {bus.type}
                          </span>
                          {bus.isAC && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-500 text-white shadow-md">
                              <Wind className="h-3 w-3 mr-1" />
                              AC
                            </span>
                          )}
                          {!bus.isAC && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white shadow-md">
                              <Thermometer className="h-3 w-3 mr-1" />
                              Non-AC
                            </span>
                          )}
                        </div>
                      </div>
                      <Bus className={`h-6 w-6 ${
                        bus.type === 'CTB' 
                          ? 'text-red-600 dark:text-red-400' 
                          : bus.isAC 
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-blue-600 dark:text-blue-400'
                      }`} />
                    </div>
                    
                    {bus.operator && (
                      <p className={`text-sm font-medium mb-2 ${
                        bus.type === 'CTB' 
                          ? 'text-red-700 dark:text-red-300' 
                          : bus.isAC 
                            ? 'text-green-700 dark:text-green-300'
                            : 'text-blue-700 dark:text-blue-300'
                      }`}>
                        Operator: {bus.operator}
                      </p>
                    )}
                    
                    {bus.capacity && (
                      <p className={`text-sm font-medium mb-2 ${
                        bus.type === 'CTB' 
                          ? 'text-red-700 dark:text-red-300' 
                          : bus.isAC 
                            ? 'text-green-700 dark:text-green-300'
                            : 'text-blue-700 dark:text-blue-300'
                      }`}>
                        Capacity: {bus.capacity} passengers
                      </p>
                    )}
                    
                    {nextBus && (
                      <div className={`border-t pt-4 ${
                        bus.type === 'CTB' 
                          ? 'border-red-300 dark:border-red-600' 
                          : bus.isAC 
                            ? 'border-green-300 dark:border-green-600'
                            : 'border-blue-300 dark:border-blue-600'
                      }`}>
                        <p className={`text-sm font-medium mb-1 ${
                          bus.type === 'CTB' 
                            ? 'text-red-700 dark:text-red-300' 
                            : bus.isAC 
                              ? 'text-green-700 dark:text-green-300'
                              : 'text-blue-700 dark:text-blue-300'
                        }`}>
                          Next Departure
                        </p>
                        <p className={`text-lg font-bold ${
                          bus.type === 'CTB' 
                            ? 'text-red-800 dark:text-red-200' 
                            : bus.isAC 
                              ? 'text-green-800 dark:text-green-200'
                              : 'text-blue-800 dark:text-blue-200'
                        }`}>
                          {nextBus.departureTime}
                        </p>
                        <p className={`text-sm ${
                          bus.type === 'CTB' 
                            ? 'text-red-600 dark:text-red-400' 
                            : bus.isAC 
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-blue-600 dark:text-blue-400'
                        }`}>
                          Arrival: {nextBus.arrivalTime}
                        </p>
                      </div>
                    )}
                    
                    <div className="mt-4">
                      <p className={`text-sm font-medium ${
                        bus.type === 'CTB' 
                          ? 'text-red-700 dark:text-red-300' 
                          : bus.isAC 
                            ? 'text-green-700 dark:text-green-300'
                            : 'text-blue-700 dark:text-blue-300'
                      }`}>
                        {bus.timetables.filter(t => t.direction === selectedDirection).length} departures today
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}