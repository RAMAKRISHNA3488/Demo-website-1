import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  FolderKanban, 
  FileText, 
  MessageSquareQuote, 
  Mail, 
  Settings, 
  Activity,
  ChevronDown,
  ChevronRight,
  Search,
  Bell,
  Calendar,
  Download,
  Plus,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useEffect } from 'react';

// --- FALLBACK MOCK DATA (if backend is down) ---
const dashboardStats = [
  { title: 'Total Users', value: '128', trend: '+12% from last month', icon: Users, color: '#4F46E5' },
  { title: 'Total Projects', value: '24', trend: '+8% from last month', icon: FolderKanban, color: '#3B82F6' },
  { title: 'Delivered Projects', value: '16', trend: '+10% from last month', icon: CheckCircle2, color: '#10B981' },
  { title: 'Future Projects', value: '8', trend: '-5% from last month', icon: Clock, color: '#F59E0B' },
  { title: 'Total Blogs', value: '18', trend: '+15% from last month', icon: FileText, color: '#8B5CF6' },
  { title: 'Messages', value: '37', trend: '+7% from last month', icon: Mail, color: '#EC4899' },
];

const projectsData = [
  { id: 1, title: 'E-commerce Platform', category: 'Web Development', type: 'Delivered', client: 'TechCorp Inc.', date: 'Jun 18, 2025' },
  { id: 2, title: 'Mobile App UI/UX', category: 'Mobile App', type: 'Delivered', client: 'Startup Hub', date: 'Jun 15, 2025' },
  { id: 3, title: 'Corporate Website Redesign', category: 'Web Design', type: 'Delivered', client: 'Global Enterprises', date: 'Jun 10, 2025' },
  { id: 4, title: 'Future AI Dashboard', category: 'Web Application', type: 'Future', client: 'InnovateX', date: 'Aug 15, 2025' },
  { id: 5, title: 'Blockchain Solution', category: 'Web Development', type: 'Future', client: 'Fintech Solutions', date: 'Sep 30, 2025' },
];

const usersData = [
  { id: 1, name: 'Admin User', email: 'admin@klanvision.com', role: 'Super Admin', status: 'Active', date: 'May 1, 2025' },
  { id: 2, name: 'John Doe', email: 'john@klanvision.com', role: 'Editor', status: 'Active', date: 'May 5, 2025' },
  { id: 3, name: 'Sarah Johnson', email: 'sarah@klanvision.com', role: 'Editor', status: 'Active', date: 'May 8, 2025' },
  { id: 4, name: 'Michael Brown', email: 'michael@klanvision.com', role: 'Author', status: 'Inactive', date: 'May 10, 2025' },
];

const blogsData = [
  { id: 1, title: 'The Future of Digital Innovation', author: 'Admin', status: 'Published', date: 'Jun 19, 2025' },
  { id: 2, title: 'How We Build Scalable Web Apps', author: 'Admin', status: 'Published', date: 'Jun 15, 2025' },
  { id: 3, title: 'UI/UX Trends in 2025', author: 'Admin', status: 'Draft', date: 'Jun 10, 2025' },
];

const messagesData = [
  { id: 1, from: 'Sarah Johnson', email: 'sarah@gmail.com', subject: 'Project Inquiry', status: 'New', date: 'Jun 18, 2025' },
  { id: 2, from: 'Michael Brown', email: 'michael@gmail.com', subject: 'Collaboration', status: 'Read', date: 'Jun 17, 2025' },
];

