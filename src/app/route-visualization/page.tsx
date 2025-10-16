'use client';

import React, { useState } from 'react';
import { Bus, Map, Navigation, Clock, Users } from 'lucide-react';
import CustomRouteMap from '@/components/CustomRouteMap';
import { sampleRoutes, getRoutesByType } from '@/data/sampleRoutes';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function RouteVisualization() {
  const [selectedRoute, setSelectedRoute] = useState(sampleRoutes[0]);
  const [selectedBusType, setSelectedBusType] = useState<'All' | 'CTB' | 'AC' | 'Semi-Luxury' | 'Highway'>('All');

  const filteredRoutes = selectedBusType === 'All' 
    ? sampleRoutes 
    : getRoutesByType(selectedBusType);

  const busTypeColors = {
    CTB: 'bg-red-500 text-white',
    AC: 'bg-green-500 text-white',
    'Semi-Luxury': 'bg-blue-500 text-white',
    Highway: 'bg-purple-500 text-white'
  };

  const busTypeStats = {
    CTB: sampleRoutes.filter(r => r.busType === 'CTB').length,
    AC: sampleRoutes.filter(r => r.busType === 'AC').length,
    'Semi-Luxury': sampleRoutes.filter(r => r.busType === 'Semi-Luxury').length,
    Highway: sampleRoutes.filter(r => r.busType === 'Highway').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Map className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Sri Lankan Bus Route Visualization
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-red-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">CTB Routes</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{busTypeStats.CTB}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">AC Routes</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{busTypeStats.AC}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Semi-Luxury</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{busTypeStats['Semi-Luxury']}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Highway</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{busTypeStats.Highway}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Route Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Select Route
              </h3>
              
              {/* Bus Type Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Filter by Bus Type
                </label>
                <select
                  value={selectedBusType}
                  onChange={(e) => setSelectedBusType(e.target.value as any)}
                  className="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="CTB">CTB</option>
                  <option value="AC">AC</option>
                  <option value="Semi-Luxury">Semi-Luxury</option>
                  <option value="Highway">Highway</option>
                </select>
              </div>

              {/* Route List */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredRoutes.map((route) => (
                  <button
                    key={route.routeNumber}
                    onClick={() => setSelectedRoute(route)}
                    className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedRoute.routeNumber === route.routeNumber
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Route {route.routeNumber}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${busTypeColors[route.busType]}`}>
                        {route.busType}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {route.routeName}
                    </p>
                    <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                      <Navigation className="h-3 w-3 mr-1" />
                      {route.stops.length} stops
                      <Clock className="h-3 w-3 ml-3 mr-1" />
                      ~{Math.round(route.stops.length * 3)}min
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Route Visualization */}
          <div className="lg:col-span-2">
            <CustomRouteMap
              routeNumber={selectedRoute.routeNumber}
              routeName={selectedRoute.routeName}
              busType={selectedRoute.busType}
              stops={selectedRoute.stops}
              direction={selectedRoute.direction}
            />
          </div>
        </div>

        {/* Popular Routes */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Popular Routes Overview
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleRoutes.slice(0, 3).map((route) => (
              <div
                key={route.routeNumber}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Route {route.routeNumber}
                    </h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${busTypeColors[route.busType]}`}>
                      {route.busType}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {route.routeName}
                  </p>
                  
                  {/* Mini Route Visualization */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <svg viewBox="0 0 300 100" className="w-full h-16">
                      {/* Mini route path */}
                      <path
                        d={`M 20 50 L ${280} 50`}
                        stroke={route.busType === 'CTB' ? '#dc2626' : 
                               route.busType === 'AC' ? '#16a34a' : 
                               route.busType === 'Semi-Luxury' ? '#2563eb' : '#7c3aed'}
                        strokeWidth="3"
                        fill="none"
                      />
                      {/* Start and end points */}
                      <circle cx="20" cy="50" r="6" fill="#ef4444" />
                      <circle cx="280" cy="50" r="6" fill="#22c55e" />
                      {/* Intermediate stops */}
                      {route.stops.slice(1, -1).map((_, index) => {
                        const x = 20 + ((280 - 20) / (route.stops.length - 1)) * (index + 1);
                        return (
                          <circle key={index} cx={x} cy="50" r="3" fill="#6b7280" />
                        );
                      })}
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {route.stops.length}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Stops</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        ~{Math.round(route.stops.length * 2.5)}km
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Distance</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        ~{Math.round(route.stops.length * 3)}min
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Duration</div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedRoute(route)}
                    className="w-full mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                  >
                    View Route Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}