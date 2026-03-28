import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  AlertCircle, 
  Info, 
  TrendingUp, 
  Settings,
  Search,
  X,
  Maximize2,
  Minimize2,
  Activity,
  Server,
  Database,
  Cpu,
  HardDrive,
  Zap,
  Clock,
  Users,
  BarChart3,
  Calendar,
  FileText
} from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
  SYSTEM: 'system'
};

// Generate system metrics data
const generateMetrics = () => ({
  cpu: Math.floor(Math.random() * 40 + 30),
  memory: Math.floor(Math.random() * 30 + 50),
  disk: Math.floor(Math.random() * 20 + 60),
  network: Math.floor(Math.random() * 50 + 30),
  activeUsers: Math.floor(Math.random() * 100 + 450),
  apiCalls: Math.floor(Math.random() * 5000 + 15000),
  responseTime: Math.floor(Math.random() * 100 + 150),
  uptime: 99.8 + (Math.random() * 0.19)
});

// Generate chart data
const generateChartData = () => {
  const hours = [];
  for (let i = 23; i >= 0; i--) {
    hours.push({
      time: `${i}:00`,
      requests: Math.floor(Math.random() * 3000 + 5000),
      errors: Math.floor(Math.random() * 50 + 10),
      responseTime: Math.floor(Math.random() * 150 + 100)
    });
  }
  return hours.reverse();
};

// Generate activity log
const generateActivity = (id) => {
  const activities = [
    { type: 'deployment', icon: 'rocket', message: 'Deployed version 2.1.0 to production', user: 'System' },
    { type: 'user', icon: 'user', message: 'New user registration: john.doe@example.com', user: 'Auth Service' },
    { type: 'database', icon: 'database', message: 'Database backup completed successfully', user: 'Backup Service' },
    { type: 'error', icon: 'alert', message: 'Rate limit exceeded for IP 192.168.1.45', user: 'API Gateway' },
    { type: 'success', icon: 'check', message: 'Payment processed: $1,234.56', user: 'Payment Service' },
    { type: 'warning', icon: 'alert-triangle', message: 'High memory usage detected on server-03', user: 'Monitoring' },
    { type: 'api', icon: 'activity', message: 'API endpoint /api/users created', user: 'Developer' },
    { type: 'security', icon: 'shield', message: 'Security scan completed - no vulnerabilities', user: 'Security' }
  ];
  
  const activity = activities[Math.floor(Math.random() * activities.length)];
  return {
    id,
    ...activity,
    timestamp: new Date()
  };
};

const generateNotification = (id) => {
  const types = Object.values(NOTIFICATION_TYPES);
  const type = types[Math.floor(Math.random() * types.length)];
  
  const templates = {
    success: [
      { title: 'Deployment Successful', message: 'API v2.1.0 deployed to production cluster' },
      { title: 'Build Completed', message: 'Frontend build finished in 45s' },
      { title: 'Data Sync Complete', message: '1,247 records synchronized successfully' },
      { title: 'Payment Processed', message: 'Transaction #12345 completed' },
      { title: 'Backup Complete', message: 'Database backup finished successfully' }
    ],
    error: [
      { title: 'Database Connection Failed', message: 'Unable to connect to SQL Server instance' },
      { title: 'API Request Timeout', message: 'Authentication service not responding' },
      { title: 'Cache Invalidation Error', message: 'Redis connection lost' },
      { title: 'Build Failed', message: 'Compilation error in UserController.cs' },
      { title: 'Authentication Error', message: 'Invalid JWT token received' }
    ],
    warning: [
      { title: 'High Memory Usage', message: 'Server memory at 85% capacity' },
      { title: 'Rate Limit Approaching', message: 'API calls at 90% of limit' },
      { title: 'Certificate Expiring', message: 'SSL certificate expires in 7 days' },
      { title: 'Disk Space Low', message: 'Only 15GB remaining on C: drive' },
      { title: 'Slow Query Detected', message: 'Query took 3.5s to execute' }
    ],
    info: [
      { title: 'New Feature Available', message: 'Real-time analytics dashboard now live' },
      { title: 'Scheduled Maintenance', message: 'System maintenance tonight 2:00 AM' },
      { title: 'Update Available', message: 'ASP.NET Core 8.0.3 released' },
      { title: 'New User Registered', message: '1,000th user signed up today' },
      { title: 'Report Generated', message: 'Monthly analytics report ready' }
    ],
    system: [
      { title: 'System Health Check', message: 'All services operational' },
      { title: 'Backup Completed', message: 'Database backup successful' },
      { title: 'Security Scan', message: 'No vulnerabilities detected' },
      { title: 'Cache Cleared', message: 'Redis cache flushed successfully' },
      { title: 'Service Restarted', message: 'Payment service restarted' }
    ]
  };

  const template = templates[type][Math.floor(Math.random() * templates[type].length)];
  
  return {
    id,
    type,
    ...template,
    timestamp: new Date(),
    read: false,
    priority: Math.random() > 0.7 ? 'high' : 'normal'
  };
};

