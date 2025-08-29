import React from 'react';
import { Clock, Calendar, PlayCircle, CheckCircle } from 'lucide-react';
import { mockAssignments } from '../../utils/mockData';

interface AssignmentsListProps {
  onTakeAssignment: (assignmentId: string) => void;
}

const AssignmentsList: React.FC<AssignmentsListProps> = ({ onTakeAssignment }) => {
  const assignments = mockAssignments;

  const getStatusColor = (dueDate: Date, isCompleted: boolean) => {
    if (isCompleted) return 'bg-green-100 text-green-800';
    
    const now = new Date();
    const timeDiff = dueDate.getTime() - now.getTime();
    const hoursLeft = timeDiff / (1000 * 3600);
    
    if (hoursLeft < 24) return 'bg-red-100 text-red-800';
    if (hoursLeft < 72) return 'bg-yellow-100 text-yellow-800';
    return 'bg-blue-100 text-blue-800';
  };

  const getStatusText = (dueDate: Date, isCompleted: boolean) => {
    if (isCompleted) return 'Completed';
    
    const now = new Date();
    const timeDiff = dueDate.getTime() - now.getTime();
    const hoursLeft = Math.floor(timeDiff / (1000 * 3600));
    
    if (hoursLeft < 0) return 'Overdue';
    if (hoursLeft < 24) return `${hoursLeft}h left`;
    return 'Active';
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Assignments</h2>
      
      <div className="space-y-4">
        {assignments.map((assignment) => {
          const isCompleted = Math.random() > 0.5; // Mock completion status
          
          return (
            <div key={assignment.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                  <p className="text-gray-600 mt-1">{assignment.description}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(assignment.dueDate, isCompleted)}`}>
                  {getStatusText(assignment.dueDate, isCompleted)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Due: {assignment.dueDate.toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {Math.floor(assignment.totalTime / 60)}m {assignment.totalTime % 60}s
                </div>
                <div className="flex items-center">
                  <span className="mr-2">📝</span>
                  {assignment.questions.length} questions
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                {isCompleted ? (
                  <div className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-md">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Completed
                  </div>
                ) : (
                  <button
                    onClick={() => onTakeAssignment(assignment.id)}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Take Assignment
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {assignments.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-gray-200 rounded-full flex items-center justify-center">
              📚
            </div>
          </div>
          <p className="text-gray-500 text-lg">No assignments available</p>
          <p className="text-gray-400 text-sm mt-1">Check back later for new assignments</p>
        </div>
      )}
    </div>
  );
};

export default AssignmentsList;