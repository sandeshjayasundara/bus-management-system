import { PrismaClient, BusType, Direction } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create admin users with different roles
  await prisma.adminUser.upsert({
    where: { email: 'admin@admin.lk' },
    update: {},
    create: {
      email: 'admin@admin.lk',
      name: 'General Administrator',
      password: 'admin123',
      role: 'GENERAL',
    },
  })

  await prisma.adminUser.upsert({
    where: { email: 'ctb@admin.lk' },
    update: {},
    create: {
      email: 'ctb@admin.lk',
      name: 'CTB Administrator',
      password: 'ctb123',
      role: 'CTB_ADMIN',
    },
  })

  await prisma.adminUser.upsert({
    where: { email: 'private@admin.lk' },
    update: {},
    create: {
      email: 'private@admin.lk',
      name: 'Private Bus Administrator',
      password: 'private123',
      role: 'PRIVATE_ADMIN',
    },
  })

  // Create routes with detailed intermediate stops
  const routes = [
    {
      name: 'Colombo - Kandy Express',
      startPoint: 'Colombo Fort',
      endPoint: 'Kandy Central',
      distance: 116.0,
      estimatedDuration: 180, // 3 hours
      intermediateStops: [
        { name: 'Colombo Fort', order: 1, latitude: 6.9344, longitude: 79.8428 },
        { name: 'Kelaniya', order: 2, latitude: 6.9553, longitude: 79.9217 },
        { name: 'Gampaha', order: 3, latitude: 7.0873, longitude: 79.9990 },
        { name: 'Veyangoda', order: 4, latitude: 7.1575, longitude: 80.0598 },
        { name: 'Mirigama', order: 5, latitude: 7.2436, longitude: 80.1292 },
        { name: 'Polgahawela', order: 6, latitude: 7.3297, longitude: 80.1986 },
        { name: 'Kurunegala', order: 7, latitude: 7.4863, longitude: 80.3647 },
        { name: 'Dambulla', order: 8, latitude: 7.8731, longitude: 80.6511 },
        { name: 'Matale', order: 9, latitude: 7.4675, longitude: 80.6234 },
        { name: 'Kandy Central', order: 10, latitude: 7.2906, longitude: 80.6337 }
      ]
    },
    {
      name: 'Colombo - Galle Coastal',
      startPoint: 'Colombo Central',
      endPoint: 'Galle Bus Stand',
      distance: 119.0,
      estimatedDuration: 150, // 2.5 hours
      intermediateStops: [
        { name: 'Colombo Central', order: 1, latitude: 6.9344, longitude: 79.8428 },
        { name: 'Mount Lavinia', order: 2, latitude: 6.8389, longitude: 79.8653 },
        { name: 'Kalutara', order: 3, latitude: 6.5854, longitude: 79.9607 },
        { name: 'Beruwala', order: 4, latitude: 6.4790, longitude: 79.9826 },
        { name: 'Bentota', order: 5, latitude: 6.4262, longitude: 79.9951 },
        { name: 'Ambalangoda', order: 6, latitude: 6.2358, longitude: 80.0542 },
        { name: 'Hikkaduwa', order: 7, latitude: 6.1421, longitude: 80.1037 },
        { name: 'Galle Bus Stand', order: 8, latitude: 6.0329, longitude: 80.2168 }
      ]
    },
    {
      name: 'Kandy - Nuwara Eliya Hill Country',
      startPoint: 'Kandy Central',
      endPoint: 'Nuwara Eliya New Bus Stand',
      distance: 77.0,
      estimatedDuration: 120, // 2 hours
      intermediateStops: [
        { name: 'Kandy Central', order: 1, latitude: 7.2906, longitude: 80.6337 },
        { name: 'Peradeniya', order: 2, latitude: 7.2513, longitude: 80.5767 },
        { name: 'Gampola', order: 3, latitude: 7.1644, longitude: 80.5736 },
        { name: 'Nawalapitiya', order: 4, latitude: 7.0444, longitude: 80.5344 },
        { name: 'Hatton', order: 5, latitude: 6.8928, longitude: 80.5958 },
        { name: 'Nanu Oya', order: 6, latitude: 6.9497, longitude: 80.7678 },
        { name: 'Nuwara Eliya New Bus Stand', order: 7, latitude: 6.9497, longitude: 80.7891 }
      ]
    }
  ]

  const createdRoutes = []
  for (const routeData of routes) {
    const route = await prisma.route.upsert({
      where: { name: routeData.name },
      update: {},
      create: {
        name: routeData.name,
        startPoint: routeData.startPoint,
      endPoint: routeData.endPoint,
      distance: routeData.distance,
      averageDuration: routeData.estimatedDuration,
      intermediateStops: routeData.intermediateStops,
      },
    })
    createdRoutes.push(route)
    console.log(`✅ Created route: ${route.name}`)
  }

  // Create buses for each route
  const buses = [
    // Colombo - Kandy buses
    {
      busNumber: 'NA-1234',
      routeId: createdRoutes[0].id,
      type: BusType.CTB,
      isAC: true,
      capacity: 52,
      operator: 'Sri Lanka Transport Board',
    },
    {
      busNumber: 'CB-5678',
      routeId: createdRoutes[0].id,
      type: BusType.PRIVATE,
      isAC: true,
      capacity: 45,
      operator: 'Express Transport (Pvt) Ltd',
    },
    {
      busNumber: 'CTB-9101',
      routeId: createdRoutes[0].id,
      type: BusType.CTB,
      isAC: false,
      capacity: 56,
      operator: 'Sri Lanka Transport Board',
    },
    // Colombo - Galle buses
    {
      busNumber: 'SL-9876',
      routeId: createdRoutes[1].id,
      type: BusType.CTB,
      isAC: false,
      capacity: 48,
      operator: 'Sri Lanka Transport Board',
    },
    {
      busNumber: 'PVT-3456',
      routeId: createdRoutes[1].id,
      type: BusType.PRIVATE,
      isAC: true,
      capacity: 42,
      operator: 'Southern Express (Pvt) Ltd',
    },
    // Kandy - Nuwara Eliya buses
    {
      busNumber: 'KY-3456',
      routeId: createdRoutes[2].id,
      type: BusType.PRIVATE,
      isAC: true,
      capacity: 35,
      operator: 'Hill Country Transport',
    },
    {
      busNumber: 'CTB-7890',
      routeId: createdRoutes[2].id,
      type: BusType.CTB,
      isAC: false,
      capacity: 40,
      operator: 'Sri Lanka Transport Board',
    }
  ]

  for (const busData of buses) {
    const bus = await prisma.bus.upsert({
      where: { busNumber: busData.busNumber },
      update: {},
      create: {
        busNumber: busData.busNumber,
        routeId: busData.routeId,
        type: busData.type,
        isAC: busData.isAC,
        capacity: busData.capacity,
        operator: busData.operator,
      },
    })
    console.log(`🚌 Created bus: ${bus.busNumber}`)
  }

  // Create timetables with stop times for both directions
  const timetablesWithStops = [
    // Forward direction timetables
    {
      busId: 1, // NA-1234 (AC CTB)
      direction: Direction.FORWARD,
      departureTime: '06:00',
      arrivalTime: '09:30',
      stopTimes: [
        { stopName: 'Colombo Fort', arrivalTime: '06:00', departureTime: '06:00' },
        { stopName: 'Kelaniya', arrivalTime: '06:20', departureTime: '06:22' },
        { stopName: 'Gampaha', arrivalTime: '06:45', departureTime: '06:47' },
        { stopName: 'Veyangoda', arrivalTime: '07:05', departureTime: '07:07' },
        { stopName: 'Mirigama', arrivalTime: '07:20', departureTime: '07:22' },
        { stopName: 'Polgahawela', arrivalTime: '07:40', departureTime: '07:42' },
        { stopName: 'Kurunegala', arrivalTime: '08:15', departureTime: '08:20' },
        { stopName: 'Dambulla', arrivalTime: '08:50', departureTime: '08:55' },
        { stopName: 'Matale', arrivalTime: '09:10', departureTime: '09:12' },
        { stopName: 'Kandy Central', arrivalTime: '09:30', departureTime: '09:30' }
      ],
    },
    // Return direction for same bus
    {
      busId: 1, // NA-1234 return
      direction: Direction.REVERSE,
      departureTime: '14:00',
      arrivalTime: '17:30',
      stopTimes: [
        { stopName: 'Kandy Central', arrivalTime: '14:00', departureTime: '14:00' },
        { stopName: 'Matale', arrivalTime: '14:18', departureTime: '14:20' },
        { stopName: 'Dambulla', arrivalTime: '14:35', departureTime: '14:40' },
        { stopName: 'Kurunegala', arrivalTime: '15:10', departureTime: '15:15' },
        { stopName: 'Polgahawela', arrivalTime: '15:50', departureTime: '15:52' },
        { stopName: 'Mirigama', arrivalTime: '16:10', departureTime: '16:12' },
        { stopName: 'Veyangoda', arrivalTime: '16:25', departureTime: '16:27' },
        { stopName: 'Gampaha', arrivalTime: '16:45', departureTime: '16:47' },
        { stopName: 'Kelaniya', arrivalTime: '17:10', departureTime: '17:12' },
        { stopName: 'Colombo Fort', arrivalTime: '17:30', departureTime: '17:30' }
      ],
    },
    {
      busId: 2, // CB-5678 (AC Private)
      direction: Direction.FORWARD,
      departureTime: '08:00',
      arrivalTime: '11:30',
      stopTimes: [
        { stopName: 'Colombo Fort', arrivalTime: '08:00', departureTime: '08:00' },
        { stopName: 'Kelaniya', arrivalTime: '08:18', departureTime: '08:20' },
        { stopName: 'Gampaha', arrivalTime: '08:40', departureTime: '08:42' },
        { stopName: 'Veyangoda', arrivalTime: '08:58', departureTime: '09:00' },
        { stopName: 'Mirigama', arrivalTime: '09:12', departureTime: '09:14' },
        { stopName: 'Polgahawela', arrivalTime: '09:30', departureTime: '09:32' },
        { stopName: 'Kurunegala', arrivalTime: '10:00', departureTime: '10:05' },
        { stopName: 'Dambulla', arrivalTime: '10:30', departureTime: '10:35' },
        { stopName: 'Matale', arrivalTime: '10:48', departureTime: '10:50' },
        { stopName: 'Kandy Central', arrivalTime: '11:30', departureTime: '11:30' }
      ],
    },
    {
      busId: 4, // SL-9876 (Non-AC CTB)
      direction: Direction.FORWARD,
      departureTime: '07:00',
      arrivalTime: '09:30',
      stopTimes: [
        { stopName: 'Colombo Central', arrivalTime: '07:00', departureTime: '07:00' },
        { stopName: 'Mount Lavinia', arrivalTime: '07:25', departureTime: '07:27' },
        { stopName: 'Kalutara', arrivalTime: '08:00', departureTime: '08:05' },
        { stopName: 'Beruwala', arrivalTime: '08:20', departureTime: '08:22' },
        { stopName: 'Bentota', arrivalTime: '08:30', departureTime: '08:32' },
        { stopName: 'Ambalangoda', arrivalTime: '08:55', departureTime: '08:57' },
        { stopName: 'Hikkaduwa', arrivalTime: '09:10', departureTime: '09:12' },
        { stopName: 'Galle Bus Stand', arrivalTime: '09:30', departureTime: '09:30' }
      ],
    },
    {
      busId: 6, // KY-3456 (AC Private)
      direction: Direction.FORWARD,
      departureTime: '08:30',
      arrivalTime: '10:30',
      stopTimes: [
        { stopName: 'Kandy Central', arrivalTime: '08:30', departureTime: '08:30' },
        { stopName: 'Peradeniya', arrivalTime: '08:45', departureTime: '08:47' },
        { stopName: 'Gampola', arrivalTime: '09:05', departureTime: '09:07' },
        { stopName: 'Nawalapitiya', arrivalTime: '09:25', departureTime: '09:27' },
        { stopName: 'Hatton', arrivalTime: '09:50', departureTime: '09:55' },
        { stopName: 'Nanu Oya', arrivalTime: '10:15', departureTime: '10:17' },
        { stopName: 'Nuwara Eliya New Bus Stand', arrivalTime: '10:30', departureTime: '10:30' }
      ],
    },
  ]

  for (const timetableData of timetablesWithStops) {
    const timetable = await prisma.timetable.create({
      data: timetableData,
    })
    console.log(`⏰ Created timetable for bus ID: ${timetable.busId}`)
  }

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })