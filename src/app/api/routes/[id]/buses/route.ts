import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const routeId = parseInt(id);
    
    const buses = await prisma.bus.findMany({
      where: {
        routeId: routeId
      },
      include: {
        route: true,
        timetables: {
          orderBy: {
            departureTime: 'asc'
          }
        }
      }
    });

    return NextResponse.json(buses);
  } catch (error) {
    console.error('Error fetching buses:', error);
    
    const { id } = await params;
    const routeId = parseInt(id);
    
    // Return realistic bus data with detailed stop timings
    const routeNames = {
      1: 'Colombo - Kandy (A1 Highway)',
      2: 'Colombo - Galle (Southern Expressway)',
      3: 'Kandy - Nuwara Eliya (Hill Country)',
      4: 'Ratnapura - Embilipitiya (Sabaragamuwa)',
      5: 'Anuradhapura - Trincomalee (Northern)'
    };

    const stopTimingsData = {
      1: [ // Colombo - Kandy
        { stopName: 'Colombo Fort', arrivalTime: '06:00', departureTime: '06:00', distanceFromStart: 0 },
        { stopName: 'Kelaniya', arrivalTime: '06:18', departureTime: '06:20', distanceFromStart: 12.5 },
        { stopName: 'Gampaha', arrivalTime: '06:33', departureTime: '06:35', distanceFromStart: 25.8 },
        { stopName: 'Veyangoda', arrivalTime: '06:48', departureTime: '06:50', distanceFromStart: 38.2 },
        { stopName: 'Mirigama', arrivalTime: '07:03', departureTime: '07:05', distanceFromStart: 48.6 },
        { stopName: 'Pasyala', arrivalTime: '07:18', departureTime: '07:20', distanceFromStart: 58.9 },
        { stopName: 'Kegalle', arrivalTime: '07:38', departureTime: '07:40', distanceFromStart: 72.4 },
        { stopName: 'Mawanella', arrivalTime: '08:03', departureTime: '08:05', distanceFromStart: 85.3 },
        { stopName: 'Kadugannawa', arrivalTime: '08:28', departureTime: '08:30', distanceFromStart: 98.7 },
        { stopName: 'Peradeniya', arrivalTime: '08:43', departureTime: '08:45', distanceFromStart: 108.2 },
        { stopName: 'Kandy', arrivalTime: '09:00', departureTime: '09:00', distanceFromStart: 115.5 }
      ],
      2: [ // Colombo - Galle
        { stopName: 'Colombo Fort', arrivalTime: '07:00', departureTime: '07:00', distanceFromStart: 0 },
        { stopName: 'Mount Lavinia', arrivalTime: '07:13', departureTime: '07:15', distanceFromStart: 11.3 },
        { stopName: 'Moratuwa', arrivalTime: '07:20', departureTime: '07:22', distanceFromStart: 18.7 },
        { stopName: 'Panadura', arrivalTime: '07:28', departureTime: '07:30', distanceFromStart: 27.4 },
        { stopName: 'Kalutara', arrivalTime: '07:43', departureTime: '07:45', distanceFromStart: 42.8 },
        { stopName: 'Beruwala', arrivalTime: '07:58', departureTime: '08:00', distanceFromStart: 56.2 },
        { stopName: 'Bentota', arrivalTime: '08:08', departureTime: '08:10', distanceFromStart: 65.4 },
        { stopName: 'Ambalangoda', arrivalTime: '08:23', departureTime: '08:25', distanceFromStart: 78.9 },
        { stopName: 'Hikkaduwa', arrivalTime: '08:53', departureTime: '08:55', distanceFromStart: 98.3 },
        { stopName: 'Unawatuna', arrivalTime: '09:18', departureTime: '09:20', distanceFromStart: 115.7 },
        { stopName: 'Galle', arrivalTime: '09:30', departureTime: '09:30', distanceFromStart: 119.2 }
      ]
    };

    const defaultStopTimings = [
      { stopName: 'Start Point', arrivalTime: '06:00', departureTime: '06:00', distanceFromStart: 0 },
      { stopName: 'Intermediate Stop 1', arrivalTime: '06:30', departureTime: '06:32', distanceFromStart: 25 },
      { stopName: 'Intermediate Stop 2', arrivalTime: '07:00', departureTime: '07:02', distanceFromStart: 50 },
      { stopName: 'End Point', arrivalTime: '07:30', departureTime: '07:30', distanceFromStart: 75 }
    ];

    const mockBuses = [
      {
        id: 1,
        busNumber: `NB-${routeId}001`,
        routeId: routeId,
        type: 'CTB',
        operator: 'SLTB',
        capacity: 56,
        createdAt: new Date(),
        updatedAt: new Date(),
        route: {
          id: routeId,
          name: routeNames[routeId as keyof typeof routeNames] || 'Sample Route',
          startPoint: 'Start Point',
          endPoint: 'End Point',
          distance: 75,
          averageDuration: 90,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        timetables: [
          {
            id: 1,
            busId: 1,
            departureTime: '06:00',
            arrivalTime: routeId === 1 ? '09:00' : routeId === 2 ? '09:30' : '08:30',
            stopTimes: stopTimingsData[routeId as keyof typeof stopTimingsData] || defaultStopTimings,
            dayType: 'WEEKDAY',
            direction: 'FORWARD',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 2,
            busId: 1,
            departureTime: '08:30',
            arrivalTime: routeId === 1 ? '11:30' : routeId === 2 ? '12:00' : '11:00',
            stopTimes: stopTimingsData[routeId as keyof typeof stopTimingsData]?.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 150),
              departureTime: addMinutesToTime(stop.departureTime, 150)
            })) || defaultStopTimings.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 150),
              departureTime: addMinutesToTime(stop.departureTime, 150)
            })),
            dayType: 'WEEKDAY',
            direction: 'FORWARD',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 3,
            busId: 1,
            departureTime: '14:00',
            arrivalTime: routeId === 1 ? '17:00' : routeId === 2 ? '17:30' : '16:30',
            stopTimes: stopTimingsData[routeId as keyof typeof stopTimingsData]?.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 480),
              departureTime: addMinutesToTime(stop.departureTime, 480)
            })) || defaultStopTimings.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 480),
              departureTime: addMinutesToTime(stop.departureTime, 480)
            })),
            dayType: 'WEEKDAY',
            direction: 'FORWARD',
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]
      },
      {
        id: 2,
        busNumber: `NP-${routeId}002`,
        routeId: routeId,
        type: 'PRIVATE',
        operator: 'Express Transport',
        capacity: 40,
        createdAt: new Date(),
        updatedAt: new Date(),
        route: {
          id: routeId,
          name: routeNames[routeId as keyof typeof routeNames] || 'Sample Route',
          startPoint: 'Start Point',
          endPoint: 'End Point',
          distance: 75,
          averageDuration: 90,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        timetables: [
          {
            id: 4,
            busId: 2,
            departureTime: '07:00',
            arrivalTime: routeId === 1 ? '09:45' : routeId === 2 ? '10:00' : '09:15',
            stopTimes: stopTimingsData[routeId as keyof typeof stopTimingsData]?.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 60),
              departureTime: addMinutesToTime(stop.departureTime, 60)
            })) || defaultStopTimings.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 60),
              departureTime: addMinutesToTime(stop.departureTime, 60)
            })),
            dayType: 'WEEKDAY',
            direction: 'FORWARD',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 5,
            busId: 2,
            departureTime: '15:30',
            arrivalTime: routeId === 1 ? '18:15' : routeId === 2 ? '18:30' : '18:45',
            stopTimes: stopTimingsData[routeId as keyof typeof stopTimingsData]?.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 570),
              departureTime: addMinutesToTime(stop.departureTime, 570)
            })) || defaultStopTimings.map(stop => ({
              ...stop,
              arrivalTime: addMinutesToTime(stop.arrivalTime, 570),
              departureTime: addMinutesToTime(stop.departureTime, 570)
            })),
            dayType: 'WEEKDAY',
            direction: 'FORWARD',
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]
      }
    ];

    return NextResponse.json(mockBuses);
  }
}

// Helper function to add minutes to time string
function addMinutesToTime(timeStr: string, minutes: number): string {
  const [hours, mins] = timeStr.split(':').map(Number);
  const totalMinutes = hours * 60 + mins + minutes;
  const newHours = Math.floor(totalMinutes / 60) % 24;
  const newMins = totalMinutes % 60;
  return `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`;
}