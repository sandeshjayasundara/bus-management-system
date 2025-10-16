
'use client';

import { useState, useEffect } from 'react';
import { Bus, MapPin, Clock } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Route } from '@/types';

export default function Home() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await fetch('/api/routes');
      if (response.ok) {
        const data = await response.json();
        setRoutes(Array.isArray(data) ? data : []);
      } else {
        // Fallback to mock data if API fails
        setRoutes([
          { id: 1, name: 'Colombo - Kandy', startPoint: 'Colombo', endPoint: 'Kandy', distance: 115, averageDuration: 180, createdAt: new Date(), updatedAt: new Date() },
          { id: 2, name: 'Colombo - Galle', startPoint: 'Colombo', endPoint: 'Galle', distance: 119, averageDuration: 150, createdAt: new Date(), updatedAt: new Date() },
          { id: 3, name: 'Kandy - Nuwara Eliya', startPoint: 'Kandy', endPoint: 'Nuwara Eliya', distance: 77, averageDuration: 120, createdAt: new Date(), updatedAt: new Date() },
          { id: 4, name: 'Ratnapura - Embilipitiya', startPoint: 'Ratnapura', endPoint: 'Embilipitiya', distance: 45, averageDuration: 90, createdAt: new Date(), updatedAt: new Date() },
          { id: 5, name: 'Anuradhapura - Trincomalee', startPoint: 'Anuradhapura', endPoint: 'Trincomalee', distance: 104, averageDuration: 165, createdAt: new Date(), updatedAt: new Date() },
        ]);
      }
    } catch (error) {
      console.error('Error fetching routes:', error);
      // Fallback to mock data if API fails
      setRoutes([
        { id: 1, name: 'Colombo - Kandy', startPoint: 'Colombo', endPoint: 'Kandy', distance: 115, averageDuration: 180, createdAt: new Date(), updatedAt: new Date() },
        { id: 2, name: 'Colombo - Galle', startPoint: 'Colombo', endPoint: 'Galle', distance: 119, averageDuration: 150, createdAt: new Date(), updatedAt: new Date() },
        { id: 3, name: 'Kandy - Nuwara Eliya', startPoint: 'Kandy', endPoint: 'Nuwara Eliya', distance: 77, averageDuration: 120, createdAt: new Date(), updatedAt: new Date() },
        { id: 4, name: 'Ratnapura - Embilipitiya', startPoint: 'Ratnapura', endPoint: 'Embilipitiya', distance: 45, averageDuration: 90, createdAt: new Date(), updatedAt: new Date() },
        { id: 5, name: 'Anuradhapura - Trincomalee', startPoint: 'Anuradhapura', endPoint: 'Trincomalee', distance: 104, averageDuration: 165, createdAt: new Date(), updatedAt: new Date() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (selectedRoute) {
      window.location.href = `/routes/${selectedRoute}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Bus Time Management
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.location.href = '/route-visualization'}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Route Maps
              </button>
              <button
                onClick={() => window.location.href = '/admin/login'}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                Admin Login
              </button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Your Bus Schedule
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Get real-time bus information for Sri Lankan public transport
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="route" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Route
              </label>
              <select
                id="route"
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                disabled={loading}
              >
                <option value="">Select a route...</option>
                {(routes || []).map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.name} ({route.startPoint} - {route.endPoint})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                disabled={!selectedRoute}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Search Buses
              </button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 rounded-xl shadow-lg p-6 text-center border-2 border-red-200 dark:border-red-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <MapPin className="h-12 w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-900 dark:text-red-100 mb-2">
              CTB Routes
            </h3>
            <p className="text-red-700 dark:text-red-300">
              Government bus routes with comprehensive coverage across Sri Lanka
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-xl shadow-lg p-6 text-center border-2 border-green-200 dark:border-green-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <Clock className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-green-900 dark:text-green-100 mb-2">
              AC Buses
            </h3>
            <p className="text-green-700 dark:text-green-300">
              Air-conditioned buses for comfortable travel with premium features
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl shadow-lg p-6 text-center border-2 border-blue-200 dark:border-blue-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <Bus className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">
              Private Buses
            </h3>
            <p className="text-blue-700 dark:text-blue-300">
              Private operator buses with flexible schedules and routes
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
