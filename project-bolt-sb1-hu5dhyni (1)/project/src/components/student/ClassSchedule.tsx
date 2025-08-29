import React from 'react';
import { Calendar, Clock, Video, Users } from 'lucide-react';

const ClassSchedule: React.FC = () => {
  const mockClasses = [
    {
      id: '1',
      title: 'Mathematics - Algebra Basics',
      description: 'Introduction to algebraic expressions and equations',
      scheduledAt: new Date(2024, 11, 25, 10, 0),
      duration: 60,
      status: 'scheduled' as const,
      batchName: 'Class 10 - Section A'
    },
    {
      id: '2',
      title: 'Physics - Motion and Force',
      description: 'Understanding fundamental concepts of motion and force',
      scheduledAt: new Date(2024, 11, 26, 14, 0),
      duration: 45,
      status: 'scheduled' as const,
      batchName: 'Class 10 - Science'
    },
    {
      id: '3',
      title: 'English Literature Review',
      description: 'Discussion on recent reading assignments',
      scheduledAt: new Date(2024, 11, 23, 11, 0),
      duration: 90,
      status: 'completed' as const,
      batchName: 'Class 10 - Section A'
    }
  ];

  const getStatusColor = (status: string, scheduledAt: Date) => {
    const now = new Date();
    
    if (status === 'completed') return 'bg-gray-100 text-gray-600';
    
    const timeDiff = scheduledAt.getTime() - now.getTime();
    const hoursLeft = timeDiff / (1000 * 3600);
    
    if (hoursLeft < 1 && hoursLeft > -1) return 'bg-green-100 text-green-800';
    if (hoursLeft < 24) return 'bg-yellow-100 text-yellow-800';
    return 'bg-blue-100 text-blue-800';
  };

  const getStatusText = (status: string, scheduledAt: Date) => {
    const now = new Date();
    
    if (status === 'completed') return 'Completed';
    
    const timeDiff = scheduledAt.getTime() - now.getTime();
    const hoursLeft = Math.floor(timeDiff / (1000 * 3600));
    
    if (hoursLeft < 1 && hoursLeft > -1) return 'Live Now';
    if (hoursLeft < 0) return 'Missed';
    if (hoursLeft < 24) return `${hoursLeft}h left`;
    return 'Scheduled';
  };

  const upcomingClasses = mockClasses
    .filter(c => c.status === 'scheduled' && new Date(c.scheduledAt) > new Date())
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  const pastClasses = mockClasses
    .filter(c => c.status === 'completed' || new Date(c.scheduledAt) < new Date())
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Class Schedule</h2>

      {/* Upcoming Classes */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Classes</h3>
        
        {upcomingClasses.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No upcoming classes scheduled</p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingClasses.map((classItem) => (
              <div key={classItem.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">{classItem.title}</h4>
                    <p className="text-gray-600 mt-1">{classItem.description}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(classItem.status, classItem.scheduledAt)}`}>
                    {getStatusText(classItem.status, classItem.scheduledAt)}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {classItem.scheduledAt.toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {classItem.scheduledAt.toLocaleTimeString()} ({classItem.duration}m)
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {classItem.batchName}
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                    Add to Calendar
                  </button>
                  {getStatusText(classItem.status, classItem.scheduledAt) === 'Live Now' && (
                    <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                      <Video className="h-4 w-4 mr-2" />
                      Join Class
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Classes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Past Classes</h3>
        
        {pastClasses.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No past classes</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pastClasses.map((classItem) => (
              <div key={classItem.id} className="bg-white border border-gray-200 rounded-lg p-6 opacity-75">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">{classItem.title}</h4>
                    <p className="text-gray-600 mt-1">{classItem.description}</p>
                  </div>
                  <div className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                    Completed
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {classItem.scheduledAt.toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {classItem.scheduledAt.toLocaleTimeString()} ({classItem.duration}m)
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {classItem.batchName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassSchedule;