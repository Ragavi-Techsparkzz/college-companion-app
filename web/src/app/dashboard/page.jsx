'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  Plus, 
  Search, 
  Filter,
  Clock,
  User,
  LogOut,
  Bell,
  Settings
} from 'lucide-react';
import useUser from "@/utils/useUser";

function MainComponent() {
  const { data: user, loading: userLoading } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const queryClient = useQueryClient();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = '/account/signin';
    }
  }, [user, userLoading]);

  // Fetch assignments
  const { data: assignments = [], isLoading: assignmentsLoading } = useQuery({
    queryKey: ['assignments', filterStatus, searchTerm],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filterStatus !== 'all') params.append('status', filterStatus);
      if (searchTerm) params.append('search', searchTerm);
      
      const response = await fetch(`/api/assignments?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch assignments');
      }
      return response.json();
    },
    enabled: !!user,
  });

  // Fetch today's timetable
  const today = new Date().getDay();
  const { data: todaySchedule = [], isLoading: scheduleLoading } = useQuery({
    queryKey: ['timetable', today],
    queryFn: async () => {
      const response = await fetch(`/api/timetable?day=${today}`);
      if (!response.ok) {
        throw new Error('Failed to fetch timetable');
      }
      return response.json();
    },
    enabled: !!user,
  });

  // Fetch subjects
  const { data: subjects = [] } = useQuery({
    queryKey: ['subjects'],
    queryFn: async () => {
      const response = await fetch('/api/subjects');
      if (!response.ok) {
        throw new Error('Failed to fetch subjects');
      }
      return response.json();
    },
    enabled: !!user,
  });

  // Update assignment status mutation
  const updateAssignmentMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      const response = await fetch(`/api/assignments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        throw new Error('Failed to update assignment');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
    },
  });

  const handleStatusChange = (id, newStatus) => {
    updateAssignmentMutation.mutate({ id, status: newStatus });
  };

  const formatTime = (timeString) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'in_progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'pending': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (userLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="text-orange-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-orange-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">College Companion</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Bell className="h-5 w-5 text-gray-600 hover:text-orange-600 cursor-pointer" />
              <Settings className="h-5 w-5 text-gray-600 hover:text-orange-600 cursor-pointer" />
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700">{user.email}</span>
              </div>
              <a
                href="/account/logout"
                className="flex items-center text-gray-600 hover:text-orange-600"
              >
                <LogOut className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name || 'Student'}!
          </h2>
          <p className="text-gray-600">Here's what's happening with your studies today.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <a
            href="/assignments/new"
            className="bg-white p-6 rounded-xl border border-orange-100 hover:border-orange-200 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <Plus className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">New Assignment</h3>
                <p className="text-sm text-gray-600">Add a new task</p>
              </div>
            </div>
          </a>

          <a
            href="/timetable"
            className="bg-white p-6 rounded-xl border border-orange-100 hover:border-orange-200 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <Calendar className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Timetable</h3>
                <p className="text-sm text-gray-600">View schedule</p>
              </div>
            </div>
          </a>

          <a
            href="/subjects"
            className="bg-white p-6 rounded-xl border border-orange-100 hover:border-orange-200 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Subjects</h3>
                <p className="text-sm text-gray-600">Manage courses</p>
              </div>
            </div>
          </a>

          <a
            href="/assignments"
            className="bg-white p-6 rounded-xl border border-orange-100 hover:border-orange-200 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <CheckSquare className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">All Assignments</h3>
                <p className="text-sm text-gray-600">View all tasks</p>
              </div>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="bg-white rounded-xl border border-orange-100 p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 text-orange-600 mr-2" />
              Today's Schedule
            </h3>
            
            {scheduleLoading ? (
              <div className="text-gray-500">Loading schedule...</div>
            ) : todaySchedule.length === 0 ? (
              <div className="text-gray-500 text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p>No classes scheduled for today</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todaySchedule.map((item) => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">{item.subject}</h4>
                        {item.location && (
                          <p className="text-sm text-gray-600">{item.location}</p>
                        )}
                        {item.instructor && (
                          <p className="text-sm text-gray-600">{item.instructor}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-orange-600">
                          {formatTime(item.start_time)} - {formatTime(item.end_time)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Assignments */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-orange-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <CheckSquare className="h-5 w-5 text-orange-600 mr-2" />
                Recent Assignments
              </h3>
              
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search assignments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                  />
                </div>
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            {assignmentsLoading ? (
              <div className="text-gray-500">Loading assignments...</div>
            ) : assignments.length === 0 ? (
              <div className="text-gray-500 text-center py-8">
                <CheckSquare className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p>No assignments found</p>
                <a
                  href="/assignments/new"
                  className="text-orange-600 hover:text-orange-700 font-medium"
                >
                  Create your first assignment
                </a>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {assignments.slice(0, 10).map((assignment) => {
                  const daysUntil = getDaysUntilDue(assignment.due_date);
                  return (
                    <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{assignment.subject}</p>
                          {assignment.description && (
                            <p className="text-sm text-gray-500 mb-2">{assignment.description}</p>
                          )}
                          
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(assignment.priority)}`}>
                              {assignment.priority}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(assignment.status)}`}>
                              {assignment.status.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                        
                        <div className="text-right ml-4">
                          <p className="text-sm font-medium text-gray-900">
                            {formatDate(assignment.due_date)}
                          </p>
                          <p className={`text-xs ${daysUntil < 0 ? 'text-red-600' : daysUntil <= 3 ? 'text-orange-600' : 'text-gray-600'}`}>
                            {daysUntil < 0 ? `${Math.abs(daysUntil)} days overdue` : 
                             daysUntil === 0 ? 'Due today' :
                             daysUntil === 1 ? 'Due tomorrow' :
                             `${daysUntil} days left`}
                          </p>
                          
                          <select
                            value={assignment.status}
                            onChange={(e) => handleStatusChange(assignment.id, e.target.value)}
                            className="mt-2 text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-orange-400"
                          >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            {assignments.length > 10 && (
              <div className="mt-4 text-center">
                <a
                  href="/assignments"
                  className="text-orange-600 hover:text-orange-700 font-medium"
                >
                  View all assignments
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;