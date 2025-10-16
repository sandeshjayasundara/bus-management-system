import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { busId, departureTime, arrivalTime, stops, dayType } = body;

    if (!busId || !departureTime || !arrivalTime || !stops) {
      return NextResponse.json(
        { error: 'Missing required fields: busId, departureTime, arrivalTime, stops' },
        { status: 400 }
      );
    }

    const timetable = await prisma.timetable.create({
      data: {
        busId: parseInt(busId),
        departureTime,
        arrivalTime,
        stops: JSON.stringify(stops),
        dayType: dayType || 'WEEKDAY'
      },
      include: {
        bus: {
          include: {
            route: true
          }
        }
      }
    });

    return NextResponse.json(timetable, { status: 201 });
  } catch (error) {
    console.error('Error creating timetable:', error);
    return NextResponse.json(
      { error: 'Failed to create timetable' },
      { status: 500 }
    );
  }
}