function App() {
  const [notifications, setNotifications] = useState([]);
  const [activities, setActivities] = useState([]);
  const [metrics, setMetrics] = useState(generateMetrics());
  const [chartData, setChartData] = useState(generateChartData());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const notificationIdRef = useRef(1);
  const activityIdRef = useRef(1);

  // Simulate real-time notifications
  useEffect(() => {
    if (!autoGenerate) return;

    const interval = setInterval(() => {
      const newNotification = generateNotification(notificationIdRef.current++);
      setNotifications(prev => [newNotification, ...prev].slice(0, 50));
    }, Math.random() * 5000 + 3000);

    return () => clearInterval(interval);
  }, [autoGenerate]);

  // Simulate real-time activities
  useEffect(() => {
    if (!autoGenerate) return;

    const interval = setInterval(() => {
      const newActivity = generateActivity(activityIdRef.current++);
      setActivities(prev => [newActivity, ...prev].slice(0, 30));
    }, Math.random() * 4000 + 2000);

    return () => clearInterval(interval);
  }, [autoGenerate]);

  // Update metrics in real-time
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(generateMetrics());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Initialize with some notifications and activities
  useEffect(() => {
    const initialNotifications = Array.from({ length: 8 }, (_, i) => 
      generateNotification(notificationIdRef.current++)
    );
    setNotifications(initialNotifications);

    const initialActivities = Array.from({ length: 10 }, (_, i) => 
      generateActivity(activityIdRef.current++)
    );
    setActivities(initialActivities);
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const deleteNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const filteredNotifications = notifications.filter(notification => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && !notification.read) ||
                         (filter !== 'all' && filter !== 'unread' && notification.type === filter);
    
    const matchesSearch = searchQuery === '' ||
                         notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    switch(type) {
      case NOTIFICATION_TYPES.SUCCESS:
        return <Check className="notification-icon" />;
      case NOTIFICATION_TYPES.ERROR:
        return <AlertCircle className="notification-icon" />;
      case NOTIFICATION_TYPES.WARNING:
        return <AlertCircle className="notification-icon" />;
      case NOTIFICATION_TYPES.INFO:
        return <Info className="notification-icon" />;
      case NOTIFICATION_TYPES.SYSTEM:
        return <TrendingUp className="notification-icon" />;
      default:
        return <Bell className="notification-icon" />;
    }
  };

  return (
    <div className="app">
      <motion.header 
        className="header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="header-content">
          <div className="header-left">
            <motion.div 
              className="logo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Activity className="logo-icon" />
              <h1>Enterprise Dashboard</h1>
            </motion.div>
            <div className="header-stats">
              <span className="stat">
                <span className="stat-value">{notifications.length}</span>
                <span className="stat-label">Notifications</span>
              </span>
              <span className="stat">
                <span className="stat-value unread">{unreadCount}</span>
                <span className="stat-label">Unread</span>
              </span>
              <span className="stat">
                <span className="stat-value">{metrics.uptime.toFixed(2)}%</span>
                <span className="stat-label">Uptime</span>
              </span>
            </div>
          </div>

          <div className="header-right">
            <nav className="header-nav">
              <button 
                className={activeView === 'dashboard' ? 'active' : ''}
                onClick={() => setActiveView('dashboard')}
              >
                <BarChart3 size={18} />
                Dashboard
              </button>
              <button 
                className={activeView === 'notifications' ? 'active' : ''}
                onClick={() => setActiveView('notifications')}
              >
                <Bell size={18} />
                Notifications
                {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
              </button>
              <button 
                className={activeView === 'activity' ? 'active' : ''}
                onClick={() => setActiveView('activity')}
              >
                <Clock size={18} />
                Activity
              </button>
            </nav>
            <motion.button
              className="icon-button"
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isExpanded ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </motion.button>
            <motion.button
              className="icon-button"
              onClick={() => setShowSettings(!showSettings)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Settings size={20} />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="settings-panel"
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
          >
            <div className="settings-header">
              <h3>Settings</h3>
              <button onClick={() => setShowSettings(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="settings-content">
              <label className="setting-item">
                <input
                  type="checkbox"
                  checked={autoGenerate}
                  onChange={(e) => setAutoGenerate(e.target.checked)}
                />
                <span>Auto-generate data</span>
              </label>
              <button className="button-danger" onClick={clearAll}>
                Clear All Data
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`main-content ${isExpanded ? 'expanded' : ''}`}>
        {activeView === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* System Metrics Cards */}
            <div className="metrics-grid">
              <motion.div 
                className="metric-card"
                whileHover={{ scale: 1.02 }}
              >
                <div className="metric-icon cpu">
                  <Cpu size={24} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">CPU Usage</span>
                  <span className="metric-value">{metrics.cpu}%</span>
                  <div className="metric-bar">
                    <motion.div 
                      className="metric-bar-fill cpu"
                      initial={{ width: 0 }}
                      animate={{ width: `${metrics.cpu}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="metric-card"
                whileHover={{ scale: 1.02 }}
              >
                <div className="metric-icon memory">
                  <HardDrive size={24} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Memory</span>
                  <span className="metric-value">{metrics.memory}%</span>
                  <div className="metric-bar">
                    <motion.div 
                      className="metric-bar-fill memory"
                      initial={{ width: 0 }}
                      animate={{ width: `${metrics.memory}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="metric-card"
                whileHover={{ scale: 1.02 }}
              >
                <div className="metric-icon disk">
                  <Database size={24} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Disk Usage</span>
                  <span className="metric-value">{metrics.disk}%</span>
                  <div className="metric-bar">
                    <motion.div 
                      className="metric-bar-fill disk"
                      initial={{ width: 0 }}
                      animate={{ width: `${metrics.disk}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="metric-card"
                whileHover={{ scale: 1.02 }}
              >
                <div className="metric-icon network">
                  <Zap size={24} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Network</span>
                  <span className="metric-value">{metrics.network} Mbps</span>
                  <div className="metric-bar">
                    <motion.div 
                      className="metric-bar-fill network"
                      initial={{ width: 0 }}
                      animate={{ width: `${metrics.network}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.02 }}
              >
                <Users className="stat-icon" size={32} />
                <div className="stat-info">
                  <span className="stat-number">{metrics.activeUsers.toLocaleString()}</span>
                  <span className="stat-text">Active Users</span>
                </div>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.02 }}
              >
                <Activity className="stat-icon" size={32} />
                <div className="stat-info">
                  <span className="stat-number">{metrics.apiCalls.toLocaleString()}</span>
                  <span className="stat-text">API Calls/hour</span>
                </div>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.02 }}
              >
                <Clock className="stat-icon" size={32} />
                <div className="stat-info">
                  <span className="stat-number">{metrics.responseTime}ms</span>
                  <span className="stat-text">Avg Response</span>
                </div>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.02 }}
              >
                <Server className="stat-icon" size={32} />
                <div className="stat-info">
                  <span className="stat-number">{metrics.uptime.toFixed(2)}%</span>
                  <span className="stat-text">Uptime</span>
                </div>
              </motion.div>
            </div>

            {/* Charts */}
            <div className="charts-grid">
              <div className="chart-card">
                <h3>API Requests (24 Hours)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3448" />
                    <XAxis dataKey="time" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e2330', border: '1px solid #2d3448' }}
                      labelStyle={{ color: '#e8eaed' }}
                    />
                    <Area type="monotone" dataKey="requests" stroke="#06b6d4" fillOpacity={1} fill="url(#colorRequests)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Response Time & Errors</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3448" />
                    <XAxis dataKey="time" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e2330', border: '1px solid #2d3448' }}
                      labelStyle={{ color: '#e8eaed' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="responseTime" stroke="#10b981" name="Response Time (ms)" />
                    <Line type="monotone" dataKey="errors" stroke="#ef4444" name="Errors" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {activeView === 'notifications' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="toolbar">
              <div className="search-bar">
                <Search className="search-icon" size={18} />
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-buttons">
                <button
                  className={filter === 'all' ? 'active' : ''}
                  onClick={() => setFilter('all')}
                >
                  All
                </button>
                <button
                  className={filter === 'unread' ? 'active' : ''}
                  onClick={() => setFilter('unread')}
                >
                  Unread ({unreadCount})
                </button>
                <button
                  className={filter === NOTIFICATION_TYPES.SUCCESS ? 'active' : ''}
                  onClick={() => setFilter(NOTIFICATION_TYPES.SUCCESS)}
                >
                  Success
                </button>
                <button
                  className={filter === NOTIFICATION_TYPES.ERROR ? 'active' : ''}
                  onClick={() => setFilter(NOTIFICATION_TYPES.ERROR)}
                >
                  Errors
                </button>
                <button
                  className={filter === NOTIFICATION_TYPES.WARNING ? 'active' : ''}
                  onClick={() => setFilter(NOTIFICATION_TYPES.WARNING)}
                >
                  Warnings
                </button>
              </div>

              {unreadCount > 0 && (
                <motion.button
                  className="mark-all-button"
                  onClick={markAllAsRead}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <CheckCheck size={16} />
                  Mark All Read
                </motion.button>
              )}
            </div>

            <div className="notifications-container">
              <AnimatePresence mode="popLayout">
                {filteredNotifications.length === 0 ? (
                  <motion.div
                    className="empty-state"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <Bell size={64} />
                    <h2>No notifications</h2>
                    <p>You're all caught up!</p>
                  </motion.div>
                ) : (
                  filteredNotifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      className={`notification-card ${notification.type} ${notification.read ? 'read' : 'unread'} ${notification.priority === 'high' ? 'high-priority' : ''}`}
                      layout
                      initial={{ opacity: 0, y: -20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -100, scale: 0.8 }}
                      transition={{ 
                        delay: index < 10 ? index * 0.05 : 0,
                        type: "spring",
                        stiffness: 200,
                        damping: 20
                      }}
                      whileHover={{ scale: 1.02, translateX: 5 }}
                      onClick={() => !notification.read && markAsRead(notification.id)}
                    >
                      <div className="notification-icon-wrapper">
                        {getNotificationIcon(notification.type)}
                      </div>
                      
                      <div className="notification-content">
                        <div className="notification-header">
                          <h3>{notification.title}</h3>
                          <span className="notification-time">
                            {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                          </span>
                        </div>
                        <p>{notification.message}</p>
                      </div>

                      <motion.button
                        className="delete-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        whileHover={{ scale: 1.2, rotate: 90 }}
                        whileTap={{ scale: 0.8 }}
                      >
                        <X size={16} />
                      </motion.button>

                      {!notification.read && <div className="unread-indicator" />}
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {activeView === 'activity' && (
          <motion.div
            className="activity-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h2>System Activity Log</h2>
            <div className="activity-container">
              <AnimatePresence mode="popLayout">
                {activities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    className={`activity-item ${activity.type}`}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: index < 10 ? index * 0.03 : 0 }}
                  >
                    <div className="activity-time">
                      {format(activity.timestamp, 'HH:mm:ss')}
                    </div>
                    <div className="activity-content">
                      <FileText size={16} />
                      <span className="activity-message">{activity.message}</span>
                      <span className="activity-user">{activity.user}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default App;
