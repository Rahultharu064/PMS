import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Grid3X3, 
  Calendar, 
  Bell, 
  Settings, 
  User,
  Clock,
  CheckCircle,
  AlertCircle,
  Wrench,
  Camera,
  MessageSquare,
  Filter,
  X,
  ChevronDown,
  Plus
} from 'lucide-react';

const HousekeepingDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [rooms, setRooms] = useState([
    { id: 1, number: '101', status: 'clean', floor: 1, housekeeper: 'Sarah Johnson', checkoutTime: null, notes: '', lastCleaned: '09:30 AM' },
    { id: 2, number: '102', status: 'needs-cleaning', floor: 1, housekeeper: 'Mike Chen', checkoutTime: '11:30 AM', notes: '', lastCleaned: null },
    { id: 3, number: '103', status: 'occupied', floor: 1, housekeeper: 'Sarah Johnson', checkoutTime: null, notes: '', lastCleaned: '08:45 AM' },
    { id: 4, number: '201', status: 'maintenance', floor: 2, housekeeper: 'Lisa Wong', checkoutTime: null, notes: 'AC needs repair', lastCleaned: null },
    { id: 5, number: '202', status: 'needs-cleaning', floor: 2, housekeeper: 'Mike Chen', checkoutTime: '10:15 AM', notes: '', lastCleaned: null },
    { id: 6, number: '203', status: 'clean', floor: 2, housekeeper: 'Lisa Wong', checkoutTime: null, notes: '', lastCleaned: '10:00 AM' },
    { id: 7, number: '301', status: 'needs-cleaning', floor: 3, housekeeper: 'Sarah Johnson', checkoutTime: '09:45 AM', notes: 'Extra towels requested', lastCleaned: null },
    { id: 8, number: '302', status: 'occupied', floor: 3, housekeeper: 'Mike Chen', checkoutTime: null, notes: '', lastCleaned: '07:30 AM' }
  ]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [filter, setFilter] = useState('all');

  // Initialize notifications
  useEffect(() => {
    setNotifications([
      { id: 1, message: 'Room 102 ready for cleaning - Guest checked out', time: '2 min ago', read: false },
      { id: 2, message: 'Room 301 marked as cleaned by Sarah', time: '15 min ago', read: false },
      { id: 3, message: 'Maintenance request for Room 201 AC', time: '1 hour ago', read: true }
    ]);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'clean': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'needs-cleaning': return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'occupied': return <User className="w-4 h-4 text-blue-600" />;
      case 'maintenance': return <Wrench className="w-4 h-4 text-orange-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'clean': return 'bg-green-50 border-green-200 text-green-800';
      case 'needs-cleaning': return 'bg-red-50 border-red-200 text-red-800';
      case 'occupied': return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'maintenance': return 'bg-orange-50 border-orange-200 text-orange-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const updateRoomStatus = (roomId, newStatus) => {
    setRooms(rooms.map(room => 
      room.id === roomId 
        ? { ...room, status: newStatus, lastCleaned: newStatus === 'clean' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : room.lastCleaned }
        : room
    ));

    // Add notification
    const room = rooms.find(r => r.id === roomId);
    if (room) {
      const newNotification = {
        id: Date.now(),
        message: `Room ${room.number} status updated to ${newStatus.replace('-', ' ')}`,
        time: 'Just now',
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);
    }
  };

  const addNote = (roomId, note) => {
    setRooms(rooms.map(room => 
      room.id === roomId ? { ...room, notes: note } : room
    ));
    setShowNoteModal(false);
    setNewNote('');
    setSelectedRoom(null);
  };

  const markNotificationRead = (notificationId) => {
    setNotifications(notifications.map(notif => 
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredRooms = rooms.filter(room => {
    if (filter === 'all') return true;
    return room.status === filter;
  });

  const sidebarItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'rooms', icon: Grid3X3, label: 'Room Status' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'staff', icon: User, label: 'Staff Assignment' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  const StatusCard = ({ room }) => (
    <div className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${getStatusColor(room.status)}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold">#{room.number}</span>
          {getStatusIcon(room.status)}
        </div>
        <div className="relative">
          <select
            value={room.status}
            onChange={(e) => updateRoomStatus(room.id, e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all"
          >
            <option value="clean">Clean</option>
            <option value="needs-cleaning">Needs Cleaning</option>
            <option value="occupied">Occupied</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Housekeeper:</span>
          <span className="font-medium">{room.housekeeper}</span>
        </div>
        
        {room.checkoutTime && (
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Checkout:</span>
            <span className="font-medium">{room.checkoutTime}</span>
          </div>
        )}
        
        {room.lastCleaned && (
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Last Cleaned:</span>
            <span className="font-medium text-green-600">{room.lastCleaned}</span>
          </div>
        )}
        
        {room.notes && (
          <div className="bg-white/50 p-2 rounded-lg">
            <span className="text-xs text-gray-700">{room.notes}</span>
          </div>
        )}
      </div>
      
      <div className="flex gap-2 mt-4">
        {room.status === 'needs-cleaning' && (
          <button
            onClick={() => updateRoomStatus(room.id, 'clean')}
            className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-1"
          >
            <CheckCircle className="w-4 h-4" />
            Mark Clean
          </button>
        )}
        
        <button
          onClick={() => {
            setSelectedRoom(room);
            setNewNote(room.notes);
            setShowNoteModal(true);
          }}
          className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all duration-200 flex items-center gap-1"
        >
          <MessageSquare className="w-4 h-4" />
          Note
        </button>
        
        <button className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all duration-200">
          <Camera className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Top Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              🏠 Housekeeping Dashboard
            </h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-sm text-gray-600">
              <div className="font-medium">Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <div className="text-xs">Shift: 8:00 AM - 4:00 PM</div>
            </div>
            
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
              >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-800">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map(notif => (
                      <div
                        key={notif.id}
                        className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-all ${!notif.read ? 'bg-blue-50' : ''}`}
                      >
                        <p className="text-sm text-gray-800">{notif.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">{notif.time}</span>
                          {!notif.read && (
                            <button
                              onClick={() => markNotificationRead(notif.id)}
                              className="text-xs text-blue-600 hover:text-blue-800"
                            >
                              Mark read
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2 text-sm">
              <User className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-800">Sarah Johnson</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white/80 backdrop-blur-md border-r border-gray-200 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Clean Rooms</p>
                      <p className="text-3xl font-bold text-green-600">{rooms.filter(r => r.status === 'clean').length}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Need Cleaning</p>
                      <p className="text-3xl font-bold text-red-600">{rooms.filter(r => r.status === 'needs-cleaning').length}</p>
                    </div>
                    <AlertCircle className="w-8 h-8 text-red-600" />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Occupied</p>
                      <p className="text-3xl font-bold text-blue-600">{rooms.filter(r => r.status === 'occupied').length}</p>
                    </div>
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Maintenance</p>
                      <p className="text-3xl font-bold text-orange-600">{rooms.filter(r => r.status === 'maintenance').length}</p>
                    </div>
                    <Wrench className="w-8 h-8 text-orange-600" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                    View All Rooms
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all">
                    Mark Multiple Clean
                  </button>
                  <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all">
                    Report Issue
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Room Status Board</h2>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-gray-600" />
                      <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                      >
                        <option value="all">All Rooms</option>
                        <option value="clean">Clean</option>
                        <option value="needs-cleaning">Needs Cleaning</option>
                        <option value="occupied">Occupied</option>
                        <option value="maintenance">Maintenance</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredRooms.map(room => (
                  <StatusCard key={room.id} room={room} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Cleaning Schedule</h2>
                <div className="space-y-4">
                  {rooms.filter(r => r.status === 'needs-cleaning').map(room => (
                    <div key={room.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <span className="font-bold text-lg">#{room.number}</span>
                        <div>
                          <p className="font-medium">{room.housekeeper}</p>
                          {room.checkoutTime && (
                            <p className="text-sm text-gray-600">Available since {room.checkoutTime}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateRoomStatus(room.id, 'clean')}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                        >
                          Mark Clean
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Staff Assignments</h2>
                <div className="space-y-6">
                  {['Sarah Johnson', 'Mike Chen', 'Lisa Wong'].map(housekeeper => (
                    <div key={housekeeper} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-lg mb-3">{housekeeper}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {rooms.filter(r => r.housekeeper === housekeeper).map(room => (
                          <div key={room.id} className={`p-3 rounded-lg border ${getStatusColor(room.status)}`}>
                            <div className="flex items-center justify-between">
                              <span className="font-medium">#{room.number}</span>
                              {getStatusIcon(room.status)}
                            </div>
                            <p className="text-sm mt-1 capitalize">{room.status.replace('-', ' ')}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Add Note - Room #{selectedRoom?.number}</h3>
              <button
                onClick={() => setShowNoteModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Enter notes about the room..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => addNote(selectedRoom.id, newNote)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
              >
                Save Note
              </button>
              <button
                onClick={() => setShowNoteModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HousekeepingDashboard;
