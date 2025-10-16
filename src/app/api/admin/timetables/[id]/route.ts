import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// PUT - Update timetable
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const timetableId = parseInt(id)
    const body = await request.json()
    const { departureTime, arrivalTime, stopTimes, direction, dayType } = body

    // Check if timetable exists
    const existingTimetable = await prisma.timetable.findUnique({
      where: { id: timetableId },
    })

    if (!existingTimetable) {
      return NextResponse.json(
        { error: 'Timetable not found' },
        { status: 404 }
      )
    }

    // Update the timetable
    const updatedTimetable = await prisma.timetable.update({
      where: { id: timetableId },
      data: {
        departureTime,
        arrivalTime,
        stopTimes,
        direction,
        dayType,
      },
      include: {
        bus: {
          include: {
            route: true,
          },
        },
      },
    })

    return NextResponse.json(updatedTimetable)
  } catch (error) {
    console.error('Error updating timetable:', error)
    return NextResponse.json(
      { error: 'Failed to update timetable' },
      { status: 500 }
    )
  }
}

// DELETE - Delete timetable
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const timetableId = parseInt(id)

    // Check if timetable exists
    const existingTimetable = await prisma.timetable.findUnique({
      where: { id: timetableId },
    })

    if (!existingTimetable) {
      return NextResponse.json(
        { error: 'Timetable not found' },
        { status: 404 }
      )
    }

    // Delete the timetable
    await prisma.timetable.delete({
      where: { id: timetableId },
    })

    return NextResponse.json({ message: 'Timetable deleted successfully' })
  } catch (error) {
    console.error('Error deleting timetable:', error)
    return NextResponse.json(
      { error: 'Failed to delete timetable' },
      { status: 500 }
    )
  }
}