import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch all buses
export async function GET() {
  try {
    const buses = await prisma.bus.findMany({
      include: {
        route: true,
        timetables: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(buses)
  } catch (error) {
    console.error('Error fetching buses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch buses' },
      { status: 500 }
    )
  }
}

// POST - Add a new bus
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { busNumber, routeId, type, isAC, operator, capacity } = body

    // Validate required fields
    if (!busNumber || !routeId || !type) {
      return NextResponse.json(
        { error: 'Bus number, route ID, and type are required' },
        { status: 400 }
      )
    }

    // Check if bus number already exists
    const existingBus = await prisma.bus.findUnique({
      where: { busNumber },
    })

    if (existingBus) {
      return NextResponse.json(
        { error: 'Bus number already exists' },
        { status: 400 }
      )
    }

    // Create the bus
    const bus = await prisma.bus.create({
      data: {
        busNumber,
        routeId: parseInt(routeId),
        type,
        isAC: Boolean(isAC),
        operator: operator || 'Sri Lanka Transport Board',
        capacity: capacity ? parseInt(capacity) : null,
      },
      include: {
        route: true,
      },
    })

    return NextResponse.json(bus, { status: 201 })
  } catch (error) {
    console.error('Error creating bus:', error)
    return NextResponse.json(
      { error: 'Failed to create bus' },
      { status: 500 }
    )
  }
}