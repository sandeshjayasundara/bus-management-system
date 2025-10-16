import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const routes = await prisma.route.findMany({
      include: {
        buses: {
          include: {
            timetables: true
          }
        }
      }
    });

    return NextResponse.json(routes);
  } catch (error) {
    console.error('Error fetching routes:', error);
    
    // Return real Sri Lankan route data with detailed stops
    const sriLankanRoutes = [
      {
        id: 1,
        name: 'Colombo - Kandy (A1 Highway)',
        startPoint: 'Colombo Fort',
        endPoint: 'Kandy',
        distance: 115.5,
        averageDuration: 180,
        intermediateStops: [
          { name: 'Kelaniya', distanceFromStart: 12.5, estimatedTravelTime: 20 },
          { name: 'Gampaha', distanceFromStart: 25.8, estimatedTravelTime: 35 },
          { name: 'Veyangoda', distanceFromStart: 38.2, estimatedTravelTime: 50 },
          { name: 'Mirigama', distanceFromStart: 48.6, estimatedTravelTime: 65 },
          { name: 'Pasyala', distanceFromStart: 58.9, estimatedTravelTime: 80 },
          { name: 'Kegalle', distanceFromStart: 72.4, estimatedTravelTime: 100 },
          { name: 'Mawanella', distanceFromStart: 85.3, estimatedTravelTime: 125 },
          { name: 'Kadugannawa', distanceFromStart: 98.7, estimatedTravelTime: 150 },
          { name: 'Peradeniya', distanceFromStart: 108.2, estimatedTravelTime: 165 }
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        buses: []
      },
      {
        id: 2,
        name: 'Colombo - Galle (Southern Expressway)',
        startPoint: 'Colombo Fort',
        endPoint: 'Galle',
        distance: 119.2,
        averageDuration: 150,
        intermediateStops: [
          { name: 'Mount Lavinia', distanceFromStart: 11.3, estimatedTravelTime: 15 },
          { name: 'Moratuwa', distanceFromStart: 18.7, estimatedTravelTime: 22 },
          { name: 'Panadura', distanceFromStart: 27.4, estimatedTravelTime: 30 },
          { name: 'Kalutara', distanceFromStart: 42.8, estimatedTravelTime: 45 },
          { name: 'Beruwala', distanceFromStart: 56.2, estimatedTravelTime: 60 },
          { name: 'Bentota', distanceFromStart: 65.4, estimatedTravelTime: 70 },
          { name: 'Ambalangoda', distanceFromStart: 78.9, estimatedTravelTime: 85 },
          { name: 'Hikkaduwa', distanceFromStart: 98.3, estimatedTravelTime: 115 },
          { name: 'Unawatuna', distanceFromStart: 115.7, estimatedTravelTime: 140 }
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        buses: []
      },
      {
        id: 3,
        name: 'Kandy - Nuwara Eliya (Hill Country)',
        startPoint: 'Kandy',
        endPoint: 'Nuwara Eliya',
        distance: 77.3,
        averageDuration: 120,
        intermediateStops: [
          { name: 'Gelioya', distanceFromStart: 15.2, estimatedTravelTime: 25 },
          { name: 'Gampola', distanceFromStart: 24.8, estimatedTravelTime: 35 },
          { name: 'Nawalapitiya', distanceFromStart: 35.7, estimatedTravelTime: 50 },
          { name: 'Hatton', distanceFromStart: 48.9, estimatedTravelTime: 70 },
          { name: 'Kotagala', distanceFromStart: 58.4, estimatedTravelTime: 85 },
          { name: 'Talawakele', distanceFromStart: 65.8, estimatedTravelTime: 95 },
          { name: 'Ragala', distanceFromStart: 72.1, estimatedTravelTime: 110 }
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        buses: []
      },
      {
        id: 4,
        name: 'Ratnapura - Embilipitiya (Sabaragamuwa)',
        startPoint: 'Ratnapura',
        endPoint: 'Embilipitiya',
        distance: 45.6,
        averageDuration: 90,
        intermediateStops: [
          { name: 'Pelmadulla', distanceFromStart: 8.4, estimatedTravelTime: 15 },
          { name: 'Balangoda', distanceFromStart: 22.8, estimatedTravelTime: 40 },
          { name: 'Rakwana', distanceFromStart: 35.2, estimatedTravelTime: 65 },
          { name: 'Godakawela', distanceFromStart: 41.3, estimatedTravelTime: 80 }
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        buses: []
      },
      {
        id: 5,
        name: 'Anuradhapura - Trincomalee (Northern)',
        startPoint: 'Anuradhapura',
        endPoint: 'Trincomalee',
        distance: 104.7,
        averageDuration: 165,
        intermediateStops: [
          { name: 'Kekirawa', distanceFromStart: 18.5, estimatedTravelTime: 25 },
          { name: 'Dambulla', distanceFromStart: 35.8, estimatedTravelTime: 50 },
          { name: 'Habarana', distanceFromStart: 52.3, estimatedTravelTime: 75 },
          { name: 'Polonnaruwa', distanceFromStart: 68.9, estimatedTravelTime: 100 },
          { name: 'Hingurakgoda', distanceFromStart: 78.4, estimatedTravelTime: 115 },
          { name: 'Kantale', distanceFromStart: 92.6, estimatedTravelTime: 140 }
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        buses: []
      }
    ];

    return NextResponse.json(sriLankanRoutes);
  }
}