import React, { useState } from 'react';
import { Plus, Users, Search, Mail } from 'lucide-react';
import { mockBatches, mockStudents } from '../../utils/mockData';
import { Batch, Student } from '../../types';

const BatchManagement: React.FC = () => {
  const [batches, setBatches] = useState<Batch[]>(mockBatches);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [newBatch, setNewBatch] = useState({
    name: '',
    description: ''
  });
  const [studentSearch, setStudentSearch] = useState('');

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const batch: Batch = {
      id: Date.now().toString(),
      name: newBatch.name,
      description: newBatch.description,
      teacherId: 'teacher-1',
      students: [],
      createdAt: new Date()
    };
    setBatches([...batches, batch]);
    setNewBatch({ name: '', description: '' });
    setShowCreateForm(false);
  };

  const addStudentToBatch = (batchId: string, studentCodeOrEmail: string) => {
    const student = mockStudents.find(s => 
      s.studentCode === studentCodeOrEmail || s.email === studentCodeOrEmail
    );
    
    if (!student) {
      alert('Student not found');
      return;
    }

    setBatches(batches.map(batch => {
      if (batch.id === batchId) {
        const isAlreadyAdded = batch.students.some(s => s.id === student.id);
        if (!isAlreadyAdded) {
          return { ...batch, students: [...batch.students, student] };
        }
      }
      return batch;
    }));
    setStudentSearch('');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Batch Management</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Batch
        </button>
      </div>

      {/* Create Batch Form */}
      {showCreateForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <form onSubmit={handleCreateBatch} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Batch Name
              </label>
              <input
                type="text"
                required
                value={newBatch.name}
                onChange={(e) => setNewBatch({ ...newBatch, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                required
                value={newBatch.description}
                onChange={(e) => setNewBatch({ ...newBatch, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Create Batch
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Batches List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch) => (
          <div
            key={batch.id}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedBatch(selectedBatch === batch.id ? null : batch.id)}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{batch.name}</h3>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 mr-1" />
                {batch.students.length}
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">{batch.description}</p>
            
            {selectedBatch === batch.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                {/* Add Student Form */}
                <div className="mb-4">
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Student code or email"
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      onClick={() => addStudentToBatch(batch.id, studentSearch)}
                      disabled={!studentSearch.trim()}
                      className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Students List */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-900">Students</h4>
                  {batch.students.length === 0 ? (
                    <p className="text-sm text-gray-500">No students added yet</p>
                  ) : (
                    <div className="space-y-1">
                      {batch.students.map((student) => (
                        <div
                          key={student.id}
                          className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-md"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-900">{student.name}</p>
                            <p className="text-xs text-gray-600">{student.studentCode}</p>
                          </div>
                          <Mail className="h-4 w-4 text-gray-400" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BatchManagement;