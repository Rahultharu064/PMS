// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';

const HotelBookingHomepage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [counters, setCounters] = useState({
    totalRooms: 0,
    occupiedRooms: 0,
    dailyRevenue: 0,
    pendingCleaning: 0,
    activeStaff: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({
        totalRooms: 150,
        occupiedRooms: 89,
        dailyRevenue: 12450,
        pendingCleaning: 8,
        activeStaff: 24
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const menuItems = [
    { id: 'dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard', active: true },
    { id: 'users', icon: 'fas fa-users', label: 'User Management' },
    { id: 'rooms', icon: 'fas fa-bed', label: 'Rooms' },
    { id: 'reservations', icon: 'fas fa-book-open', label: 'Reservations' },
    { id: 'billing', icon: 'fas fa-dollar-sign', label: 'Billing & Payments' },
    { id: 'housekeeping', icon: 'fas fa-broom', label: 'Housekeeping Monitor' },
    { id: 'reports', icon: 'fas fa-chart-bar', label: 'Reports & Analytics' },
    { id: 'settings', icon: 'fas fa-cog', label: 'System Settings' },
    { id: 'notifications', icon: 'fas fa-bell', label: 'Notification Center' },
    { id: 'audit', icon: 'fas fa-clipboard-list', label: 'Audit Logs' }
  ];

  const overviewCards = [
    {
      title: 'Total Rooms',
      value: counters.totalRooms,
      icon: 'fas fa-building',
      color: '#2F5233',
      bgColor: '#A6CF98'
    },
    {
      title: 'Occupied Rooms',
      value: `${counters.occupiedRooms}/150`,
      icon: 'fas fa-bed',
      color: '#2F5233',
      bgColor: '#FFD670'
    },
    {
      title: 'Daily Revenue',
      value: `$${counters.dailyRevenue.toLocaleString()}`,
      icon: 'fas fa-chart-line',
      color: '#2F5233',
      bgColor: '#A6CF98'
    },
    {
      title: 'Pending Cleaning',
      value: counters.pendingCleaning,
      icon: 'fas fa-broom',
      color: '#2F5233',
      bgColor: '#FFD670'
    },
    {
      title: 'Active Staff',
      value: counters.activeStaff,
      icon: 'fas fa-user-tie',
      color: '#2F5233',
      bgColor: '#A6CF98'
    }
  ];

  const recentReservations = [
    { id: '001', guest: 'John Smith', room: '205', checkIn: '2025-01-29', status: 'Confirmed' },
    { id: '002', guest: 'Emma Johnson', room: '312', checkIn: '2025-01-30', status: 'Checked-in' },
    { id: '003', guest: 'Michael Brown', room: '108', checkIn: '2025-01-31', status: 'Pending' },
    { id: '004', guest: 'Sarah Davis', room: '420', checkIn: '2025-02-01', status: 'Confirmed' },
    { id: '005', guest: 'David Wilson', room: '156', checkIn: '2025-02-02', status: 'Checked-in' }
  ];

  const housekeepingTasks = [
    { room: '205', status: 'In Progress', assignee: 'Maria Garcia', priority: 'High' },
    { room: '312', status: 'Completed', assignee: 'Lisa Chen', priority: 'Medium' },
    { room: '108', status: 'Pending', assignee: 'Anna Rodriguez', priority: 'High' },
    { room: '420', status: 'In Progress', assignee: 'Sophie Taylor', priority: 'Low' },
    { room: '156', status: 'Completed', assignee: 'Maria Garcia', priority: 'Medium' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Checked-in': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
return (
<div className="min-h-screen bg-[#F8FFF4] font-['Poppins']">
{/* Top Header */}
<header className="fixed top-0 left-0 right-0 h-[70px] bg-white border-b border-gray-200 z-50 flex items-center justify-between px-6">
<div className="flex items-center space-x-4">
<button
onClick={() => setSidebarOpen(!sidebarOpen)}
className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
>
<i className="fas fa-bars text-[#2F5233]"></i>
</button>
<div className="flex items-center space-x-3">
<div className="w-10 h-10 bg-[#2F5233] rounded-lg flex items-center justify-center">
<i className="fas fa-hotel text-white text-lg"></i>
</div>
<div>
<h1 className="text-xl font-semibold text-[#1C1C1C]">Grand Hotel PMS</h1>
<p className="text-sm text-gray-500">Property Management System</p>
</div>
</div>
</div>
<div className="flex items-center space-x-6">
<div className="relative">
<input
type="text"
placeholder="Search..."
className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm"
/>
<i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
</div>
<div className="relative cursor-pointer">
<i className="fas fa-bell text-[#2F5233] text-lg"></i>
<span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
</div>
<button
onClick={() => setIsDarkMode(!isDarkMode)}
className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
>
<i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-[#2F5233]`}></i>
</button>
<div className="flex items-center space-x-3 cursor-pointer">
<img
src="https://readdy.ai/api/search-image?query=professional%20business%20person%20avatar%20headshot%20with%20clean%20background%20modern%20corporate%20style%20high%20quality%20portrait&width=40&height=40&seq=admin-avatar&orientation=squarish"
alt="Admin Avatar"
className="w-10 h-10 rounded-full object-cover"
/>
<div className="text-right">
<p className="text-sm font-medium text-[#1C1C1C]">Admin User</p>
<p className="text-xs text-gray-500">Super Admin</p>
</div>
<i className="fas fa-chevron-down text-gray-400 text-sm"></i>
</div>
</div>
</header>
{/* Sidebar */}
<aside className={`fixed left-0 top-[70px] h-[calc(100vh-70px)] bg-[#2F5233] transition-all duration-300 z-40 ${sidebarOpen ? 'w-[280px]' : 'w-[80px]'}`}>
<nav className="p-4 space-y-2">
{menuItems.map((item) => (
<button
key={item.id}
onClick={() => setActiveMenu(item.id)}
className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
activeMenu === item.id
? 'bg-[#A6CF98] text-[#2F5233]'
: 'text-white hover:bg-[#3a6b3f]'
}`}
>
<i className={`${item.icon} text-lg`}></i>
{sidebarOpen && (
  item.id === 'users' ? (
    <a href="https://readdy.ai/home/e462124e-01fe-4d33-bbcb-1d762eada454/1013c3ed-344e-4039-a528-bae8a6ad5f26" data-readdy="true" className="font-medium text-inherit no-underline">
      {item.label}
    </a>
  ) : (
    <span className="font-medium">{item.label}</span>
  )
)}
</button>
))}
</nav>
<div className="absolute bottom-4 left-4 right-4">
<button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-white hover:bg-red-600 transition-colors cursor-pointer whitespace-nowrap">
<i className="fas fa-sign-out-alt text-lg"></i>
{sidebarOpen && <span className="font-medium">Logout</span>}
</button>
</div>
</aside>
{/* Main Content */}
<main className={`pt-[70px] transition-all duration-300 ${sidebarOpen ? 'ml-[280px]' : 'ml-[80px]'}`}>
<div className="p-6">
{/* Page Header */}
<div className="mb-8">
<h1 className="text-3xl font-semibold text-[#1C1C1C] mb-2">Dashboard Overview</h1>
<p className="text-gray-600">Welcome back! Here's what's happening at your hotel today.</p>
</div>
{/* Overview Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
{overviewCards.map((card, index) => (
<div
key={index}
className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300"
>
<div className="flex items-center justify-between mb-4">
<div className={`w-12 h-12 rounded-lg flex items-center justify-center`} style={{ backgroundColor: card.bgColor }}>
<i className={`${card.icon} text-lg`} style={{ color: card.color }}></i>
</div>
</div>
<div>
<h3 className="text-2xl font-bold text-[#1C1C1C] mb-1">{card.value}</h3>
<p className="text-sm text-gray-600">{card.title}</p>
</div>
</div>
))}
</div>
{/* Charts and Analytics */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
{/* Occupancy Chart */}
<div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="text-lg font-semibold text-[#1C1C1C]">Room Occupancy Trend</h3>
<select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#A6CF98]">
<option>Last 7 Days</option>
<option>Last 30 Days</option>
<option>Last 3 Months</option>
</select>
</div>
<div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
<div className="text-center">
<i className="fas fa-chart-line text-4xl text-[#A6CF98] mb-4"></i>
<p className="text-gray-600">Occupancy trend visualization</p>
<p className="text-sm text-gray-500">89% average occupancy this week</p>
</div>
</div>
</div>
{/* Revenue Chart */}
<div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="text-lg font-semibold text-[#1C1C1C]">Revenue Analytics</h3>
<select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#A6CF98]">
<option>This Month</option>
<option>Last Month</option>
<option>This Year</option>
</select>
</div>
<div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
<div className="text-center">
<i className="fas fa-chart-bar text-4xl text-[#FFD670] mb-4"></i>
<p className="text-gray-600">Revenue breakdown by room type</p>
<p className="text-sm text-gray-500">$12,450 daily revenue</p>
</div>
</div>
</div>
</div>
{/* Data Tables */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
{/* Recent Reservations */}
<div className="bg-white rounded-xl shadow-sm border border-gray-100">
<div className="p-6 border-b border-gray-100">
<div className="flex items-center justify-between">
<h3 className="text-lg font-semibold text-[#1C1C1C]">Recent Reservations</h3>
<button className="text-[#2F5233] hover:text-[#A6CF98] text-sm font-medium cursor-pointer">
View All
</button>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full">
<thead className="bg-gray-50">
<tr>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-in</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
</tr>
</thead>
<tbody className="bg-white divide-y divide-gray-200">
{recentReservations.map((reservation) => (
<tr key={reservation.id} className="hover:bg-gray-50">
<td className="px-6 py-4 whitespace-nowrap">
<div className="text-sm font-medium text-[#1C1C1C]">{reservation.guest}</div>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<div className="text-sm text-gray-900">{reservation.room}</div>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<div className="text-sm text-gray-900">{reservation.checkIn}</div>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(reservation.status)}`}>
{reservation.status}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
{/* Housekeeping Status */}
<div className="bg-white rounded-xl shadow-sm border border-gray-100">
<div className="p-6 border-b border-gray-100">
<div className="flex items-center justify-between">
<h3 className="text-lg font-semibold text-[#1C1C1C]">Housekeeping Status</h3>
<button className="text-[#2F5233] hover:text-[#A6CF98] text-sm font-medium cursor-pointer">
Manage Tasks
</button>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full">
<thead className="bg-gray-50">
<tr>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
</tr>
</thead>
<tbody className="bg-white divide-y divide-gray-200">
{housekeepingTasks.map((task, index) => (
<tr key={index} className="hover:bg-gray-50">
<td className="px-6 py-4 whitespace-nowrap">
<div className="text-sm font-medium text-[#1C1C1C]">{task.room}</div>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(task.status)}`}>
{task.status}
</span>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<div className="text-sm text-gray-900">{task.assignee}</div>
</td>
<td className="px-6 py-4 whitespace-nowrap">
<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(task.priority)}`}>
{task.priority}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
</div>
{/* Quick Actions */}
<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
<button className="bg-[#2F5233] text-white p-6 rounded-xl hover:bg-[#3a6b3f] transition-colors cursor-pointer !rounded-button whitespace-nowrap">
<i className="fas fa-plus text-2xl mb-3"></i>
<h4 className="text-lg font-semibold mb-2">New Reservation</h4>
<p className="text-sm opacity-90">Create a new booking</p>
</button>
<button className="bg-[#A6CF98] text-[#2F5233] p-6 rounded-xl hover:bg-[#95c287] transition-colors cursor-pointer !rounded-button whitespace-nowrap">
<i className="fas fa-clipboard-check text-2xl mb-3"></i>
<h4 className="text-lg font-semibold mb-2">Quick Check-in</h4>
<p className="text-sm opacity-90">Process guest arrival</p>
</button>
<button className="bg-[#FFD670] text-[#2F5233] p-6 rounded-xl hover:bg-[#ffd157] transition-colors cursor-pointer !rounded-button whitespace-nowrap">
<i className="fas fa-chart-line text-2xl mb-3"></i>
<h4 className="text-lg font-semibold mb-2">Generate Report</h4>
<p className="text-sm opacity-90">View detailed analytics</p>
</button>
</div>
</div>
</main>
{/* Floating Action Button */}
<button className="fixed bottom-6 right-6 w-14 h-14 bg-[#2F5233] text-white rounded-full shadow-lg hover:bg-[#3a6b3f] transition-all duration-300 hover:scale-110 cursor-pointer !rounded-button">
<i className="fas fa-plus text-xl"></i>
</button>
</div>
);
};
export default HotelBookingHomepage;