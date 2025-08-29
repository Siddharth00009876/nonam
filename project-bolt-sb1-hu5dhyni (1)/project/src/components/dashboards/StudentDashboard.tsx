import React, { useState } from 'react';
import { BookOpen, FileText, Clock, Award, LogOut } from 'lucide-react';
import { useAuth } from '../../App';
import AssignmentsList from '../student/AssignmentsList';
import AssignmentTaking from '../student/AssignmentTaking';
import ClassSchedule from '../student/ClassSchedule';
import StudentProfile from '../student/StudentProfile';

const StudentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('assignments');
  const [takingAssignment, setTakingAssignment] = useState<string | null>(null);
  const { user, logout } = useAuth();

  const tabs = [
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'classes', label: 'Classes', icon: Clock },
    { id: 'profile', label: 'Profile', icon: Award }
  ];

  const renderContent = () => {
    if (takingAssignment) {
      return (
        <AssignmentTaking 
          assignmentId={takingAssignment}
          onComplete={() => setTakingAssignment(null)}
        />
      );
    }

    switch (activeTab) {
      case 'assignments':
        return <AssignmentsList onTakeAssignment={setTakingAssignment} />;
      case 'classes':
        return <ClassSchedule />;
      case 'profile':
        return <StudentProfile />;
      default:
        return <AssignmentsList onTakeAssignment={setTakingAssignment} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                <p className="text-sm text-gray-600">
                  Welcome back, {user?.name} ({user?.studentCode})
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!takingAssignment && (
          /* Navigation Tabs */
          <nav className="flex space-x-8 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;