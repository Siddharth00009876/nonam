import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import { mockAssignments } from '../../utils/mockData';

interface AssignmentTakingProps {
  assignmentId: string;
  onComplete: () => void;
}

const AssignmentTaking: React.FC<AssignmentTakingProps> = ({ assignmentId, onComplete }) => {
  const assignment = mockAssignments.find(a => a.id === assignmentId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const [focusViolations, setFocusViolations] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (!assignment) return;
    
    const currentQuestion = assignment.questions[currentQuestionIndex];
    setTimeLeft(currentQuestion.timeLimit);
  }, [assignment, currentQuestionIndex]);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleNextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Anti-cheating: Window focus detection
  useEffect(() => {
    const handleFocus = () => {
      if (!isWindowFocused) {
        setIsWindowFocused(true);
      }
    };

    const handleBlur = () => {
      setIsWindowFocused(false);
      setFocusViolations(prev => prev + 1);
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);
    
    // Prevent right-click context menu
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);

    // Disable certain keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'a' || e.key === 's')) ||
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && e.key === 'I')
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isWindowFocused]);

  if (!assignment) {
    return <div>Assignment not found</div>;
  }

  const currentQuestion = assignment.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === assignment.questions.length - 1;

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Submit assignment
      const score = answers.reduce((acc, answer, index) => {
        return acc + (answer === assignment.questions[index].correctAnswer ? 1 : 0);
      }, 0);
      
      alert(`Assignment completed! Score: ${score}/${assignment.questions.length} (${Math.round(score / assignment.questions.length * 100)}%)`);
      onComplete();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Anti-cheating Warning */}
      {showWarning && (
        <div className="fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50 animate-pulse">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            <span>Warning: Focus violation detected!</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{assignment.title}</h1>
            <p className="text-gray-600">
              Question {currentQuestionIndex + 1} of {assignment.questions.length}
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <div className={`flex items-center px-3 py-2 rounded-lg ${
              timeLeft <= 10 ? 'bg-red-100 text-red-700' : 
              timeLeft <= 30 ? 'bg-yellow-100 text-yellow-700' : 
              'bg-blue-100 text-blue-700'
            }`}>
              <Clock className="h-4 w-4 mr-2" />
              <span className="font-mono text-lg">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
            {focusViolations > 0 && (
              <div className="flex items-center px-3 py-2 bg-red-100 text-red-700 rounded-lg">
                <AlertTriangle className="h-4 w-4 mr-2" />
                <span>{focusViolations} violations</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / assignment.questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left border rounded-lg transition-all ${
                answers[currentQuestionIndex] === index
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                  answers[currentQuestionIndex] === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {answers[currentQuestionIndex] === index && (
                    <div className="w-full h-full rounded-full bg-white scale-50" />
                  )}
                </div>
                <span className="font-medium mr-3">
                  {String.fromCharCode(65 + index)}.
                </span>
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevQuestion}
          disabled={currentQuestionIndex === 0}
          className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </button>

        <div className="flex space-x-3">
          {assignment.questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentQuestionIndex
                  ? 'bg-blue-600'
                  : answers[index] !== undefined
                  ? 'bg-green-400'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNextQuestion}
          disabled={answers[currentQuestionIndex] === undefined}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLastQuestion ? 'Submit' : 'Next'}
          {!isLastQuestion && <ArrowRight className="h-4 w-4 ml-2" />}
        </button>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="text-sm font-medium text-yellow-800 mb-2">Anti-cheating measures active:</h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Do not switch tabs or applications</li>
          <li>• Right-click and keyboard shortcuts are disabled</li>
          <li>• Each question has a time limit</li>
          <li>• Focus violations are being monitored</li>
        </ul>
      </div>
    </div>
  );
};

export default AssignmentTaking;