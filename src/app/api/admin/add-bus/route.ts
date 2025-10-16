import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { busNumber, routeId, type } = body;

    if (!busNumber || !routeId || !type) {
      return NextResponse.json(
        { error: 'Missing required fields: busNumber, routeId, type' },
        { status: 400 }
      );
    }

    const bus = await prisma.bus.create({
      data: {
        busNumber,
        routeId: parseInt(routeId),
        type
      },
      include: {
        route: true
      }
    });

    return NextResponse.json(bus, { status: 201 });
  } catch (error) {
    console.error('Error creating bus:', error);
    return NextResponse.json(
      { error: 'Failed to create bus' },
      { status: 500 }
    );
  }
}