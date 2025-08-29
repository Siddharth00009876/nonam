import React from 'react';
import { BarChart3, TrendingUp, Clock, Award } from 'lucide-react';

const StudentProgress: React.FC = () => {
  const mockProgressData = [
    {
      studentId: '1',
      studentName: 'John Doe',
      studentCode: '12345',
      assignmentsCompleted: 8,
      totalAssignments: 10,
      averageScore: 85,
      timeSpent: 240, // minutes
      lastActive: '2 hours ago'
    },
    {
      studentId: '2',
      studentName: 'Jane Smith',
      studentCode: '67890',
      assignmentsCompleted: 9,
      totalAssignments: 10,
      averageScore: 92,
      timeSpent: 180,
      lastActive: '1 day ago'
    },
    {
      studentId: '3',
      studentName: 'Mike Johnson',
      studentCode: '11111',
      assignmentsCompleted: 6,
      totalAssignments: 10,
      averageScore: 78,
      timeSpent: 320,
      lastActive: '3 hours ago'
    }
  ];

  return (
    <div>
      <div className="flex items-center mb-6">
        <BarChart3 className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">Student Progress</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Students</p>
              <p className="text-3xl font-bold">{mockProgressData.length}</p>
            </div>
            <Award className="h-10 w-10 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Avg Completion</p>
              <p className="text-3xl font-bold">
                {Math.round(mockProgressData.reduce((acc, student) => 
                  acc + (student.assignmentsCompleted / student.totalAssignments * 100), 0
                ) / mockProgressData.length)}%
              </p>
            </div>
            <TrendingUp className="h-10 w-10 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Avg Score</p>
              <p className="text-3xl font-bold">
                {Math.round(mockProgressData.reduce((acc, student) => 
                  acc + student.averageScore, 0
                ) / mockProgressData.length)}%
              </p>
            </div>
            <BarChart3 className="h-10 w-10 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Total Time</p>
              <p className="text-3xl font-bold">
                {Math.floor(mockProgressData.reduce((acc, student) => 
                  acc + student.timeSpent, 0
                ) / 60)}h
              </p>
            </div>
            <Clock className="h-10 w-10 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Student Progress Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Individual Progress</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockProgressData.map((student) => (
                <tr key={student.studentId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {student.studentName}
                      </div>
                      <div className="text-sm text-gray-500">
                        Code: {student.studentCode}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-3">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${(student.assignmentsCompleted / student.totalAssignments) * 100}%`
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {student.assignmentsCompleted}/{student.totalAssignments}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      student.averageScore >= 90
                        ? 'bg-green-100 text-green-800'
                        : student.averageScore >= 75
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {student.averageScore}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {Math.floor(student.timeSpent / 60)}h {student.timeSpent % 60}m
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {student.lastActive}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentProgress;