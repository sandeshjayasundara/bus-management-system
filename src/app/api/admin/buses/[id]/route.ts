import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// PUT - Update bus details
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const busId = parseInt(id)
    const body = await request.json()
    const { busNumber, routeId, type, operator, capacity } = body

    // Check if bus exists
    const existingBus = await prisma.bus.findUnique({
      where: { id: busId },
    })

    if (!existingBus) {
      return NextResponse.json(
        { error: 'Bus not found' },
        { status: 404 }
      )
    }

    // Update the bus
    const updatedBus = await prisma.bus.update({
      where: { id: busId },
      data: {
        busNumber,
        routeId: parseInt(routeId),
        type,
        operator,
        capacity: capacity ? parseInt(capacity) : null,
      },
      include: {
        route: true,
        timetables: true,
      },
    })

    return NextResponse.json(updatedBus)
  } catch (error) {
    console.error('Error updating bus:', error)
    return NextResponse.json(
      { error: 'Failed to update bus' },
      { status: 500 }
    )
  }
}

// DELETE - Delete bus
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const busId = parseInt(id)

    // Check if bus exists
    const existingBus = await prisma.bus.findUnique({
      where: { id: busId },
    })

    if (!existingBus) {
      return NextResponse.json(
        { error: 'Bus not found' },
        { status: 404 }
      )
    }

    // Delete associated timetables first
    await prisma.timetable.deleteMany({
      where: { busId: busId },
    })

    // Delete the bus
    await prisma.bus.delete({
      where: { id: busId },
    })

    return NextResponse.json({ message: 'Bus deleted successfully' })
  } catch (error) {
    console.error('Error deleting bus:', error)
    return NextResponse.json(
      { error: 'Failed to delete bus' },
      { status: 500 }
    )
  }
}