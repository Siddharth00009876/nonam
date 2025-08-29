import React from 'react';
import { User, Award, Clock, TrendingUp, Calendar } from 'lucide-react';
import { useAuth } from '../../App';

const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  
  const mockStats = {
    assignmentsCompleted: 15,
    totalAssignments: 18,
    averageScore: 87,
    totalTimeSpent: 450, // minutes
    classesAttended: 12,
    totalClasses: 14,
    streak: 7, // days
    rank: 3,
    totalStudents: 45
  };

  const recentActivity = [
    {
      id: '1',
      type: 'assignment',
      title: 'Mathematics Quiz 3',
      score: 92,
      date: new Date(2024, 11, 23),
      duration: 25
    },
    {
      id: '2',
      type: 'class',
      title: 'Physics - Motion and Force',
      date: new Date(2024, 11, 22),
      duration: 60
    },
    {
      id: '3',
      type: 'assignment',
      title: 'English Literature Essay',
      score: 85,
      date: new Date(2024, 11, 21),
      duration: 45
    }
  ];

  return (
    <div>
      <div className="flex items-center mb-6">
        <User className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">Student Profile</h2>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">{user?.name}</h3>
            <p className="text-blue-100 mt-1">{user?.email}</p>
            <p className="text-blue-100">Student Code: {user?.studentCode}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{mockStats.averageScore}%</div>
            <div className="text-blue-100">Average Score</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Assignments</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStats.assignmentsCompleted}/{mockStats.totalAssignments}
              </p>
            </div>
            <Award className="h-10 w-10 text-blue-500" />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(mockStats.assignmentsCompleted / mockStats.totalAssignments) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Classes Attended</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStats.classesAttended}/{mockStats.totalClasses}
              </p>
            </div>
            <Calendar className="h-10 w-10 text-green-500" />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(mockStats.classesAttended / mockStats.totalClasses) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Time Spent</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.floor(mockStats.totalTimeSpent / 60)}h {mockStats.totalTimeSpent % 60}m
              </p>
            </div>
            <Clock className="h-10 w-10 text-purple-500" />
          </div>
          <div className="mt-2 text-sm text-gray-600">
            This month
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Class Rank</p>
              <p className="text-2xl font-bold text-gray-900">
                #{mockStats.rank}
              </p>
            </div>
            <TrendingUp className="h-10 w-10 text-orange-500" />
          </div>
          <div className="mt-2 text-sm text-gray-600">
            of {mockStats.totalStudents} students
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-2xl mr-3">🏆</div>
            <div>
              <p className="font-medium text-gray-900">Top Performer</p>
              <p className="text-sm text-gray-600">Score above 90% in 5 assignments</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-2xl mr-3">🔥</div>
            <div>
              <p className="font-medium text-gray-900">{mockStats.streak}-Day Streak</p>
              <p className="text-sm text-gray-600">Consistent daily activity</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-2xl mr-3">⏱️</div>
            <div>
              <p className="font-medium text-gray-900">Fast Learner</p>
              <p className="text-sm text-gray-600">Complete assignments quickly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                  activity.type === 'assignment' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {activity.type === 'assignment' ? (
                    <span className="text-blue-600">📝</span>
                  ) : (
                    <span className="text-green-600">🎥</span>
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-600">
                    {activity.date.toLocaleDateString()} • {activity.duration}min
                  </p>
                </div>
              </div>
              {activity.type === 'assignment' && (
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  activity.score! >= 90
                    ? 'bg-green-100 text-green-800'
                    : activity.score! >= 75
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {activity.score}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;