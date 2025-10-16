export interface Route {
  id: number;
  name: string;
  startPoint: string;
  endPoint: string;
  distance: number;
  averageDuration: number;
  intermediateStops: IntermediateStop[];
  createdAt: Date;
  updatedAt: Date;
  buses?: Bus[];
}

export interface IntermediateStop {
  name: string;
  distanceFromStart: number; // km from start point
  estimatedTravelTime: number; // minutes from start
}

export interface Bus {
  id: number;
  busNumber: string;
  routeId: number;
  type: BusType;
  isAC: boolean;
  operator?: string;
  capacity?: number;
  createdAt: Date;
  updatedAt: Date;
  route?: Route;
  timetables?: Timetable[];
}

export interface Timetable {
  id: number;
  busId: number;
  departureTime: string;
  arrivalTime: string;
  stopTimes: StopTime[];
  dayType: DayType;
  direction: Direction;
  createdAt: Date;
  updatedAt: Date;
  bus?: Bus;
}

export interface StopTime {
  stopName: string;
  arrivalTime: string;
  departureTime: string;
  distanceFromStart: number;
}

export interface AdminUser {
  id: number;
  email: string;
  password: string;
  name?: string;
  role: AdminRole;
  createdAt: Date;
  updatedAt: Date;
}

export enum BusType {
  PRIVATE = 'PRIVATE',
  CTB = 'CTB'
}

export enum DayType {
  WEEKDAY = 'WEEKDAY',
  WEEKEND = 'WEEKEND',
  HOLIDAY = 'HOLIDAY'
}

export enum Direction {
  FORWARD = 'FORWARD',
  REVERSE = 'REVERSE'
}

export enum AdminRole {
  GENERAL = 'GENERAL',
  CTB_ADMIN = 'CTB_ADMIN',
  PRIVATE_ADMIN = 'PRIVATE_ADMIN'
}

export interface RouteWithBuses extends Route {
  buses: Bus[];
}

export interface BusWithTimetables extends Bus {
  timetables: Timetable[];
  route: Route;
}

export interface NextBusInfo {
  bus: Bus;
  nextDeparture: string;
  timeToNext: number; // minutes
  nextStops: StopTime[];
}