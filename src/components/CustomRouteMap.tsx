'use client';

import React from 'react';

interface RouteStop {
  id: string;
  name: string;
  x: number; // SVG coordinate
  y: number; // SVG coordinate
  isTerminal?: boolean;
}

interface CustomRouteMapProps {
  routeNumber: string;
  routeName: string;
  busType: 'CTB' | 'AC' | 'Semi-Luxury' | 'Highway';
  stops: RouteStop[];
  direction?: 'up' | 'down';
}

export default function CustomRouteMap({ 
  routeNumber, 
  routeName, 
  busType, 
  stops, 
  direction = 'up' 
}: CustomRouteMapProps) {
  // Color scheme based on bus type
  const getRouteColors = () => {
    switch (busType) {
      case 'CTB':
        return {
          primary: '#dc2626', // red-600
          secondary: '#fef2f2', // red-50
          accent: '#991b1b' // red-800
        };
      case 'AC':
        return {
          primary: '#16a34a', // green-600
          secondary: '#f0fdf4', // green-50
          accent: '#15803d' // green-700
        };
      case 'Semi-Luxury':
        return {
          primary: '#2563eb', // blue-600
          secondary: '#eff6ff', // blue-50
          accent: '#1d4ed8' // blue-700
        };
      case 'Highway':
        return {
          primary: '#7c3aed', // violet-600
          secondary: '#f5f3ff', // violet-50
          accent: '#6d28d9' // violet-700
        };
      default:
        return {
          primary: '#6b7280', // gray-500
          secondary: '#f9fafb', // gray-50
          accent: '#4b5563' // gray-600
        };
    }
  };

  const colors = getRouteColors();

  // Generate SVG path from stops
  const generatePath = () => {
    if (stops.length < 2) return '';
    
    let path = `M ${stops[0].x} ${stops[0].y}`;
    for (let i = 1; i < stops.length; i++) {
      path += ` L ${stops[i].x} ${stops[i].y}`;
    }
    return path;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      {/* Route Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Route {routeNumber}
          </h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium text-white`}
                style={{ backgroundColor: colors.primary }}>
            {busType}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-300">{routeName}</p>
        {direction && (
          <div className="flex items-center mt-2">
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">Direction:</span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              direction === 'up' 
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                : 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
            }`}>
              {direction === 'up' ? '↑ Up Route' : '↓ Down Route'}
            </span>
          </div>
        )}
      </div>

      {/* SVG Route Map */}
      <div className="border rounded-lg overflow-hidden" style={{ backgroundColor: colors.secondary }}>
        <svg 
          viewBox="0 0 800 600" 
          className="w-full h-80"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path 
                d="M 40 0 L 0 0 0 40" 
                fill="none" 
                stroke="#e5e7eb" 
                strokeWidth="1"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Route path */}
          {stops.length > 1 && (
            <path
              d={generatePath()}
              stroke={colors.primary}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            />
          )}

          {/* Bus stops */}
          {stops.map((stop, index) => (
            <g key={stop.id}>
              {/* Stop circle */}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={stop.isTerminal ? "12" : "8"}
                fill={stop.isTerminal ? colors.accent : colors.primary}
                stroke="white"
                strokeWidth="2"
                className="drop-shadow-sm"
              />
              
              {/* Stop number */}
              <text
                x={stop.x}
                y={stop.y + 3}
                textAnchor="middle"
                fontSize="10"
                fill="white"
                fontWeight="bold"
              >
                {index + 1}
              </text>

              {/* Stop label */}
              <text
                x={stop.x}
                y={stop.y - 20}
                textAnchor="middle"
                fontSize="12"
                fill={colors.accent}
                fontWeight="500"
                className="pointer-events-none"
              >
                {stop.name}
              </text>
            </g>
          ))}

          {/* Direction arrow */}
          {stops.length > 1 && (
            <g>
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon
                    points="0 0, 10 3.5, 0 7"
                    fill={colors.primary}
                  />
                </marker>
              </defs>
              <path
                d={generatePath()}
                stroke="transparent"
                strokeWidth="4"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Route Statistics */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold" style={{ color: colors.primary }}>
            {stops.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Stops</div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold" style={{ color: colors.primary }}>
            {stops.filter(stop => stop.isTerminal).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Terminals</div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold" style={{ color: colors.primary }}>
            ~{Math.round(stops.length * 2.5)}km
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Est. Distance</div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold" style={{ color: colors.primary }}>
            ~{Math.round(stops.length * 3)}min
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Est. Duration</div>
        </div>
      </div>

      {/* Stop List */}
      <div className="mt-6">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Route Stops
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {stops.map((stop, index) => (
            <div 
              key={stop.id}
              className="flex items-center p-2 rounded-lg bg-gray-50 dark:bg-gray-700"
            >
              <div 
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3"
                style={{ backgroundColor: stop.isTerminal ? colors.accent : colors.primary }}
              >
                {index + 1}
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {stop.name}
                {stop.isTerminal && (
                  <span className="ml-2 text-xs px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded">
                    Terminal
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}