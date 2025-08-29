import React, { useState } from 'react';
import { Plus, Clock, Trash2, Save } from 'lucide-react';
import { mockBatches } from '../../utils/mockData';
import { Assignment, Question } from '../../types';

const AssignmentCreation: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    batchId: '',
    dueDate: '',
    questions: [] as Question[]
  });

  const [currentQuestion, setCurrentQuestion] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    timeLimit: 30
  });

  const handleAddQuestion = () => {
    if (!currentQuestion.text || currentQuestion.options.some(opt => !opt.trim())) {
      alert('Please fill all question fields');
      return;
    }

    const question: Question = {
      id: Date.now().toString(),
      text: currentQuestion.text,
      options: currentQuestion.options,
      correctAnswer: currentQuestion.correctAnswer,
      timeLimit: currentQuestion.timeLimit
    };

    setNewAssignment({
      ...newAssignment,
      questions: [...newAssignment.questions, question]
    });

    setCurrentQuestion({
      text: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      timeLimit: 30
    });
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newAssignment.questions.length === 0) {
      alert('Please add at least one question');
      return;
    }

    const assignment: Assignment = {
      id: Date.now().toString(),
      title: newAssignment.title,
      description: newAssignment.description,
      questions: newAssignment.questions,
      batchId: newAssignment.batchId,
      teacherId: 'teacher-1',
      dueDate: new Date(newAssignment.dueDate),
      totalTime: newAssignment.questions.reduce((acc, q) => acc + q.timeLimit, 0),
      isActive: true,
      createdAt: new Date()
    };

    setAssignments([...assignments, assignment]);
    setNewAssignment({
      title: '',
      description: '',
      batchId: '',
      dueDate: '',
      questions: []
    });
    setShowCreateForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Assignment Management</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Assignment
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-6 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Create New Assignment</h3>
          
          <form onSubmit={handleCreateAssignment} className="space-y-6">
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assignment Title
                </label>
                <input
                  type="text"
                  required
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due Date
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newAssignment.dueDate}
                  onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Batch
              </label>
              <select
                required
                value={newAssignment.batchId}
                onChange={(e) => setNewAssignment({ ...newAssignment, batchId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a batch</option>
                {mockBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name} ({batch.students.length} students)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                required
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
            </div>

            {/* Question Creation */}
            <div className="border border-gray-300 rounded-lg p-4">
              <h4 className="text-md font-semibold mb-3">Add Question</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Question Text
                  </label>
                  <input
                    type="text"
                    value={currentQuestion.text}
                    onChange={(e) => setCurrentQuestion({ ...currentQuestion, text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your question"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Option {index + 1}
                        {index === currentQuestion.correctAnswer && (
                          <span className="text-green-600 ml-1">(Correct)</span>
                        )}
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...currentQuestion.options];
                            newOptions[index] = e.target.value;
                            setCurrentQuestion({ ...currentQuestion, options: newOptions });
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          type="button"
                          onClick={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: index })}
                          className={`px-3 py-2 rounded-md transition-colors ${
                            index === currentQuestion.correctAnswer
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          ✓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time Limit (seconds)
                    </label>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        min="10"
                        max="300"
                        value={currentQuestion.timeLimit}
                        onChange={(e) => setCurrentQuestion({ ...currentQuestion, timeLimit: parseInt(e.target.value) })}
                        className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="flex-1 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddQuestion}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Question
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions List */}
            {newAssignment.questions.length > 0 && (
              <div>
                <h4 className="text-md font-semibold mb-3">
                  Questions Added ({newAssignment.questions.length})
                </h4>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {newAssignment.questions.map((question, index) => (
                    <div key={question.id} className="p-3 bg-white border border-gray-200 rounded-md">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">
                            {index + 1}. {question.text}
                          </p>
                          <div className="mt-1 text-sm text-gray-600">
                            Correct: {question.options[question.correctAnswer]} | 
                            Time: {question.timeLimit}s
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setNewAssignment({
                              ...newAssignment,
                              questions: newAssignment.questions.filter(q => q.id !== question.id)
                            });
                          }}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Save className="h-4 w-4 mr-2" />
                Create Assignment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No assignments created yet.</p>
          </div>
        ) : (
          assignments.map((assignment) => (
            <div key={assignment.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                  <p className="text-gray-600 mt-1">{assignment.description}</p>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <span>{assignment.questions.length} questions</span>
                    <span>{Math.floor(assignment.totalTime / 60)}m {assignment.totalTime % 60}s total</span>
                    <span>Due: {assignment.dueDate.toLocaleDateString()}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${
                  assignment.isActive
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {assignment.isActive ? 'Active' : 'Inactive'}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AssignmentCreation;