import React, { useState, useEffect } from 'react';
import { 
  Bell, Search, Plus, User, Bed, Calendar, CreditCard, 
  LogIn, LogOut, Settings, Menu, X, Eye, Edit, Trash2,
  Phone, Mail, MapPin, Users, DollarSign, TrendingUp,
  CheckCircle, Clock, AlertTriangle, Home, Filter,
  Download, PrinterIcon, Star, Wifi, Car, Coffee,
  Tv, AirVent, ChevronRight, ChevronDown, Check
} from 'lucide-react';

const HotelPMSDashboard = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(3);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [reservationStep, setReservationStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');

  // Sample data
  const guests = [
    { id: 1, name: 'John Smith', room: '101', phone: '+1-555-0123', email: 'john@email.com', status: 'checked-in', avatar: '👨' },
    { id: 2, name: 'Sarah Johnson', room: '205', phone: '+1-555-0124', email: 'sarah@email.com', status: 'checked-out', avatar: '👩' },
    { id: 3, name: 'Mike Chen', room: '307', phone: '+1-555-0125', email: 'mike@email.com', status: 'reserved', avatar: '👨‍💼' },
  ];

  const rooms = [
    { id: 101, type: 'Standard', status: 'occupied', guest: 'John Smith', price: 120, amenities: ['wifi', 'tv', 'ac'] },
    { id: 102, type: 'Standard', status: 'available', guest: null, price: 120, amenities: ['wifi', 'tv', 'ac'] },
    { id: 201, type: 'Deluxe', status: 'maintenance', guest: null, price: 180, amenities: ['wifi', 'tv', 'ac', 'minibar'] },
    { id: 205, type: 'Deluxe', status: 'cleaning', guest: null, price: 180, amenities: ['wifi', 'tv', 'ac', 'minibar'] },
    { id: 301, type: 'Suite', status: 'available', guest: null, price: 300, amenities: ['wifi', 'tv', 'ac', 'minibar', 'balcony'] },
  ];

  const todayBookings = [
    { id: 1, guest: 'Alice Wilson', room: '102', time: '14:00', type: 'check-in' },
    { id: 2, guest: 'Bob Taylor', room: '205', time: '11:00', type: 'check-out' },
    { id: 3, guest: 'Carol Davis', room: '301', time: '15:30', type: 'check-in' },
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'guests', label: 'Guest Management', icon: User },
    { id: 'rooms', label: 'Room & Availability', icon: Bed },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'payments', label: 'Payments & Billing', icon: CreditCard },
    { id: 'checkin', label: 'Check-in / Check-out', icon: LogIn },
    { id: 'tasks', label: 'Daily Task List', icon: CheckCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status) => {
    const colors = {
      'occupied': 'bg-red-100 text-red-800 border-red-200',
      'available': 'bg-green-100 text-green-800 border-green-200',
      'maintenance': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'cleaning': 'bg-blue-100 text-blue-800 border-blue-200',
      'reserved': 'bg-purple-100 text-purple-800 border-purple-200',
      'checked-in': 'bg-green-100 text-green-800 border-green-200',
      'checked-out': 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getAmenityIcon = (amenity) => {
    const icons = {
      wifi: <Wifi className="w-4 h-4" />,
      tv: <Tv className="w-4 h-4" />,
      ac: <AirVent className="w-4 h-4" />,
      minibar: <Coffee className="w-4 h-4" />,
      parking: <Car className="w-4 h-4" />,
      balcony: <Home className="w-4 h-4" />,
    };
    return icons[amenity] || <Star className="w-4 h-4" />;
  };

  const AnimatedCard = ({ children, className = "", delay = 0, onClick }) => (
    <div 
      className={`transform transition-all duration-500 hover:scale-105 hover:shadow-lg ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      onClick={onClick}
    >
      {children}
    </div>
  );

  const TopNavigation = () => (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#2F5233] rounded-lg flex items-center justify-center">
              <Bed className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1C1C1C]">GreenLeaf Hotel</h1>
              <p className="text-sm text-gray-600">Front Office System</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex space-x-2">
            <button className="bg-[#2F5233] text-white px-4 py-2 rounded-lg hover:bg-[#1F3523] transition-colors flex items-center space-x-2">
              <Search className="w-4 h-4" />
              <span>Search Guest</span>
            </button>
            <button className="bg-[#A6CF98] text-[#1C1C1C] px-4 py-2 rounded-lg hover:bg-[#96BF88] transition-colors flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Booking</span>
            </button>
          </div>
          
          <div className="relative">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FFD670] text-[#1C1C1C] text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {notifications}
                </span>
              )}
            </button>
          </div>
          
          <div className="w-8 h-8 bg-[#A6CF98] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#96BF88] transition-colors">
            <User className="w-5 h-5 text-[#1C1C1C]" />
          </div>
        </div>
      </div>
    </header>
  );

  const Sidebar = () => (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      sidebarOpen ? 'w-64' : 'w-16'
    } fixed left-0 top-16 bottom-0 z-40 overflow-hidden`}>
      <nav className="p-4 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                activeModule === item.id 
                  ? 'bg-[#2F5233] text-white shadow-md' 
                  : 'hover:bg-[#F8FFF4] text-gray-700 hover:text-[#2F5233]'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && (
                <span className="font-medium transition-opacity duration-200">
                  {item.label}
                </span>
              )}
              {!sidebarOpen && (
                <div className="absolute left-16 bg-gray-800 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );

  const Dashboard = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1C1C1C]">Dashboard Overview</h2>
        <div className="text-sm text-gray-600">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatedCard className="bg-white p-6 rounded-xl border border-gray-200" delay={100}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Rooms</p>
              <p className="text-3xl font-bold text-[#1C1C1C]">{rooms.length}</p>
            </div>
            <div className="w-12 h-12 bg-[#2F5233] rounded-lg flex items-center justify-center">
              <Bed className="w-6 h-6 text-white" />
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="bg-white p-6 rounded-xl border border-gray-200" delay={200}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Occupied</p>
              <p className="text-3xl font-bold text-[#1C1C1C]">
                {rooms.filter(r => r.status === 'occupied').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="bg-white p-6 rounded-xl border border-gray-200" delay={300}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Available</p>
              <p className="text-3xl font-bold text-[#1C1C1C]">
                {rooms.filter(r => r.status === 'available').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard className="bg-white p-6 rounded-xl border border-gray-200" delay={400}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Revenue Today</p>
              <p className="text-3xl font-bold text-[#1C1C1C]">$2,450</p>
            </div>
            <div className="w-12 h-12 bg-[#A6CF98] rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-[#1C1C1C]" />
            </div>
          </div>
        </AnimatedCard>
      </div>

      {/* Today's Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatedCard className="bg-white rounded-xl border border-gray-200" delay={500}>
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-[#1C1C1C]">Today's Check-ins & Check-outs</h3>
          </div>
          <div className="p-6 space-y-4">
            {todayBookings.map((booking, index) => (
              <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg bg-[#F8FFF4] hover:bg-[#A6CF98]/20 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    booking.type === 'check-in' ? 'bg-green-500' : 'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-[#1C1C1C]">{booking.guest}</p>
                    <p className="text-sm text-gray-600">Room {booking.room}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#1C1C1C]">{booking.time}</p>
                  <p className="text-xs text-gray-600 capitalize">{booking.type}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedCard>

        <AnimatedCard className="bg-white rounded-xl border border-gray-200" delay={600}>
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-[#1C1C1C]">Room Status Overview</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              {['available', 'occupied', 'maintenance', 'cleaning'].map((status) => {
                const count = rooms.filter(r => r.status === status).length;
                return (
                  <div key={status} className="text-center p-4 rounded-lg bg-[#F8FFF4]">
                    <p className="text-2xl font-bold text-[#1C1C1C]">{count}</p>
                    <p className="text-sm text-gray-600 capitalize">{status}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  );

  const GuestManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1C1C1C]">Guest Management</h2>
        <button 
          onClick={() => setShowGuestModal(true)}
          className="bg-[#2F5233] text-white px-4 py-2 rounded-lg hover:bg-[#1F3523] transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Guest</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search guests by name, room, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent transition-all"
            />
          </div>
          <div className="flex space-x-2">
            <select 
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
            >
              <option value="all">All Guests</option>
              <option value="checked-in">Checked In</option>
              <option value="checked-out">Checked Out</option>
              <option value="reserved">Reserved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Guest List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guests.map((guest, index) => (
          <AnimatedCard 
            key={guest.id} 
            className="bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer"
            delay={index * 100}
            onClick={() => setSelectedGuest(guest)}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-[#A6CF98] rounded-full flex items-center justify-center text-2xl">
                  {guest.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1C1C1C]">{guest.name}</h3>
                  <p className="text-sm text-gray-600">Room {guest.room}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(guest.status)}`}>
                  {guest.status.replace('-', ' ')}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{guest.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{guest.email}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-[#A6CF98] text-[#1C1C1C] py-2 rounded-lg hover:bg-[#96BF88] transition-colors flex items-center justify-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-1">
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );

  const RoomManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1C1C1C]">Room & Availability</h2>
        <button className="bg-[#2F5233] text-white px-4 py-2 rounded-lg hover:bg-[#1F3523] transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Room</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {rooms.map((room, index) => (
          <AnimatedCard 
            key={room.id} 
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            delay={index * 100}
          >
            <div className="relative">
              <div className={`h-32 ${
                room.status === 'available' ? 'bg-gradient-to-br from-green-400 to-green-600' :
                room.status === 'occupied' ? 'bg-gradient-to-br from-red-400 to-red-600' :
                room.status === 'maintenance' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                'bg-gradient-to-br from-blue-400 to-blue-600'
              }`}>
                <div className="absolute top-4 left-4">
                  <span className="text-white text-2xl font-bold">#{room.id}</span>
                  <p className="text-white/80 text-sm">{room.type}</p>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(room.status)}`}>
                    {room.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-[#1C1C1C]">${room.price}/night</span>
                <div className="flex space-x-1">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <div key={i} className="w-6 h-6 bg-[#F8FFF4] rounded flex items-center justify-center">
                      {getAmenityIcon(amenity)}
                    </div>
                  ))}
                </div>
              </div>
              
              {room.guest && (
                <div className="mb-3 p-2 bg-[#F8FFF4] rounded-lg">
                  <p className="text-sm font-medium text-[#1C1C1C]">Current Guest:</p>
                  <p className="text-sm text-gray-600">{room.guest}</p>
                </div>
              )}
              
              <div className="flex space-x-2">
                <button className="flex-1 bg-[#A6CF98] text-[#1C1C1C] py-2 rounded-lg hover:bg-[#96BF88] transition-colors text-sm">
                  Manage
                </button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );

  const CheckInOut = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#1C1C1C]">Check-in / Check-out</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Check-in Panel */}
        <AnimatedCard className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 bg-green-50">
            <h3 className="text-lg font-semibold text-[#1C1C1C] flex items-center space-x-2">
              <LogIn className="w-5 h-5 text-green-600" />
              <span>Check-in</span>
            </h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Booking</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Booking ID or Guest Name"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Assign Room</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                <option>Select Available Room</option>
                {rooms.filter(r => r.status === 'available').map(room => (
                  <option key={room.id} value={room.id}>Room {room.id} - {room.type}</option>
                ))}
              </select>
            </div>
            
            <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
              <Check className="w-5 h-5" />
              <span>Complete Check-in</span>
            </button>
            
            <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
              <PrinterIcon className="w-5 h-5" />
              <span>Print Key Card</span>
            </button>
          </div>
        </AnimatedCard>

        {/* Check-out Panel */}
        <AnimatedCard className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 bg-blue-50">
            <h3 className="text-lg font-semibold text-[#1C1C1C] flex items-center space-x-2">
              <LogOut className="w-5 h-5 text-blue-600" />
              <span>Check-out</span>
            </h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Room Number</label>
              <input
                type="text"
                placeholder="Enter room number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-[#1C1C1C] mb-2">Billing Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Room Charges (2 nights)</span>
                  <span>$240.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Tax</span>
                  <span>$24.00</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-medium">
                  <span>Total</span>
                  <span>$264.00</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
              <Check className="w-5 h-5" />
              <span>Complete Check-out</span>
            </button>
            
            <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Download Receipt</span>
            </button>
          </div>
        </AnimatedCard>
      </div>
    </div>
  );

  const Reservations = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1C1C1C]">Reservations</h2>
        <button 
          onClick={() => setShowReservationModal(true)}
          className="bg-[#2F5233] text-white px-4 py-2 rounded-lg hover:bg-[#1F3523] transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Reservation</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#1C1C1C]">Current Reservations</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-in</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-out</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {guests.map((guest, index) => (
                <tr key={guest.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-[#A6CF98] rounded-full flex items-center justify-center text-sm mr-3">
                        {guest.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1C1C1C]">{guest.name}</div>
                        <div className="text-sm text-gray-500">{guest.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Room {guest.room}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Today 2:00 PM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Tomorrow 11:00 AM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(guest.status)}`}>
                      {guest.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-[#2F5233] hover:text-[#1F3523]">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const Payments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1C1C1C]">Payments & Billing</h2>
        <button className="bg-[#2F5233] text-white px-4 py-2 rounded-lg hover:bg-[#1F3523] transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Invoice</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-[#1C1C1C]">Recent Transactions</h3>
            </div>
            <div className="p-6 space-y-4">
              {[
                { id: 'INV-001', guest: 'John Smith', amount: 240, status: 'paid', date: 'Today' },
                { id: 'INV-002', guest: 'Sarah Johnson', amount: 180, status: 'pending', date: 'Yesterday' },
                { id: 'INV-003', guest: 'Mike Chen', amount: 300, status: 'overdue', date: '2 days ago' },
              ].map((transaction, index) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#A6CF98] rounded-full flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-[#1C1C1C]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1C1C1C]">{transaction.id}</p>
                      <p className="text-sm text-gray-600">{transaction.guest}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-[#1C1C1C]">${transaction.amount}</p>
                    <p className="text-sm text-gray-600">{transaction.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    transaction.status === 'paid' ? 'bg-green-100 text-green-800' :
                    transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">Payment Methods</h3>
            <div className="space-y-3">
              {['Credit Card', 'Cash', 'Bank Transfer', 'Digital Wallet'].map((method, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <span className="text-sm text-gray-700">{method}</span>
                  <CreditCard className="w-4 h-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">Today's Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Revenue</span>
                <span className="font-medium text-[#1C1C1C]">$2,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Pending Payments</span>
                <span className="font-medium text-yellow-600">$480</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Completed</span>
                <span className="font-medium text-green-600">$1,970</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'guests':
        return <GuestManagement />;
      case 'rooms':
        return <RoomManagement />;
      case 'reservations':
        return <Reservations />;
      case 'payments':
        return <Payments />;
      case 'checkin':
        return <CheckInOut />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FFF4]">
      <TopNavigation />
      <Sidebar />
      
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Content */}
      <main className={`transition-all duration-300 ${
        sidebarOpen ? 'ml-64' : 'ml-16'
      } pt-6 px-6 pb-6`}>
        <div className="max-w-7xl mx-auto">
          {renderActiveModule()}
        </div>
      </main>
      
      {/* Guest Modal */}
      {showGuestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md transform transition-all duration-300 scale-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1C1C1C]">Add New Guest</h3>
              <button 
                onClick={() => setShowGuestModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter guest name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent transition-all"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={() => setShowGuestModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowGuestModal(false)}
                  className="flex-1 bg-[#2F5233] text-white py-3 rounded-lg hover:bg-[#1F3523] transition-colors"
                >
                  Add Guest
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Modal */}
      {showReservationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl transform transition-all duration-300 scale-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-[#1C1C1C]">New Reservation</h3>
              <button 
                onClick={() => setShowReservationModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Multi-step progress */}
            <div className="flex items-center mb-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    reservationStep === step 
                      ? 'bg-[#2F5233] text-white' 
                      : reservationStep > step 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 text-gray-600'
                  }`}>
                    {reservationStep > step ? <Check className="w-4 h-4" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      reservationStep > step ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <div className="min-h-[300px]">
              {reservationStep === 1 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#1C1C1C]">Select Reservation Type</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-6 border-2 border-[#2F5233] bg-[#2F5233] text-white rounded-lg hover:bg-[#1F3523] transition-all">
                      <Calendar className="w-8 h-8 mx-auto mb-2" />
                      <span className="block font-medium">Online Booking</span>
                      <span className="text-sm opacity-80">From website/app</span>
                    </button>
                    <button className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#A6CF98] hover:bg-[#F8FFF4] transition-all">
                      <User className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                      <span className="block font-medium text-gray-700">Walk-in</span>
                      <span className="text-sm text-gray-500">Direct booking</span>
                    </button>
                  </div>
                </div>
              )}

              {reservationStep === 2 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#1C1C1C]">Check Availability</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    {rooms.filter(r => r.status === 'available').map((room) => (
                      <div key={room.id} className="border border-gray-200 rounded-lg p-4 hover:border-[#A6CF98] cursor-pointer transition-all">
                        <div className="text-center">
                          <p className="font-medium text-[#1C1C1C]">Room {room.id}</p>
                          <p className="text-sm text-gray-600">{room.type}</p>
                          <p className="text-lg font-bold text-[#2F5233] mt-2">${room.price}/night</p>
                          <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full mt-2">
                            Available
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {reservationStep === 3 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#1C1C1C]">Guest Information</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <input
                        type="text"
                        placeholder="Enter first name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input
                        type="text"
                        placeholder="Enter last name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A6CF98] focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {reservationStep === 4 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#1C1C1C]">Booking Summary</h4>
                  <div className="bg-[#F8FFF4] p-6 rounded-lg">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Room Type:</span>
                        <span className="font-medium">Deluxe Suite</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Check-in:</span>
                        <span className="font-medium">July 30, 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Check-out:</span>
                        <span className="font-medium">August 2, 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Nights:</span>
                        <span className="font-medium">3</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-[#2F5233]">$540.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between pt-6">
              <button 
                onClick={() => setReservationStep(Math.max(1, reservationStep - 1))}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={reservationStep === 1}
              >
                Previous
              </button>
              
              {reservationStep < 4 ? (
                <button 
                  onClick={() => setReservationStep(Math.min(4, reservationStep + 1))}
                  className="px-6 py-3 bg-[#2F5233] text-white rounded-lg hover:bg-[#1F3523] transition-colors"
                >
                  Next
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setShowReservationModal(false);
                    setReservationStep(1);
                  }}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Confirm Booking</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelPMSDashboard;