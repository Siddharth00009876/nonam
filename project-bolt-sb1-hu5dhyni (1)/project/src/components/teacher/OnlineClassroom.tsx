import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Clock, Video, Plus, Users, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, Share, Settings } from 'lucide-react';

// Mock data for batches
const mockBatches = [
  { id: '1', name: 'Mathematics Class 10', students: [{ id: '1', name: 'John' }, { id: '2', name: 'Jane' }] },
  { id: '2', name: 'Physics Class 12', students: [{ id: '3', name: 'Mike' }, { id: '4', name: 'Sarah' }] },
  { id: '3', name: 'Chemistry Class 11', students: [{ id: '5', name: 'Alex' }, { id: '6', name: 'Emma' }] }
];

interface OnlineClass {
  id: string;
  title: string;
  description: string;
  batchId: string;
  teacherId: string;
  scheduledAt: Date;
  duration: number;
  status: 'scheduled' | 'live' | 'completed';
}

interface VideoCallState {
  isInCall: boolean;
  isMuted: boolean;
  isVideoOff: boolean;
  participants: Array<{
    id: string;
    name: string;
    isMuted: boolean;
    isVideoOff: boolean;
  }>;
  messages: Array<{
    id: string;
    sender: string;
    message: string;
    timestamp: Date;
  }>;
  showChat: boolean;
}

