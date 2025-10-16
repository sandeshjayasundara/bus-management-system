'use client';

import { useState, useEffect } from 'react';
import { Bus, MapPin, Clock, Plus, Users, Route as RouteIcon } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

// Types
interface Route {
  id: number;
  name: string;
  startPoint: string;
  endPoint: string;
  intermediateStops: IntermediateStop[];
}

interface IntermediateStop {
  name: string;
  order: number;
  latitude?: number;
  longitude?: number;
}

interface BusData {
  id: number;
  busNumber: string;
  routeId: number;
  type: 'PRIVATE' | 'CTB';
  isAC?: boolean;
  operator?: string;
  capacity?: number;
  route: Route;
  timetables: TimetableData[];
}

interface TimetableData {
  id: number;
  busId: number;
  departureTime: string;
  arrivalTime: string;
  stopTimes: StopTime[];
  direction: 'FORWARD' | 'REVERSE';
  dayType: 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY';
  bus: {
    busNumber: string;
    route: Route;
  };
}

interface StopTime {
  stopName: string;
  arrivalTime: string;
  departureTime: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('routes');
  const [adminSession, setAdminSession] = useState<{
    id: number;
    email: string;
    name?: string;
    role: string;
    loginTime: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for admin session
    const session = localStorage.getItem('adminSession');
    if (session) {
      try {
        const parsedSession = JSON.parse(session);
        setAdminSession(parsedSession);
      } catch (error) {
        console.error('Invalid session data:', error);
        window.location.href = '/admin/login';
        return;
      }
    } else {
      window.location.href = '/admin/login';
      return;
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminSession');
    window.location.href = '/admin/login';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-300">Loading...</div>
      </div>
    );
  }

  if (!adminSession) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
              {adminSession && (
                <span className="ml-4 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                  {adminSession.role.replace('_', ' ')} - {adminSession.name || adminSession.email}
                </span>
              )}
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.location.href = '/'}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                View Public Site
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg mb-8 border-2 border-gray-200 dark:border-gray-700">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'routes', label: 'Routes', icon: RouteIcon, color: 'text-green-600 dark:text-green-400' },
                { id: 'buses', label: 'Buses', icon: Bus, color: 'text-blue-600 dark:text-blue-400' },
                { id: 'timetables', label: 'Timetables', icon: Clock, color: 'text-purple-600 dark:text-purple-400' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-3 border-b-4 font-bold text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? `border-current ${tab.color} bg-gradient-to-t from-gray-50 to-transparent dark:from-gray-700 dark:to-transparent`
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'routes' && <RouteManagement />}
        {activeTab === 'buses' && <BusManagement />}
        {activeTab === 'timetables' && <TimetableManagement />}
      </div>
    </div>
  );
}

