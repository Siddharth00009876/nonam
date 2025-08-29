import React, { useState } from 'react';
import { Users, BookOpen, Clock, BarChart3, Plus, LogOut } from 'lucide-react';
import { useAuth } from '../../App';
import BatchManagement from '../teacher/BatchManagement';
import AssignmentCreation from '../teacher/AssignmentCreation';
import StudentProgress from '../teacher/StudentProgress';
import OnlineClassroom from '../teacher/OnlineClassroom';

const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('batches');
  const { user, logout } = useAuth();

  const tabs = [
    { id: 'batches', label: 'Batches', icon: Users },
    { id: 'assignments', label: 'Assignments', icon: BookOpen },
    { id: 'classes', label: 'Classes', icon: Clock },
    { id: 'progress', label: 'Progress', icon: BarChart3 }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'batches':
        return <BatchManagement />;
      case 'assignments':
        return <AssignmentCreation />;
      case 'classes':
        return <OnlineClassroom />;
      case 'progress':
        return <StudentProgress />;
      default:
        return <BatchManagement />;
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
                <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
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
        {/* Navigation Tabs */}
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

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;