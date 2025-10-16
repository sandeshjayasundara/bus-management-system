'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Bus, Clock, MapPin, ArrowLeft, Navigation } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BusWithTimetables, StopTime } from '@/types';

export default function BusTimetable() {
  const params = useParams();
  const busId = params.id as string;
  const [bus, setBus] = useState<BusWithTimetables | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimetable, setSelectedTimetable] = useState(0);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const response = await fetch(`/api/buses/${busId}/timetable`);
        const data = await response.json();
        setBus(data);
      } catch (error) {
        console.error('Error fetching timetable:', error);
      } finally {
        setLoading(false);
      }
    };

    if (busId) {
      fetchTimetable();
    }
  }, [busId]);

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const getNextStop = (stopTimes: StopTime[]) => {
    const currentTime = getCurrentTime();
    return stopTimes.find(stop => stop.departureTime > currentTime) || stopTimes[0];
  };

  const isCurrentStop = (stop: StopTime, stopTimes: StopTime[]) => {
    const nextStop = getNextStop(stopTimes);
    return stop === nextStop;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-300">Loading timetable...</div>
      </div>
    );
  }

  if (!bus || !bus.timetables || bus.timetables.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-300">No timetable found for this bus.</div>
      </div>
    );
  }

  const currentTimetable = bus.timetables[selectedTimetable];

  // Determine color scheme based on bus type and AC status
  const getColorScheme = () => {
    if (bus.type === 'CTB') {
      return {
        gradient: 'from-red-50 to-red-100 dark:from-red-900 dark:to-red-800',
        border: 'border-red-200 dark:border-red-700',
        text: 'text-red-900 dark:text-red-100',
        subtext: 'text-red-700 dark:text-red-300',
        accent: 'text-red-600 dark:text-red-400',
        button: 'bg-red-600 hover:bg-red-700',
        badge: 'bg-red-500'
      };
    } else if (bus.isAC) {
      return {
        gradient: 'from-green-50 to-green-100 dark:from-green-900 dark:to-green-800',
        border: 'border-green-200 dark:border-green-700',
        text: 'text-green-900 dark:text-green-100',
        subtext: 'text-green-700 dark:text-green-300',
        accent: 'text-green-600 dark:text-green-400',
        button: 'bg-green-600 hover:bg-green-700',
        badge: 'bg-green-500'
      };
    } else {
      return {
        gradient: 'from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800',
        border: 'border-blue-200 dark:border-blue-700',
        text: 'text-blue-900 dark:text-blue-100',
        subtext: 'text-blue-700 dark:text-blue-300',
        accent: 'text-blue-600 dark:text-blue-400',
        button: 'bg-blue-600 hover:bg-blue-700',
        badge: 'bg-blue-500'
      };
    }
  };

  const colors = getColorScheme();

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
                Bus {bus.busNumber} Timetable
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Bus Information */}
        <div className={`bg-gradient-to-br ${colors.gradient} ${colors.border} border-2 rounded-xl shadow-lg p-6 mb-8`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className={`text-2xl font-bold ${colors.text} mb-4`}>
                Bus Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Bus className={`h-5 w-5 ${colors.accent} mr-2`} />
                  <span className={`${colors.subtext} font-medium`}>
                    {bus.busNumber} ({bus.type})
                  </span>
                  <span className={`ml-2 px-2 py-1 ${colors.badge} text-white text-xs font-bold rounded-full`}>
                    {bus.isAC ? 'AC' : 'Non-AC'}
                  </span>
                </div>
                {bus.operator && (
                  <div className="flex items-center">
                    <span className={`${colors.subtext} font-medium`}>
                      Operator: {bus.operator}
                    </span>
                  </div>
                )}
                {bus.capacity && (
                  <div className="flex items-center">
                    <span className={`${colors.subtext} font-medium`}>
                      Capacity: {bus.capacity} passengers
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h3 className={`text-lg font-bold ${colors.text} mb-3`}>
                Route Information
              </h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <MapPin className={`h-5 w-5 ${colors.accent} mr-2`} />
                  <span className={`${colors.subtext} font-medium`}>
                    {bus.route?.startPoint} → {bus.route?.endPoint}
                  </span>
                </div>
                <div className="flex items-center">
                  <Navigation className={`h-5 w-5 ${colors.accent} mr-2`} />
                  <span className={`${colors.subtext} font-medium`}>
                    {bus.route?.distance ? `${bus.route.distance} km` : 'Distance N/A'} • {bus.route?.averageDuration ? `${bus.route.averageDuration} minutes` : 'Duration N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable Selection */}
        {bus.timetables.length > 1 && (
          <div className={`bg-gradient-to-br ${colors.gradient} ${colors.border} border-2 rounded-xl shadow-lg p-6 mb-8`}>
            <h3 className={`text-lg font-bold ${colors.text} mb-4`}>
              Select Departure Time
            </h3>
            <div className="flex flex-wrap gap-3">
              {bus.timetables.map((timetable, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTimetable(index)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedTimetable === index
                      ? `${colors.button} text-white shadow-lg transform scale-105`
                      : `bg-white dark:bg-gray-700 ${colors.subtext} hover:bg-gray-100 dark:hover:bg-gray-600 shadow-md hover:shadow-lg`
                  }`}
                >
                  Departs: {timetable.departureTime}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Route Timeline */}
        <div className={`bg-gradient-to-br ${colors.gradient} ${colors.border} border-2 rounded-xl shadow-lg p-6`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${colors.text}`}>
              Route Timeline - Departure: {currentTimetable.departureTime}
            </h3>
            <div className={`flex items-center text-sm ${colors.subtext}`}>
              <Clock className="h-4 w-4 mr-1" />
              Current time: {getCurrentTime()}
            </div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className={`absolute left-8 top-0 bottom-0 w-1 ${colors.border.replace('border-', 'bg-')} rounded-full`}></div>
            
            {/* Timeline stops */}
            <div className="space-y-6">
              {(currentTimetable.stopTimes || []).map((stop, index) => {
                const isCurrent = isCurrentStop(stop, currentTimetable.stopTimes || []);
                const isPassed = stop.departureTime < getCurrentTime();
                
                return (
                  <div key={index} className="relative flex items-start">
                    {/* Timeline dot */}
                    <div className={`relative z-10 w-6 h-6 rounded-full border-3 shadow-lg ${
                      isCurrent 
                        ? `${colors.badge} border-white ring-4 ring-opacity-30 ${colors.badge.replace('bg-', 'ring-')}`
                        : isPassed
                        ? 'bg-green-500 border-white ring-2 ring-green-300'
                        : 'bg-white border-gray-400 dark:bg-gray-600 dark:border-gray-500'
                    }`}></div>
                    
                    {/* Stop information */}
                    <div className="ml-6 flex-1">
                      <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border-2 ${
                        isCurrent ? `${colors.border} ring-2 ring-opacity-50 ${colors.badge.replace('bg-', 'ring-')}` : 'border-gray-200 dark:border-gray-600'
                      }`}>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className={`font-bold text-lg ${
                            isCurrent ? colors.text : 'text-gray-900 dark:text-white'
                          }`}>
                            {stop.stopName}
                            {isCurrent && (
                              <span className={`ml-3 px-3 py-1 ${colors.badge} text-white text-xs font-bold rounded-full shadow-md`}>
                                Next Stop
                              </span>
                            )}
                          </h4>
                          <div className="text-right">
                            <div className={`text-sm font-medium ${
                              isCurrent ? colors.subtext : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              {stop.distanceFromStart ? `${stop.distanceFromStart.toFixed(1)} km` : 'Distance N/A'}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6 text-sm">
                          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                            <span className="text-gray-500 dark:text-gray-400 font-medium">Arrival:</span>
                            <span className={`ml-2 font-bold text-lg ${
                              isCurrent ? colors.text : 'text-gray-900 dark:text-white'
                            }`}>
                              {stop.arrivalTime}
                            </span>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                            <span className="text-gray-500 dark:text-gray-400 font-medium">Departure:</span>
                            <span className={`ml-2 font-bold text-lg ${
                              isCurrent ? colors.text : 'text-gray-900 dark:text-white'
                            }`}>
                              {stop.departureTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}