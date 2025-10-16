import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch all timetables
export async function GET() {
  try {
    const timetables = await prisma.timetable.findMany({
      include: {
        bus: {
          include: {
            route: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(timetables)
  } catch (error) {
    console.error('Error fetching timetables:', error)
    return NextResponse.json(
      { error: 'Failed to fetch timetables' },
      { status: 500 }
    )
  }
}

// POST - Add a new timetable
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { busId, departureTime, arrivalTime, stopTimes, direction, dayType } = body

    // Validate required fields
    if (!busId || !departureTime || !arrivalTime || !stopTimes) {
      return NextResponse.json(
        { error: 'Bus ID, departure time, arrival time, and stop times are required' },
        { status: 400 }
      )
    }

    // Create the timetable
    const timetable = await prisma.timetable.create({
      data: {
        busId: parseInt(busId),
        departureTime,
        arrivalTime,
        stopTimes,
        direction: direction || 'FORWARD',
        dayType: dayType || 'WEEKDAY',
      },
      include: {
        bus: {
          include: {
            route: true,
          },
        },
      },
    })

    return NextResponse.json(timetable, { status: 201 })
  } catch (error) {
    console.error('Error creating timetable:', error)
    return NextResponse.json(
      { error: 'Failed to create timetable' },
      { status: 500 }
    )
  }
}