function RouteManagement() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    startPoint: '',
    endPoint: '',
    distance: '',
    averageDuration: '',
    intermediateStops: ['']
  });

  const addStop = () => {
    setFormData(prev => ({
      ...prev,
      intermediateStops: [...prev.intermediateStops, '']
    }));
  };

  const removeStop = (index: number) => {
    setFormData(prev => ({
      ...prev,
      intermediateStops: prev.intermediateStops.filter((_, i) => i !== index)
    }));
  };

  const updateStop = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      intermediateStops: prev.intermediateStops.map((stop, i) => i === index ? value : stop)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const routeData = {
      ...formData,
      distance: parseFloat(formData.distance),
      averageDuration: parseInt(formData.averageDuration),
      intermediateStops: formData.intermediateStops.filter(stop => stop.trim() !== '')
    };

    try {
      const response = await fetch('/api/admin/add-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(routeData)
      });

      if (response.ok) {
        alert('Route added successfully!');
        setShowForm(false);
        setFormData({
          name: '',
          startPoint: '',
          endPoint: '',
          distance: '',
          averageDuration: '',
          intermediateStops: ['']
        });
      } else {
        alert('Failed to add route');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding route');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Route Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Route
        </button>
      </div>

      {showForm && (
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-xl shadow-lg p-6 border-2 border-green-200 dark:border-green-700">
          <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-6 flex items-center">
            <Plus className="h-6 w-6 mr-2" />
            Add New Route
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Route Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Distance (km)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.distance}
                  onChange={(e) => setFormData(prev => ({ ...prev, distance: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Start Point
                </label>
                <input
                  type="text"
                  value={formData.startPoint}
                  onChange={(e) => setFormData(prev => ({ ...prev, startPoint: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End Point
                </label>
                <input
                  type="text"
                  value={formData.endPoint}
                  onChange={(e) => setFormData(prev => ({ ...prev, endPoint: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Average Duration (minutes)
                </label>
                <input
                  type="number"
                  value={formData.averageDuration}
                  onChange={(e) => setFormData(prev => ({ ...prev, averageDuration: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Intermediate Stops
                </label>
                <button
                  type="button"
                  onClick={addStop}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  + Add Stop
                </button>
              </div>
              {formData.intermediateStops.map((stop, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={stop}
                    onChange={(e) => updateStop(index, e.target.value)}
                    placeholder={`Stop ${index + 1}`}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  />
                  {formData.intermediateStops.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStop(index)}
                      className="px-3 py-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Add Route
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function BusManagement() {
  const [showForm, setShowForm] = useState(false);
  const [buses, setBuses] = useState<BusData[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [editingBus, setEditingBus] = useState<BusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    busNumber: '',
    routeId: '',
    type: 'CTB' as 'PRIVATE' | 'CTB',
    isAC: false,
    operator: '',
    capacity: ''
  });

  useEffect(() => {
    fetchBuses();
    fetchRoutes();
  }, []);

  const fetchBuses = async () => {
    try {
      const response = await fetch('/api/admin/buses');
      if (response.ok) {
        const data = await response.json();
        setBuses(data);
      }
    } catch (error) {
      console.error('Error fetching buses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoutes = async () => {
    try {
      const response = await fetch('/api/admin/routes');
      if (response.ok) {
        const data = await response.json();
        setRoutes(data);
      }
    } catch (error) {
      console.error('Error fetching routes:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = editingBus ? `/api/admin/buses/${editingBus.id}` : '/api/admin/buses';
      const method = editingBus ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert(editingBus ? 'Bus updated successfully!' : 'Bus added successfully!');
        setShowForm(false);
        setEditingBus(null);
        resetForm();
        fetchBuses();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save bus');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving bus');
    }
  };

  const resetForm = () => {
    setFormData({
      busNumber: '',
      routeId: '',
      type: 'CTB',
      isAC: false,
      operator: '',
      capacity: ''
    });
  };

  const handleEdit = (bus: BusData) => {
    setEditingBus(bus);
    setFormData({
      busNumber: bus.busNumber,
      routeId: bus.routeId.toString(),
      type: bus.type,
      isAC: bus.isAC || false,
      operator: bus.operator || '',
      capacity: bus.capacity?.toString() || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (busId: number) => {
    if (!confirm('Are you sure you want to delete this bus?')) return;
    
    try {
      const response = await fetch(`/api/admin/buses/${busId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert('Bus deleted successfully!');
        fetchBuses();
      } else {
        alert('Failed to delete bus');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error deleting bus');
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="text-center">Loading buses...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Bus Management</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingBus(null);
            resetForm();
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Bus
        </button>
      </div>

      {/* Bus Form */}
      {showForm && (
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl shadow-lg p-6 border-2 border-blue-200 dark:border-blue-700">
          <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-6 flex items-center">
            <Bus className="h-6 w-6 mr-2" />
            {editingBus ? 'Edit Bus' : 'Add New Bus'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bus Number
                </label>
                <input
                  type="text"
                  value={formData.busNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, busNumber: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., NA-1234"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Route
                </label>
                <select
                  value={formData.routeId}
                  onChange={(e) => setFormData(prev => ({ ...prev, routeId: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select a route</option>
                  {routes.map(route => (
                    <option key={route.id} value={route.id}>
                      {route.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bus Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as 'PRIVATE' | 'CTB' }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                >
                  <option value="CTB">CTB (Government)</option>
                  <option value="PRIVATE">Private</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Air Conditioning
                </label>
                <select
                  value={formData.isAC ? 'true' : 'false'}
                  onChange={(e) => setFormData(prev => ({ ...prev, isAC: e.target.value === 'true' }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                >
                  <option value="false">Non-AC (Regular)</option>
                  <option value="true">AC (Air Conditioned)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Operator
                </label>
                <input
                  type="text"
                  value={formData.operator}
                  onChange={(e) => setFormData(prev => ({ ...prev, operator: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., Sri Lanka Transport Board"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData(prev => ({ ...prev, capacity: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  placeholder="Number of passengers"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {editingBus ? 'Update Bus' : 'Add Bus'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingBus(null);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Buses List */}
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg border-2 border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-xl">
          <h3 className="text-lg font-bold text-white flex items-center">
            <Bus className="h-5 w-5 mr-2" />
            Existing Buses
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Bus Number
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  AC Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Operator
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Timetables
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {bus.busNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {bus.route.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-md ${
                      bus.type === 'CTB' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
                    }`}>
                      {bus.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-md ${
                      bus.isAC ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
                    }`}>
                      {bus.isAC ? 'AC' : 'Non-AC'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {bus.operator || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {bus.capacity || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {bus.timetables.length} schedule(s)
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(bus)}
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(bus.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {buses.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No buses found. Add your first bus!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TimetableManagement() {
  const [showForm, setShowForm] = useState(false);
  const [timetables, setTimetables] = useState<TimetableData[]>([]);
  const [buses, setBuses] = useState<BusData[]>([]);
  const [editingTimetable, setEditingTimetable] = useState<TimetableData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBus, setSelectedBus] = useState<BusData | null>(null);
  const [formData, setFormData] = useState({
    busId: '',
    departureTime: '',
    arrivalTime: '',
    direction: 'FORWARD' as 'FORWARD' | 'REVERSE',
    dayType: 'WEEKDAY' as 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY',
    stopTimes: [] as StopTime[]
  });

  useEffect(() => {
    fetchTimetables();
    fetchBuses();
  }, []);

  const fetchTimetables = async () => {
    try {
      const response = await fetch('/api/admin/timetables');
      if (response.ok) {
        const data = await response.json();
        setTimetables(data);
      }
    } catch (error) {
      console.error('Error fetching timetables:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBuses = async () => {
    try {
      const response = await fetch('/api/admin/buses');
      if (response.ok) {
        const data = await response.json();
        setBuses(data);
      }
    } catch (error) {
      console.error('Error fetching buses:', error);
    }
  };

  const handleBusChange = (busId: string) => {
    const bus = buses.find(b => b.id.toString() === busId);
    setSelectedBus(bus || null);
    
    if (bus && bus.route.intermediateStops) {
      const stops = bus.route.intermediateStops as IntermediateStop[];
      const stopTimes = stops.map(stop => ({
        stopName: stop.name,
        arrivalTime: '',
        departureTime: ''
      }));
      
      setFormData(prev => ({
        ...prev,
        busId,
        stopTimes
      }));
    }
  };

  const updateStopTime = (index: number, field: 'arrivalTime' | 'departureTime', value: string) => {
    setFormData(prev => ({
      ...prev,
      stopTimes: prev.stopTimes.map((stop, i) => 
        i === index ? { ...stop, [field]: value } : stop
      )
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that all stop times are filled
    const hasEmptyTimes = formData.stopTimes.some(stop => 
      !stop.arrivalTime || !stop.departureTime
    );
    
    if (hasEmptyTimes) {
      alert('Please fill in all arrival and departure times for all stops.');
      return;
    }
    
    try {
      const url = editingTimetable ? `/api/admin/timetables/${editingTimetable.id}` : '/api/admin/timetables';
      const method = editingTimetable ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert(editingTimetable ? 'Timetable updated successfully!' : 'Timetable added successfully!');
        setShowForm(false);
        setEditingTimetable(null);
        resetForm();
        fetchTimetables();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save timetable');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving timetable');
    }
  };

  const resetForm = () => {
    setFormData({
      busId: '',
      departureTime: '',
      arrivalTime: '',
      direction: 'FORWARD',
      dayType: 'WEEKDAY',
      stopTimes: []
    });
    setSelectedBus(null);
  };

  const handleEdit = (timetable: TimetableData) => {
    setEditingTimetable(timetable);
    const bus = buses.find(b => b.id === timetable.busId);
    setSelectedBus(bus || null);
    
    setFormData({
      busId: timetable.busId.toString(),
      departureTime: timetable.departureTime,
      arrivalTime: timetable.arrivalTime,
      direction: timetable.direction,
      dayType: timetable.dayType,
      stopTimes: timetable.stopTimes as StopTime[]
    });
    setShowForm(true);
  };

  const handleDelete = async (timetableId: number) => {
    if (!confirm('Are you sure you want to delete this timetable?')) return;
    
    try {
      const response = await fetch(`/api/admin/timetables/${timetableId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert('Timetable deleted successfully!');
        fetchTimetables();
      } else {
        alert('Failed to delete timetable');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error deleting timetable');
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="text-center">Loading timetables...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Timetable Management</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingTimetable(null);
            resetForm();
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Timetable
        </button>
      </div>

      {/* Timetable Form */}
      {showForm && (
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-xl shadow-lg p-6 border-2 border-purple-200 dark:border-purple-700">
          <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-6 flex items-center">
            <Clock className="h-6 w-6 mr-2" />
            {editingTimetable ? 'Edit Timetable' : 'Add New Timetable'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bus
                </label>
                <select
                  value={formData.busId}
                  onChange={(e) => handleBusChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select a bus</option>
                  {buses.map(bus => (
                    <option key={bus.id} value={bus.id}>
                      {bus.busNumber} - {bus.route.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Departure Time
                </label>
                <input
                  type="time"
                  value={formData.departureTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, departureTime: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Arrival Time
                </label>
                <input
                  type="time"
                  value={formData.arrivalTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, arrivalTime: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Direction
                </label>
                <select
                  value={formData.direction}
                  onChange={(e) => setFormData(prev => ({ ...prev, direction: e.target.value as 'FORWARD' | 'REVERSE' }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                >
                  <option value="FORWARD">Forward</option>
                  <option value="REVERSE">Reverse</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Day Type
                </label>
                <select
                  value={formData.dayType}
                  onChange={(e) => setFormData(prev => ({ ...prev, dayType: e.target.value as 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY' }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                >
                  <option value="WEEKDAY">Weekday</option>
                  <option value="WEEKEND">Weekend</option>
                  <option value="HOLIDAY">Holiday</option>
                </select>
              </div>
            </div>

            {/* Stop Times */}
            {selectedBus && formData.stopTimes.length > 0 && (
              <div>
                <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3">
                  Stop Times for {selectedBus.route.name}
                </h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full border border-gray-200 dark:border-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                          Stop Name
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                          Arrival Time
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                          Departure Time
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {formData.stopTimes.map((stop, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 text-sm text-gray-900 dark:text-white">
                            {stop.stopName}
                          </td>
                          <td className="px-4 py-2">
                            <input
                              type="time"
                              value={stop.arrivalTime}
                              onChange={(e) => updateStopTime(index, 'arrivalTime', e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
                              required
                            />
                          </td>
                          <td className="px-4 py-2">
                            <input
                              type="time"
                              value={stop.departureTime}
                              onChange={(e) => updateStopTime(index, 'departureTime', e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
                              required
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {editingTimetable ? 'Update Timetable' : 'Add Timetable'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingTimetable(null);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Timetables List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Existing Timetables</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Bus Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Departure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Arrival
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Direction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Day Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {timetables.map((timetable) => (
                <tr key={timetable.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {timetable.bus.busNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {timetable.bus.route.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {timetable.departureTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {timetable.arrivalTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {timetable.direction}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      timetable.dayType === 'WEEKDAY' ? 'bg-green-100 text-green-800' : 
                      timetable.dayType === 'WEEKEND' ? 'bg-blue-100 text-blue-800' : 
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {timetable.dayType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(timetable)}
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(timetable.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {timetables.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No timetables found. Add your first timetable!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}