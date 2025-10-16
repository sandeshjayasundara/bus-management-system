'use client';

import { useEffect, useRef, useState } from 'react';
import { loadGoogleMapsAPI } from '@/utils/googleMapsLoader';
import MapPlaceholder from './MapPlaceholder';

interface GoogleMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  className?: string;
  markers?: Array<{
    position: { lat: number; lng: number };
    title: string;
    icon?: string;
    color?: string;
  }>;
  route?: Array<{ lat: number; lng: number }>;
  onMapLoad?: (map: google.maps.Map) => void;
  routeInfo?: {
    name: string;
    startPoint: string;
    endPoint: string;
    distance: number;
  };
}

export default function GoogleMap({ 
  center, 
  zoom = 10, 
  className = "w-full h-96",
  markers = [],
  route = [],
  onMapLoad,
  routeInfo 
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [, setMapInstance] = useState<google.maps.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initMap = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Load Google Maps using singleton loader
        await loadGoogleMapsAPI();

        if (!mapRef.current) return;

        const map = new window.google.maps.Map(mapRef.current, {
          center,
          zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          styles: [
            {
              featureType: 'transit.line',
              elementType: 'geometry',
              stylers: [{ color: '#e74c3c' }]
            },
            {
              featureType: 'transit.station.bus',
              elementType: 'geometry',
              stylers: [{ color: '#3498db' }]
            }
          ]
        });

        setMapInstance(map);

        // Add markers
        markers.forEach((markerData) => {
          const marker = new window.google.maps.Marker({
            position: markerData.position,
            map: map,
            title: markerData.title,
            icon: markerData.icon ? {
              url: markerData.icon,
              scaledSize: new window.google.maps.Size(40, 40)
            } : undefined
          });

          // Add info window
          const infoWindow = new window.google.maps.InfoWindow({
            content: `<div class="font-medium">${markerData.title}</div>`
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });
        });

        // Draw route if provided
        if (route.length > 1) {
          const routePath = new window.google.maps.Polyline({
            path: route,
            geodesic: true,
            strokeColor: '#e74c3c',
            strokeOpacity: 1.0,
            strokeWeight: 4
          });

          routePath.setMap(map);

          // Fit map to route bounds
          const bounds = new window.google.maps.LatLngBounds();
          route.forEach(point => bounds.extend(point));
          map.fitBounds(bounds);
        }

        if (onMapLoad) {
          onMapLoad(map);
        }

        setIsLoading(false);
      } catch (err) {
        console.error('Error loading Google Maps:', err);
        setError('Failed to load Google Maps. Please check your API key.');
        setIsLoading(false);
      }
    };

    initMap();
  }, [center, zoom, markers, route, onMapLoad]);

  if (error) {
    // If it's an API key error, show a helpful placeholder instead of error
    if (error.includes('API key')) {
      return <MapPlaceholder className={className} route={routeInfo} />;
    }
    
    return (
      <div className={`${className} bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600`}>
        <div className="text-center p-6">
          <div className="text-red-600 dark:text-red-400 mb-2">⚠️ Map Error</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{error}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            Please check your Google Maps configuration
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`${className} bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div ref={mapRef} className="w-full h-full rounded-lg" />
    </div>
  );
}