const OnlineClassroom: React.FC = () => {
  const [classes, setClasses] = useState<OnlineClass[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activeClass, setActiveClass] = useState<OnlineClass | null>(null);
  const [videoCall, setVideoCall] = useState<VideoCallState>({
    isInCall: false,
    isMuted: false,
    isVideoOff: false,
    participants: [],
    messages: [],
    showChat: false
  });
  const [chatMessage, setChatMessage] = useState('');
  const [newClass, setNewClass] = useState({
    title: '',
    description: '',
    batchId: '',
    scheduledAt: '',
    duration: 60
  });

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localStream = useRef<MediaStream | null>(null);

  // Initialize video stream
  const initializeVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      localStream.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Simulate remote participants joining
      const batch = mockBatches.find(b => b.id === activeClass?.batchId);
      const participants = batch?.students.map(student => ({
        id: student.id,
        name: student.name,
        isMuted: Math.random() > 0.5,
        isVideoOff: Math.random() > 0.7
      })) || [];

      setVideoCall(prev => ({
        ...prev,
        isInCall: true,
        participants
      }));

    } catch (error) {
      console.error('Error accessing media devices:', error);
      alert('Could not access camera/microphone. Please check permissions.');
    }
  };

  // Stop video stream
  const stopVideo = () => {
    if (localStream.current) {
      localStream.current.getTracks().forEach(track => track.stop());
      localStream.current = null;
    }
    
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    
    const onlineClass: OnlineClass = {
      id: Date.now().toString(),
      title: newClass.title,
      description: newClass.description,
      batchId: newClass.batchId,
      teacherId: 'teacher-1',
      scheduledAt: new Date(newClass.scheduledAt),
      duration: newClass.duration,
      status: 'scheduled'
    };

    setClasses([...classes, onlineClass]);
    setNewClass({
      title: '',
      description: '',
      batchId: '',
      scheduledAt: '',
      duration: 60
    });
    setShowCreateForm(false);
  };

  const startClass = async (classItem: OnlineClass) => {
    setActiveClass(classItem);
    
    // Update class status to live
    setClasses(prev => 
      prev.map(c => 
        c.id === classItem.id ? { ...c, status: 'live' } : c
      )
    );

    await initializeVideo();
  };

  const endClass = () => {
    if (activeClass) {
      // Update class status to completed
      setClasses(prev => 
        prev.map(c => 
          c.id === activeClass.id ? { ...c, status: 'completed' } : c
        )
      );
    }

    stopVideo();
    setActiveClass(null);
    setVideoCall({
      isInCall: false,
      isMuted: false,
      isVideoOff: false,
      participants: [],
      messages: [],
      showChat: false
    });
  };

  const toggleMute = () => {
    if (localStream.current) {
      const audioTrack = localStream.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = videoCall.isMuted;
        setVideoCall(prev => ({ ...prev, isMuted: !prev.isMuted }));
      }
    }
  };

  const toggleVideo = () => {
    if (localStream.current) {
      const videoTrack = localStream.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = videoCall.isVideoOff;
        setVideoCall(prev => ({ ...prev, isVideoOff: !prev.isVideoOff }));
      }
    }
  };

  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        sender: 'Teacher',
        message: chatMessage.trim(),
        timestamp: new Date()
      };

      setVideoCall(prev => ({
        ...prev,
        messages: [...prev.messages, newMessage]
      }));
      setChatMessage('');
    }
  };

  const getStatusColor = (status: OnlineClass['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'live':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  // Video Call Interface
  if (videoCall.isInCall && activeClass) {
    const batch = mockBatches.find(b => b.id === activeClass.batchId);
    
    return (
      <div className="fixed inset-0 bg-gray-900 z-50">
        {/* Header */}
        <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">{activeClass.title}</h2>
            <p className="text-sm text-gray-300">{batch?.name} • {videoCall.participants.length + 1} participants</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setVideoCall(prev => ({ ...prev, showChat: !prev.showChat }))}
              className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600">
              <Share className="h-5 w-5" />
            </button>
            <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex h-full">
          {/* Main Video Area */}
          <div className="flex-1 p-4">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 h-full">
              {/* Teacher Video (Main) */}
              <div className="col-span-2 lg:col-span-2 bg-gray-800 rounded-lg relative overflow-hidden">
                <video
                  ref={localVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg">
                  Teacher (You)
                </div>
                {videoCall.isVideoOff && (
                  <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
                    <VideoOff className="h-12 w-12 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Student Videos */}
              <div className="space-y-4 overflow-y-auto">
                {videoCall.participants.map((participant) => (
                  <div key={participant.id} className="bg-gray-800 rounded-lg aspect-video relative overflow-hidden">
                    {participant.isVideoOff ? (
                      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-white font-semibold">
                              {participant.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <p className="text-white text-sm">{participant.name}</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                          {participant.name}
                        </div>
                      </>
                    )}
                    {participant.isMuted && (
                      <div className="absolute top-2 right-2 bg-red-600 p-1 rounded">
                        <MicOff className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
              <button
                onClick={toggleMute}
                className={`p-3 rounded-full ${videoCall.isMuted ? 'bg-red-600' : 'bg-gray-700'} hover:bg-opacity-80 text-white`}
              >
                {videoCall.isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
              </button>
              <button
                onClick={toggleVideo}
                className={`p-3 rounded-full ${videoCall.isVideoOff ? 'bg-red-600' : 'bg-gray-700'} hover:bg-opacity-80 text-white`}
              >
                {videoCall.isVideoOff ? <VideoOff className="h-6 w-6" /> : <Video className="h-6 w-6" />}
              </button>
              <button
                onClick={endClass}
                className="p-3 rounded-full bg-red-600 hover:bg-red-700 text-white"
              >
                <PhoneOff className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Chat Sidebar */}
          {videoCall.showChat && (
            <div className="w-80 bg-white border-l flex flex-col">
              <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold">Class Chat</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {videoCall.messages.map((msg) => (
                  <div key={msg.id} className="bg-gray-100 rounded-lg p-3">
                    <div className="font-semibold text-sm text-blue-600">{msg.sender}</div>
                    <div className="text-gray-800">{msg.message}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {msg.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                ))}
                {videoCall.messages.length === 0 && (
                  <div className="text-center text-gray-500 mt-8">
                    No messages yet. Start the conversation!
                  </div>
                )}
              </div>

              <div className="p-4 border-t bg-gray-50">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={sendChatMessage}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Main Classroom Interface
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Video className="h-6 w-6 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900">Online Classes</h2>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Schedule Class
        </button>
      </div>

      {/* Create Class Form */}
      {showCreateForm && (
        <div className="mb-6 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Schedule New Class</h3>
          
          <form onSubmit={handleCreateClass} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Class Title
                </label>
                <input
                  type="text"
                  required
                  value={newClass.title}
                  onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Batch
                </label>
                <select
                  required
                  value={newClass.batchId}
                  onChange={(e) => setNewClass({ ...newClass, batchId: e.target.value })}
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
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                required
                value={newClass.description}
                onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scheduled Date & Time
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newClass.scheduledAt}
                  onChange={(e) => setNewClass({ ...newClass, scheduledAt: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  min="15"
                  max="180"
                  required
                  value={newClass.duration}
                  onChange={(e) => setNewClass({ ...newClass, duration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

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
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Schedule Class
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Classes List */}
      <div className="space-y-4">
        {classes.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No classes scheduled yet.</p>
          </div>
        ) : (
          classes.map((classItem) => {
            const batch = mockBatches.find(b => b.id === classItem.batchId);
            return (
              <div key={classItem.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{classItem.title}</h3>
                    <p className="text-gray-600 mt-1">{classItem.description}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(classItem.status)}`}>
                    {classItem.status.charAt(0).toUpperCase() + classItem.status.slice(1)}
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
                    {batch?.name} ({batch?.students.length || 0} students)
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  {classItem.status === 'scheduled' && (
                    <>
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                        Edit
                      </button>
                      <button 
                        onClick={() => startClass(classItem)}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Start Class
                      </button>
                    </>
                  )}
                  {classItem.status === 'live' && (
                    <button 
                      onClick={endClass}
                      className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      End Class
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default OnlineClassroom;