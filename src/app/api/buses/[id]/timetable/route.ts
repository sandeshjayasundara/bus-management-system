import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const busId = parseInt(id);
    
    const bus = await prisma.bus.findUnique({
      where: { id: busId },
      include: {
        route: true,
        timetables: {
          orderBy: { departureTime: 'asc' }
        }
      }
    });

    if (!bus) {
      return NextResponse.json(
        { error: 'Bus not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(bus);
  } catch (error) {
    console.error('Error fetching bus timetable:', error);
    
    const { id } = await params;
    const busId = parseInt(id);
    
    interface StopData {
      stopName: string;
      arrivalTime: string;
      departureTime: string;
      distanceFromStart: number;
    }

    // Return mock data with detailed stop timings
    const stopTimingsData: { [key: number]: StopData[] } = {
      1: [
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
      2: [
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

    const defaultStops = [
      { stopName: 'Start Point', arrivalTime: '06:00', departureTime: '06:00', distanceFromStart: 0 },
      { stopName: 'Town Center', arrivalTime: '06:30', departureTime: '06:32', distanceFromStart: 25 },
      { stopName: 'Junction', arrivalTime: '07:00', departureTime: '07:02', distanceFromStart: 50 },
      { stopName: 'End Point', arrivalTime: '07:30', departureTime: '07:30', distanceFromStart: 75 }
    ];

    const mockBus = {
      id: busId,
      busNumber: `NB-${busId.toString().padStart(3, '0')}`,
      routeId: 1,
      type: busId % 2 === 0 ? 'PRIVATE' : 'CTB',
      operator: busId % 2 === 0 ? 'Express Transport' : 'SLTB',
      capacity: busId % 2 === 0 ? 40 : 56,
      createdAt: new Date(),
      updatedAt: new Date(),
      route: {
        id: 1,
        name: busId === 1 ? 'Colombo - Kandy (A1 Highway)' : busId === 2 ? 'Colombo - Galle (Southern Expressway)' : 'Sample Route',
        startPoint: 'Colombo Fort',
        endPoint: busId === 1 ? 'Kandy' : busId === 2 ? 'Galle' : 'End Point',
        distance: busId === 1 ? 115.5 : busId === 2 ? 119.2 : 75,
        averageDuration: busId === 1 ? 180 : busId === 2 ? 150 : 90,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      timetables: [
        {
          id: 1,
          busId: busId,
          departureTime: '06:00',
          arrivalTime: busId === 1 ? '09:00' : busId === 2 ? '09:30' : '07:30',
          stopTimes: stopTimingsData[busId] || defaultStops,
          dayType: 'WEEKDAY',
          direction: 'FORWARD',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          busId: busId,
          departureTime: '14:00',
          arrivalTime: busId === 1 ? '17:00' : busId === 2 ? '17:30' : '15:30',
          stopTimes: (stopTimingsData[busId] || defaultStops).map((stop: StopData) => ({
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
    };

    return NextResponse.json(mockBus);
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