const activityData = [
  { id: 1, text: 'New project "E-commerce Platform" added', user: 'Admin', time: '2 hours ago', type: 'Project' },
  { id: 2, text: 'Blog "The Future of Digital Innovation" published', user: 'Admin', time: '5 hours ago', type: 'Blog' },
  { id: 3, text: 'User John Doe registered', user: 'System', time: '1 day ago', type: 'User' },
];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['projects']);

  // Backend Integration State
  const [projectsList, setProjectsList] = useState<any[]>(projectsData);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    // Fetch Projects
    fetch('http://localhost:8080/api/admin/projects')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setProjectsList(data);
      })
      .catch(err => console.error("Could not fetch projects:", err));

    // Fetch Stats
    fetch('http://localhost:8080/api/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Could not fetch stats:", err));
  }, []);

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev => 
      prev.includes(menu) ? prev.filter(m => m !== menu) : [...prev, menu]
    );
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { 
      id: 'projects', 
      label: 'Projects', 
      icon: FolderKanban,
      subItems: [
        { id: 'projects-all', label: 'All Projects' },
        { id: 'projects-delivered', label: 'Delivered Projects' },
        { id: 'projects-future', label: 'Future Projects' },
      ]
    },
    { id: 'blogs', label: 'Blogs', icon: FileText },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'messages', label: 'Messages', icon: Mail },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'activity', label: 'Activity Log', icon: Activity },
  ];

  // Render Sidebar
  const renderSidebar = () => (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
          K
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">KLAN VISION</span>
      </div>

      <div className="px-4 py-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">Menu</p>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.id}>
              {item.subItems ? (
                <div>
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 ${
                      activeTab.startsWith(item.id) || expandedMenus.includes(item.id)
                        ? 'bg-indigo-50 text-indigo-600' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} className={activeTab.startsWith(item.id) ? 'text-indigo-600' : 'text-gray-400'} />
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                    {expandedMenus.includes(item.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </button>
                  
                  <AnimatePresence>
                    {expandedMenus.includes(item.id) && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-11 mt-1 space-y-1 overflow-hidden"
                      >
                        {item.subItems.map((sub) => (
                          <li key={sub.id}>
                            <button
                              onClick={() => setActiveTab(sub.id)}
                              className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors ${
                                activeTab === sub.id
                                  ? 'text-indigo-600 font-medium'
                                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${activeTab === sub.id ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                                {sub.label}
                              </div>
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                    activeTab === item.id 
                      ? 'bg-indigo-50 text-indigo-600' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} className={activeTab === item.id ? 'text-indigo-600' : 'text-gray-400'} />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto p-6 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">© 2025 Klan Vision Portal.<br/>All rights reserved.</p>
        <p className="text-xs text-gray-300 text-center mt-1">Version 1.0.0</p>
      </div>
    </div>
  );

  // Render Topbar
  const renderTopbar = (title: string, subtitle: string) => (
    <div className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div>
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
          <Calendar size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-600">May 20 - Jun 10, 2025</span>
        </div>
        
        <div className="flex items-center gap-4 border-l border-gray-100 pl-6">
          <button className="relative p-2 text-gray-400 hover:text-indigo-600 transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-gray-900">Admin</p>
              <p className="text-xs text-gray-500">Super Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border-2 border-white shadow-sm">
              A
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Views ---

  const DashboardView = () => {
    // Merge backend stats with frontend mock display configurations
    const displayStats = dashboardStats.map(stat => {
      if (!stats) return stat;
      if (stat.title === 'Total Users') return { ...stat, value: stats.totalUsers || stat.value };
      if (stat.title === 'Total Projects') return { ...stat, value: stats.totalProjects || stat.value };
      if (stat.title === 'Delivered Projects') return { ...stat, value: stats.deliveredProjects || stat.value };
      if (stat.title === 'Future Projects') return { ...stat, value: stats.futureProjects || stat.value };
      if (stat.title === 'Total Blogs') return { ...stat, value: stats.totalBlogs || stat.value };
      if (stat.title === 'Messages') return { ...stat, value: stats.messages || stat.value };
      return stat;
    });

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
        {renderTopbar('Dashboard', 'Welcome back, Admin! Here\'s what\'s happening with your site.')}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {displayStats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                </div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                  <stat.icon size={24} />
                </div>
              </div>
              <p className="text-sm mt-4 font-medium" style={{ color: stat.trend.startsWith('+') ? '#10B981' : '#EF4444' }}>
                {stat.trend}
              </p>
            </div>
          ))}
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Project Overview</h3>
          <div className="h-64 flex items-end gap-2 bg-gray-50 rounded-xl p-4">
            {/* Mock Chart representation */}
            {[40, 60, 45, 80, 50, 90, 75, 60, 85, 70, 95, 80].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end items-center group">
                <div className="w-full bg-indigo-500 rounded-t-md opacity-80 group-hover:opacity-100 transition-opacity" style={{ height: `${val}%` }}></div>
                <span className="text-[10px] text-gray-400 mt-2 block">{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-3 flex-1">
            {[
              { label: 'Add New Project', icon: FolderKanban },
              { label: 'Create New Blog', icon: FileText },
              { label: 'Add Future Project', icon: Clock },
              { label: 'Manage Users', icon: Users },
              { label: 'View Messages', icon: Mail }
            ].map((action, i) => (
              <button key={i} className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 text-gray-700 hover:text-indigo-600 transition-colors text-sm font-medium">
                <action.icon size={18} />
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
  };

  const TableView = ({ title, subtitle, columns, data, onAdd, addLabel }: any) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
      {renderTopbar(title, subtitle)}
      
      <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder={`Search ${title.toLowerCase()}...`} className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
          </div>
          {onAdd && (
            <button onClick={onAdd} className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
              <Plus size={16} />
              {addLabel || 'Add New'}
            </button>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                {columns.map((col: any, i: number) => (
                  <th key={i} className="py-4 px-6 font-semibold text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                    {col.label}
                  </th>
                ))}
                <th className="py-4 px-6 font-semibold text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row: any, i: number) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  {columns.map((col: any, j: number) => (
                    <td key={j} className="py-4 px-6 text-sm">
                      {col.render ? col.render(row[col.key], row) : (
                        <span className={col.key === 'title' || col.key === 'name' ? 'font-medium text-gray-900' : 'text-gray-600'}>
                          {row[col.key]}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors"><Eye size={16}/></button>
                      <button className="p-1.5 text-gray-400 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors"><Edit2 size={16}/></button>
                      <button className="p-1.5 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing 1 to {data.length} of {data.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 hover:bg-gray-50">Prev</button>
            <button className="px-3 py-1 bg-indigo-600 text-white rounded">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-gray-600 hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const StatusBadge = ({ status }: { status: string }) => {
    let color = 'bg-gray-100 text-gray-600';
    if (['Delivered', 'Active', 'Published'].includes(status)) color = 'bg-emerald-100 text-emerald-700';
    if (['Future', 'Draft', 'Inactive'].includes(status)) color = 'bg-amber-100 text-amber-700';
    if (['New'].includes(status)) color = 'bg-blue-100 text-blue-700';
    
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${color}`}>
        {status}
      </span>
    );
  };

  const projectCols = [
    { key: 'title', label: 'Project Title' },
    { key: 'category', label: 'Category' },
    { key: 'type', label: 'Type', render: (val: string) => <StatusBadge status={val} /> },
    { key: 'client', label: 'Client' },
    { key: 'date', label: 'Date' }
  ];

  const userCols = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status', render: (val: string) => <StatusBadge status={val} /> },
    { key: 'date', label: 'Created At' }
  ];

  const blogCols = [
    { key: 'title', label: 'Blog Title' },
    { key: 'author', label: 'Author' },
    { key: 'status', label: 'Status', render: (val: string) => <StatusBadge status={val} /> },
    { key: 'date', label: 'Published On' }
  ];
  
  const SettingsView = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
      {renderTopbar('Settings', 'Manage system settings and configurations')}
      
      <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {['General', 'Site Info', 'Email Settings', 'Social Media', 'SEO Settings'].map((tab, i) => (
            <button key={i} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${i === 0 ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}>
              {tab}
            </button>
          ))}
        </div>
        
        <div className="p-8 max-w-2xl">
          <h3 className="text-lg font-bold text-gray-900 mb-6">General Settings</h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                <input type="text" defaultValue="Klan Vision" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site Email</label>
                <input type="email" defaultValue="info@klanvision.com" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
              <textarea defaultValue="Digital innovation agency helping businesses grow online." className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 h-24 resize-none"></textarea>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500">
                  <option>(UTC+05:30) Asia/Kolkata</option>
                  <option>(UTC+00:00) London</option>
                </select>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 text-sm">Maintenance Mode</p>
                <p className="text-xs text-gray-500">Enable maintenance mode to hide site from public</p>
              </div>
              <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
              </div>
            </div>
            
            <div className="pt-6 flex justify-end gap-3">
              <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">Reset</button>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#F5F6FA] flex">
      {renderSidebar()}
      
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Main Content Area */}
        <div className="flex-1 pb-12">
          {activeTab === 'dashboard' && <DashboardView />}
          
          {(activeTab === 'projects-all' || activeTab === 'projects') && (
            <TableView 
              title="Projects" 
              subtitle="All Projects" 
              columns={projectCols} 
              data={projectsList} 
              onAdd={() => setActiveTab('add-project')}
              addLabel="Add Project"
            />
          )}
          
          {activeTab === 'projects-delivered' && (
            <TableView 
              title="Delivered Projects" 
              subtitle="List of all delivered/completed projects" 
              columns={projectCols.filter(c => c.key !== 'type')} 
              data={projectsList.filter(p => p.type === 'Delivered')} 
              onAdd={() => setActiveTab('add-project')}
              addLabel="Add Delivered Project"
            />
          )}
          
          {activeTab === 'projects-future' && (
            <TableView 
              title="Future Projects" 
              subtitle="List of upcoming & planned projects" 
              columns={projectCols.filter(c => c.key !== 'type')} 
              data={projectsList.filter(p => p.type === 'Future')} 
              onAdd={() => setActiveTab('add-project')}
              addLabel="Add Future Project"
            />
          )}
          
          {activeTab === 'users' && (
            <TableView 
              title="Users" 
              subtitle="Manage system users and permissions" 
              columns={userCols} 
              data={usersData} 
              onAdd={() => {}}
              addLabel="Add New User"
            />
          )}
          
          {activeTab === 'blogs' && (
            <TableView 
              title="Blogs" 
              subtitle="Manage your blog posts" 
              columns={blogCols} 
              data={blogsData} 
              onAdd={() => {}}
              addLabel="Add New Blog"
            />
          )}
          
          {activeTab === 'settings' && <SettingsView />}
          
          {activeTab === 'messages' && (
            <TableView 
              title="Messages" 
              subtitle="Manage all contact messages" 
              columns={[
                { key: 'from', label: 'From' },
                { key: 'email', label: 'Email' },
                { key: 'subject', label: 'Subject' },
                { key: 'status', label: 'Status', render: (val: string) => <StatusBadge status={val} /> },
                { key: 'date', label: 'Received On' }
              ]} 
              data={messagesData} 
            />
          )}

          {activeTab === 'activity' && (
            <TableView 
              title="Latest Activities" 
              subtitle="Recent system activities and events" 
              columns={[
                { key: 'text', label: 'Activity' },
                { key: 'type', label: 'Type' },
                { key: 'user', label: 'By' },
                { key: 'time', label: 'Time' }
              ]} 
              data={activityData}
            />
          )}

          {activeTab === 'add-project' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Add Project</h1>
                  <p className="text-sm text-gray-500">Create a new project</p>
                </div>
                <button onClick={() => setActiveTab('projects')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center gap-2">
                  <ArrowLeft size={16} /> Back To Projects
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm max-w-4xl">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Title</label>
                    <input type="text" placeholder="Enter project title" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors">
                      <option>Select category</option>
                      <option>Web Development</option>
                      <option>Mobile App</option>
                      <option>Web Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors">
                      <option>Delivered</option>
                      <option>Future</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Client Name</label>
                    <input type="text" placeholder="Enter client name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Description</label>
                  <textarea placeholder="Enter project description" rows={4} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"></textarea>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Images</label>
                  <div className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Download size={24} />
                    </div>
                    <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                  <button onClick={() => setActiveTab('projects')} className="px-6 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">Cancel</button>
                  <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">Save Project</button>
                </div>
              </div>
            </motion.div>
          )}

          {['testimonials'].includes(activeTab) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
              {renderTopbar(
                activeTab.charAt(0).toUpperCase() + activeTab.slice(1), 
                'This section is under construction.'
              )}
              <div className="mt-8 bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
                <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FolderKanban size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
                <p className="text-gray-500 max-w-md mx-auto">
                  The {activeTab.replace('-', ' ')} feature is currently under development. Check back later for updates.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
