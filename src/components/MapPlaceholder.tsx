'use client';

import { MapPin, ExternalLink } from 'lucide-react';

interface MapPlaceholderProps {
  className?: string;
  route?: {
    name: string;
    startPoint: string;
    endPoint: string;
    distance: number;
  };
}

export default function MapPlaceholder({ className = "w-full h-96", route }: MapPlaceholderProps) {
  return (
    <div className={`${className} bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600`}>
      <div className="text-center p-8 max-w-md">
        <MapPin className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-2">
          Interactive Map Available
        </h3>
        {route && (
          <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">{route.name}</h4>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between items-center">
                <span>{route.startPoint}</span>
                <span className="text-xs">→</span>
                <span>{route.endPoint}</span>
              </div>
              <div className="text-center mt-1">
                <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {route.distance} km
                </span>
              </div>
            </div>
          </div>
        )}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          To see the interactive route map, add your Google Maps API key to the environment configuration.
        </p>
        <div className="space-y-2 text-xs text-gray-500 dark:text-gray-500">
          <p>1. Get an API key from Google Cloud Console</p>
          <p>2. Enable Maps JavaScript API</p>
          <p>3. Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local</p>
        </div>
        <a
          href="https://console.cloud.google.com/apis/credentials"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Get API Key
        </a>
      </div>
    </div>
  );
}