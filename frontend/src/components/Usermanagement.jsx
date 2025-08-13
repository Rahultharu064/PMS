// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';

const Usermanagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('users');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const menuItems = [
    { id: 'dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
    { id: 'users', icon: 'fas fa-users', label: 'User Management', active: true },
    { id: 'rooms', icon: 'fas fa-bed', label: 'Rooms' },
    { id: 'reservations', icon: 'fas fa-book-open', label: 'Reservations' },
    { id: 'billing', icon: 'fas fa-dollar-sign', label: 'Billing & Payments' },
    { id: 'housekeeping', icon: 'fas fa-broom', label: 'Housekeeping Monitor' },
    { id: 'reports', icon: 'fas fa-chart-bar', label: 'Reports & Analytics' },
    { id: 'settings', icon: 'fas fa-cog', label: 'System Settings' },
    { id: 'notifications', icon: 'fas fa-bell', label: 'Notification Center' },
    { id: 'audit', icon: 'fas fa-clipboard-list', label: 'Audit Logs' }
  ];

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Anderson',
      email: 'john.anderson@grandhotel.com',
      role: 'Admin',
      department: 'Management',
      status: 'Active',
      lastLogin: '2025-01-29 09:30',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20business%20manager%20headshot%20with%20clean%20white%20background%20corporate%20style%20confident%20expression&width=40&height=40&seq=user-1&orientation=squarish'
    },
    {
      id: 2,
      name: 'Sarah Mitchell',
      email: 'sarah.mitchell@grandhotel.com',
      role: 'Manager',
      department: 'Front Desk',
      status: 'Active',
      lastLogin: '2025-01-29 08:15',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20business%20manager%20headshot%20with%20clean%20white%20background%20corporate%20style%20friendly%20smile&width=40&height=40&seq=user-2&orientation=squarish'
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'michael.chen@grandhotel.com',
      role: 'Front Desk',
      department: 'Front Desk',
      status: 'Active',
      lastLogin: '2025-01-28 22:45',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20hotel%20staff%20headshot%20with%20clean%20white%20background%20corporate%20style%20welcoming%20expression&width=40&height=40&seq=user-3&orientation=squarish'
    },
    {
      id: 4,
      name: 'Emma Rodriguez',
      email: 'emma.rodriguez@grandhotel.com',
      role: 'Housekeeping',
      department: 'Housekeeping',
      status: 'Active',
      lastLogin: '2025-01-29 06:00',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20housekeeping%20staff%20headshot%20with%20clean%20white%20background%20corporate%20style%20pleasant%20smile&width=40&height=40&seq=user-4&orientation=squarish'
    },
    {
      id: 5,
      name: 'David Thompson',
      email: 'david.thompson@grandhotel.com',
      role: 'Maintenance',
      department: 'Maintenance',
      status: 'Inactive',
      lastLogin: '2025-01-25 14:20',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20maintenance%20worker%20headshot%20with%20clean%20white%20background%20corporate%20style%20reliable%20expression&width=40&height=40&seq=user-5&orientation=squarish'
    },
    {
      id: 6,
      name: 'Lisa Wang',
      email: 'lisa.wang@grandhotel.com',
      role: 'Manager',
      department: 'Housekeeping',
      status: 'Active',
      lastLogin: '2025-01-29 07:30',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20asian%20manager%20headshot%20with%20clean%20white%20background%20corporate%20style%20confident%20smile&width=40&height=40&seq=user-6&orientation=squarish'
    },
    {
      id: 7,
      name: 'Robert Johnson',
      email: 'robert.johnson@grandhotel.com',
      role: 'Security',
      department: 'Security',
      status: 'Active',
      lastLogin: '2025-01-29 00:15',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20security%20officer%20headshot%20with%20clean%20white%20background%20corporate%20style%20serious%20expression&width=40&height=40&seq=user-7&orientation=squarish'
    },
    {
      id: 8,
      name: 'Maria Garcia',
      email: 'maria.garcia@grandhotel.com',
      role: 'Front Desk',
      department: 'Front Desk',
      status: 'Active',
      lastLogin: '2025-01-28 16:45',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20hispanic%20receptionist%20headshot%20with%20clean%20white%20background%20corporate%20style%20warm%20smile&width=40&height=40&seq=user-8&orientation=squarish'
    }
  ]);

  const roles = ['All Roles', 'Admin', 'Manager', 'Front Desk', 'Housekeeping', 'Maintenance', 'Security'];
  const departments = ['All Departments', 'Management', 'Front Desk', 'Housekeeping', 'Maintenance', 'Security'];
  const statuses = ['All Status', 'Active', 'Inactive'];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'All Roles' || user.role === selectedRole;
    const matchesDepartment = selectedDepartment === 'All Departments' || user.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'All Status' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesDepartment && matchesStatus;
  });

  const handleToggleStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
        : user
    ));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowEditModal(true);
  };

  const getStatusColor = (status) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin': return 'bg-purple-100 text-purple-800';
      case 'Manager': return 'bg-blue-100 text-blue-800';
      case 'Front Desk': return 'bg-green-100 text-green-800';
      case 'Housekeeping': return 'bg-yellow-100 text-yellow-800';
      case 'Maintenance': return 'bg-orange-100 text-orange-800';
      case 'Security': return 'bg-red-100 text-red-800';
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
                item.id === 'dashboard' ? (
                  <a href="https://readdy.ai/home/e462124e-01fe-4d33-bbcb-1d762eada454/1b41ced6-668e-4c83-9cf7-37319dab7d0f" data-readdy="true" className="font-medium text-inherit no-underline">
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
      <main className={`pt-[70px] transition-all duration-300 min-h-screen ${sidebarOpen ? 'ml-[280px]' : 'ml-[80px]'}`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-[#1C1C1C] mb-2">User Management</h1>
            <p className="text-gray-600">Manage hotel staff and user accounts across all departments.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-2xl font-bold text-[#1C1C1C]">{users.length}</p>
                </div>
                <div className="w-12 h-12 bg-[#A6CF98] rounded-lg flex items-center justify-center">
                  <i className="fas fa-users text-[#2F5233] text-lg"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active Users</p>
                  <p className="text-2xl font-bold text-[#1C1C1C]">{users.filter(u => u.status === 'Active').length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-user-check text-green-600 text-lg"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Departments</p>
                  <p className="text-2xl font-bold text-[#1C1C1C]">6</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-building text-blue-600 text-lg"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Online Now</p>
                  <p className="text-2xl font-bold text-[#1C1C1C]">5</p>
                </div>
                <div className="w-12 h-12 bg-[#FFD670] rounded-lg flex items-center justify-center">
                  <i className="fas fa-circle text-green-500 text-lg"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm"
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
                </div>
                <div className="flex gap-3">
                  <div className="relative">
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm cursor-pointer"
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                    <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                  </div>
                  <div className="relative">
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm cursor-pointer"
                    >
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                  </div>
                  <div className="relative">
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm cursor-pointer"
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowAddUserModal(true)}
                className="bg-[#2F5233] text-white px-6 py-2 rounded-lg hover:bg-[#3a6b3f] transition-colors cursor-pointer !rounded-button whitespace-nowrap flex items-center gap-2"
              >
                <i className="fas fa-plus"></i>
                Add New User
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover mr-4"
                          />
                          <div>
                            <div className="text-sm font-medium text-[#1C1C1C]">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.department}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full cursor-pointer ${getStatusColor(user.status)}`}
                        >
                          {user.status}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.lastLogin}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                            title="Edit User"
                          >
                            <i className="fas fa-edit text-sm"></i>
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete User"
                          >
                            <i className="fas fa-trash text-sm"></i>
                          </button>
                          <button
                            className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                            title="View Details"
                          >
                            <i className="fas fa-eye text-sm"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <i className="fas fa-users text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">No users found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-gray-500">
              Showing {filteredUsers.length} of {users.length} users
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                Previous
              </button>
              <button className="px-3 py-2 text-sm bg-[#2F5233] text-white rounded-lg">
                1
              </button>
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                2
              </button>
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#1C1C1C]">Add New User</h3>
              <button
                onClick={() => setShowAddUserModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <i className="fas fa-times text-gray-400"></i>
              </button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <div className="relative">
                  <select className="w-full appearance-none px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm cursor-pointer">
                    <option>Select Role</option>
                    <option>Admin</option>
                    <option>Manager</option>
                    <option>Front Desk</option>
                    <option>Housekeeping</option>
                    <option>Maintenance</option>
                    <option>Security</option>
                  </select>
                  <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <div className="relative">
                  <select className="w-full appearance-none px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A6CF98] text-sm cursor-pointer">
                    <option>Select Department</option>
                    <option>Management</option>
                    <option>Front Desk</option>
                    <option>Housekeeping</option>
                    <option>Maintenance</option>
                    <option>Security</option>
                  </select>
                  <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="activeStatus"
                  className="rounded border-gray-300 text-[#2F5233] focus:ring-[#A6CF98]"
                  defaultChecked
                />
                <label htmlFor="activeStatus" className="text-sm text-gray-700">Set as Active User</label>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer !rounded-button whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#2F5233] text-white rounded-lg hover:bg-[#3a6b3f] cursor-pointer !rounded-button whitespace-nowrap"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Usermanagement;