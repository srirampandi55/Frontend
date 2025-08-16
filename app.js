// LMS Dashboard Application JavaScript

// Mock Data
const mockData = {
  mockUsers: [
    {
      id: 1,
      name: "John Doe",
      role: "admin",
      email: "john.admin@lms.edu",
      avatar: "https://via.placeholder.com/40/007bff/ffffff?text=JD",
      lastLogin: "2024-08-16T10:30:00Z"
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "student",
      email: "jane.student@lms.edu",
      avatar: "https://via.placeholder.com/40/28a745/ffffff?text=JS",
      enrolledCourses: 4,
      completedAssignments: 12,
      avgGrade: 87
    }
  ],
  courses: [
    {
      id: 1,
      title: "Data Structures & Algorithms",
      instructor: "Dr. Johnson",
      enrolled: 145,
      completionRate: 78,
      progress: 65,
      nextDeadline: "2024-08-20T23:59:00Z",
      assignments: [
        {name: "Binary Trees", due: "2024-08-20", status: "pending"},
        {name: "Graph Theory", due: "2024-08-25", status: "submitted"},
        {name: "Dynamic Programming", due: "2024-08-30", status: "not_started"}
      ]
    },
    {
      id: 2,
      title: "Web Development Fundamentals",
      instructor: "Prof. Williams",
      enrolled: 230,
      completionRate: 84,
      progress: 92,
      nextDeadline: "2024-08-18T23:59:00Z"
    },
    {
      id: 3,
      title: "Machine Learning Basics",
      instructor: "Dr. Chen",
      enrolled: 89,
      completionRate: 71,
      progress: 45,
      nextDeadline: "2024-08-22T23:59:00Z"
    }
  ],
  systemStats: {
    totalUsers: 1247,
    totalCourses: 45,
    activeUsers: 892,
    completionRate: 76,
    monthlyGrowth: 12,
    totalAssignments: 234,
    avgGrade: 82.4
  },
  enrollmentTrends: [
    {month: "Jan", enrollments: 120, completions: 89},
    {month: "Feb", enrollments: 145, completions: 112},
    {month: "Mar", enrollments: 168, completions: 134},
    {month: "Apr", enrollments: 192, completions: 158},
    {month: "May", enrollments: 210, completions: 187},
    {month: "Jun", enrollments: 245, completions: 213},
    {month: "Jul", enrollments: 278, completions: 241},
    {month: "Aug", enrollments: 295, completions: 267}
  ],
  gradeDistribution: [
    {grade: "A", count: 145, percentage: 35},
    {grade: "B", count: 178, percentage: 43},
    {grade: "C", count: 67, percentage: 16},
    {grade: "D", count: 18, percentage: 4},
    {grade: "F", count: 7, percentage: 2}
  ],
  recentActivity: [
    {
      user: "Alice Johnson",
      action: "completed assignment",
      course: "Data Structures",
      timestamp: "2024-08-16T09:15:00Z"
    },
    {
      user: "Bob Wilson",
      action: "enrolled in course",
      course: "Web Development",
      timestamp: "2024-08-16T08:45:00Z"
    },
    {
      user: "Carol Brown",
      action: "submitted quiz",
      course: "Machine Learning",
      timestamp: "2024-08-16T07:30:00Z"
    }
  ],
  chatbotQA: {
    admin: [
      {
        question: "how many active users are there",
        answer: "There are currently 892 active users on the platform.",
        type: "text"
      },
      {
        question: "show enrollment trends",
        answer: "Here are the enrollment trends over the past 8 months:",
        type: "chart",
        chartType: "line",
        chartData: "enrollmentTrends"
      },
      {
        question: "what's the system completion rate",
        answer: "The overall system completion rate is 76%, which is a 5% improvement from last quarter.",
        type: "text"
      },
      {
        question: "display grade distribution",
        answer: "Here's the current grade distribution across all courses:",
        type: "chart",
        chartType: "doughnut",
        chartData: "gradeDistribution"
      },
      {
        question: "enrollment trends",
        answer: "Here are the enrollment trends over the past 8 months:",
        type: "chart",
        chartType: "line",
        chartData: "enrollmentTrends"
      },
      {
        question: "grade distribution",
        answer: "Here's the current grade distribution across all courses:",
        type: "chart",
        chartType: "doughnut",
        chartData: "gradeDistribution"
      }
    ],
    student: [
      {
        question: "what's my progress",
        answer: "You have completed 12 assignments with an average grade of 87%. Your overall progress is 65%.",
        type: "text"
      },
      {
        question: "show my progress",
        answer: "Here's your progress across all enrolled courses:",
        type: "chart",
        chartType: "bar",
        chartData: "studentProgress"
      },
      {
        question: "when are my next deadlines",
        answer: "Your next assignment is due on August 20th for Data Structures & Algorithms.",
        type: "text"
      },
      {
        question: "how am i performing",
        answer: "You're performing well! Your average grade is 87%, which is above the class average of 82.4%.",
        type: "text"
      },
      {
        question: "my progress",
        answer: "Here's your progress across all enrolled courses:",
        type: "chart",
        chartType: "bar",
        chartData: "studentProgress"
      }
    ]
  },
  studentProgress: [
    {course: "Data Structures", progress: 65, maxScore: 100},
    {course: "Web Development", progress: 92, maxScore: 100},
    {course: "Machine Learning", progress: 45, maxScore: 100}
  ]
};

// Application State
class LMSApp {
  constructor() {
    this.currentRole = null;
    this.currentUser = null;
    this.sidebarOpen = false;
    this.charts = new Map(); // Store chart instances
    
    this.init();
  }

  init() {
    // Ensure chatbot is hidden initially
    this.closeChatbot();
    this.bindEvents();
    this.showRoleSelector();
  }

  // Event Binding
  bindEvents() {
    // Role selection
    document.querySelectorAll('.role-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const role = e.currentTarget.dataset.role;
        this.selectRole(role);
      });
    });

    // Switch role button
    const switchRoleBtn = document.getElementById('switchRole');
    if (switchRoleBtn) {
      switchRoleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.showRoleSelector();
      });
    }

    // Sidebar toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleSidebar();
      });
    }

    // Chatbot events
    const chatbotToggle = document.getElementById('chatbotToggle');
    if (chatbotToggle) {
      chatbotToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.openChatbot();
      });
    }

    const chatbotClose = document.getElementById('chatbotClose');
    if (chatbotClose) {
      chatbotClose.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeChatbot();
      });
    }

    const chatSend = document.getElementById('chatSend');
    if (chatSend) {
      chatSend.addEventListener('click', (e) => {
        e.preventDefault();
        this.sendMessage();
      });
    }

    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.sendMessage();
        }
      });
    }

    // Close chatbot when clicking outside
    const chatbotModal = document.getElementById('chatbotModal');
    if (chatbotModal) {
      chatbotModal.addEventListener('click', (e) => {
        if (e.target.id === 'chatbotModal') {
          this.closeChatbot();
        }
      });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('sidebar');
      const menuToggle = document.getElementById('menuToggle');
      
      if (window.innerWidth <= 768 && this.sidebarOpen && 
          sidebar && !sidebar.contains(e.target) && 
          menuToggle && !menuToggle.contains(e.target)) {
        this.closeSidebar();
      }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        this.closeSidebar();
      }
    });
  }

  // Role Management
  selectRole(role) {
    console.log('Selecting role:', role);
    this.currentRole = role;
    this.currentUser = mockData.mockUsers.find(user => user.role === role);
    
    this.hideRoleSelector();
    this.showDashboard();
    this.updateHeader();
    this.renderSidebar();
    this.renderDashboard();
  }

  showRoleSelector() {
    const roleSelector = document.getElementById('roleSelector');
    const dashboard = document.getElementById('dashboard');
    
    if (roleSelector) roleSelector.classList.remove('hidden');
    if (dashboard) dashboard.classList.add('hidden');
    
    // Reset role state
    this.currentRole = null;
    this.currentUser = null;
  }

  hideRoleSelector() {
    const roleSelector = document.getElementById('roleSelector');
    if (roleSelector) roleSelector.classList.add('hidden');
  }

  showDashboard() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) dashboard.classList.remove('hidden');
  }

  // Header Management
  updateHeader() {
    const roleIndicator = document.getElementById('roleIndicator');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');

    if (roleIndicator && this.currentRole) {
      roleIndicator.textContent = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);
    }
    if (userName && this.currentUser) {
      userName.textContent = this.currentUser.name;
    }
    if (userAvatar && this.currentUser) {
      userAvatar.src = this.currentUser.avatar;
    }
  }

  // Sidebar Management
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
    const sidebar = document.getElementById('sidebar');
    
    if (sidebar) {
      if (this.sidebarOpen) {
        sidebar.classList.add('dashboard__sidebar--open');
      } else {
        sidebar.classList.remove('dashboard__sidebar--open');
      }
    }
  }

  closeSidebar() {
    this.sidebarOpen = false;
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.remove('dashboard__sidebar--open');
    }
  }

  renderSidebar() {
    const menuItems = this.getSidebarItems();
    const sidebarMenu = document.getElementById('sidebarMenu');
    
    if (!sidebarMenu) return;
    
    sidebarMenu.innerHTML = menuItems.map(item => `
      <li class="sidebar__item">
        <a href="#" class="sidebar__link ${item.active ? 'sidebar__link--active' : ''}" data-section="${item.id}">
          <i class="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      </li>
    `).join('');

    // Add click events to sidebar links
    sidebarMenu.querySelectorAll('.sidebar__link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = e.currentTarget.dataset.section;
        this.navigateToSection(section);
      });
    });
  }

  getSidebarItems() {
    if (this.currentRole === 'admin') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt', active: true },
        { id: 'users', label: 'User Management', icon: 'fas fa-users', active: false },
        { id: 'courses', label: 'Course Management', icon: 'fas fa-book', active: false },
        { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar', active: false },
        { id: 'settings', label: 'System Settings', icon: 'fas fa-cog', active: false }
      ];
    } else {
      return [
        { id: 'dashboard', label: 'My Dashboard', icon: 'fas fa-home', active: true },
        { id: 'courses', label: 'My Courses', icon: 'fas fa-graduation-cap', active: false },
        { id: 'assignments', label: 'Assignments', icon: 'fas fa-tasks', active: false },
        { id: 'grades', label: 'Grades', icon: 'fas fa-chart-line', active: false },
        { id: 'profile', label: 'Profile', icon: 'fas fa-user', active: false }
      ];
    }
  }

  navigateToSection(section) {
    // Update active sidebar item
    document.querySelectorAll('.sidebar__link').forEach(link => {
      link.classList.remove('sidebar__link--active');
    });
    const activeLink = document.querySelector(`[data-section="${section}"]`);
    if (activeLink) {
      activeLink.classList.add('sidebar__link--active');
    }

    // Render section content
    this.renderDashboard(section);
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      this.closeSidebar();
    }
  }

  // Dashboard Rendering
  renderDashboard(section = 'dashboard') {
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    if (this.currentRole === 'admin') {
      mainContent.innerHTML = this.renderAdminDashboard(section);
    } else {
      mainContent.innerHTML = this.renderStudentDashboard(section);
    }

    // Initialize charts after DOM is updated
    setTimeout(() => {
      this.initializeCharts();
    }, 100);
  }

  renderAdminDashboard(section) {
    if (section !== 'dashboard') {
      return `
        <div class="section-placeholder">
          <div class="card">
            <div class="card__body" style="text-align: center; padding: 60px 20px;">
              <i class="fas fa-construction" style="font-size: 48px; color: var(--color-text-secondary); margin-bottom: 20px;"></i>
              <h3>Section Under Development</h3>
              <p style="color: var(--color-text-secondary);">The ${section.charAt(0).toUpperCase() + section.slice(1)} section is coming soon!</p>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="dashboard-section">
        <div class="section-header" style="margin-bottom: 24px;">
          <h2 style="margin: 0; color: var(--color-text);">Admin Dashboard</h2>
          <p style="color: var(--color-text-secondary); margin: 4px 0 0 0;">Welcome back, ${this.currentUser ? this.currentUser.name : 'Admin'}</p>
        </div>

        <!-- Stats Cards -->
        <div class="dashboard-grid dashboard-grid--stats">
          ${this.renderStatsCard('Total Users', mockData.systemStats.totalUsers, 'fas fa-users', '+12%', true)}
          ${this.renderStatsCard('Active Users', mockData.systemStats.activeUsers, 'fas fa-user-check', '+8%', true)}
          ${this.renderStatsCard('Total Courses', mockData.systemStats.totalCourses, 'fas fa-book', '+3%', true)}
          ${this.renderStatsCard('Completion Rate', mockData.systemStats.completionRate + '%', 'fas fa-chart-line', '+5%', true)}
        </div>

        <!-- Charts and Tables -->
        <div class="dashboard-grid">
          <div class="chart-widget">
            <div class="chart-widget__header">
              <h3 class="chart-widget__title">Enrollment Trends</h3>
            </div>
            <div class="chart-widget__content">
              <div class="chart__container" style="position: relative; height: 300px;">
                <canvas id="enrollmentChart"></canvas>
              </div>
            </div>
          </div>

          <div class="chart-widget">
            <div class="chart-widget__header">
              <h3 class="chart-widget__title">Grade Distribution</h3>
            </div>
            <div class="chart-widget__content">
              <div class="chart__container" style="position: relative; height: 300px;">
                <canvas id="gradeChart"></canvas>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity Table -->
        <div class="table-widget">
          <div class="table-widget__header">
            <h3 class="table-widget__title">Recent Activity</h3>
          </div>
          <div class="table-widget__content">
            <table class="table">
              <thead class="table__head">
                <tr>
                  <th>User</th>
                  <th>Action</th>
                  <th>Course</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody class="table__body">
                ${mockData.recentActivity.map(activity => `
                  <tr>
                    <td>${activity.user}</td>
                    <td>${activity.action}</td>
                    <td>${activity.course}</td>
                    <td>${this.formatTime(activity.timestamp)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  renderStudentDashboard(section) {
    if (section !== 'dashboard') {
      return `
        <div class="section-placeholder">
          <div class="card">
            <div class="card__body" style="text-align: center; padding: 60px 20px;">
              <i class="fas fa-construction" style="font-size: 48px; color: var(--color-text-secondary); margin-bottom: 20px;"></i>
              <h3>Section Under Development</h3>
              <p style="color: var(--color-text-secondary);">The ${section.charAt(0).toUpperCase() + section.slice(1)} section is coming soon!</p>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="dashboard-section">
        <div class="section-header" style="margin-bottom: 24px;">
          <h2 style="margin: 0; color: var(--color-text);">My Dashboard</h2>
          <p style="color: var(--color-text-secondary); margin: 4px 0 0 0;">Welcome back, ${this.currentUser ? this.currentUser.name : 'Student'}</p>
        </div>

        <!-- Stats Cards -->
        <div class="dashboard-grid dashboard-grid--stats">
          ${this.renderStatsCard('Enrolled Courses', this.currentUser ? this.currentUser.enrolledCourses : 4, 'fas fa-book-open', null, false)}
          ${this.renderStatsCard('Completed Assignments', this.currentUser ? this.currentUser.completedAssignments : 12, 'fas fa-check-circle', null, false)}
          ${this.renderStatsCard('Average Grade', (this.currentUser ? this.currentUser.avgGrade : 87) + '%', 'fas fa-star', null, false)}
          ${this.renderStatsCard('Overall Progress', '67%', 'fas fa-chart-line', '+12%', true)}
        </div>

        <!-- Progress Chart and Course List -->
        <div class="dashboard-grid">
          <div class="chart-widget">
            <div class="chart-widget__header">
              <h3 class="chart-widget__title">Course Progress</h3>
            </div>
            <div class="chart-widget__content">
              <div class="chart__container" style="position: relative; height: 300px;">
                <canvas id="progressChart"></canvas>
              </div>
            </div>
          </div>

          <div class="courses-grid">
            <h3 style="margin: 0 0 16px 0; color: var(--color-text);">My Courses</h3>
            ${mockData.courses.map(course => this.renderCourseCard(course)).join('')}
          </div>
        </div>

        <!-- Upcoming Assignments -->
        <div class="table-widget">
          <div class="table-widget__header">
            <h3 class="table-widget__title">Upcoming Assignments</h3>
          </div>
          <div class="table-widget__content">
            <table class="table">
              <thead class="table__head">
                <tr>
                  <th>Assignment</th>
                  <th>Course</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody class="table__body">
                ${mockData.courses[0].assignments.map(assignment => `
                  <tr>
                    <td>${assignment.name}</td>
                    <td>Data Structures & Algorithms</td>
                    <td>${this.formatDate(assignment.due)}</td>
                    <td>
                      <span class="status ${this.getStatusClass(assignment.status)}">
                        ${this.formatStatus(assignment.status)}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  renderStatsCard(label, value, icon, change, isPositive) {
    return `
      <div class="stats-card">
        <div class="stats-card__icon">
          <i class="${icon}"></i>
        </div>
        <div class="stats-card__content">
          <div class="stats-card__value">${value}</div>
          <div class="stats-card__label">${label}</div>
          ${change ? `<div class="stats-card__change stats-card__change--${isPositive ? 'positive' : 'negative'}">${change}</div>` : ''}
        </div>
      </div>
    `;
  }

  renderCourseCard(course) {
    return `
      <div class="course-card" style="margin-bottom: 16px;">
        <div class="course-card__header">
          <h4 class="course-card__title">${course.title}</h4>
          <p class="course-card__instructor">${course.instructor}</p>
        </div>
        <div class="course-card__progress">
          <div class="progress__text">
            <span>Progress</span>
            <span>${course.progress}%</span>
          </div>
          <div class="progress">
            <div class="progress__bar" style="width: ${course.progress}%"></div>
          </div>
        </div>
        <div class="course-card__meta">
          <span>Due: ${this.formatDate(course.nextDeadline)}</span>
          <span>${course.enrolled} enrolled</span>
        </div>
      </div>
    `;
  }

  // Chart Initialization
  initializeCharts() {
    if (this.currentRole === 'admin') {
      this.createEnrollmentChart();
      this.createGradeChart();
    } else {
      this.createProgressChart();
    }
  }

  createEnrollmentChart() {
    const canvas = document.getElementById('enrollmentChart');
    if (!canvas) return;

    // Destroy existing chart if it exists
    if (this.charts.has('enrollment')) {
      this.charts.get('enrollment').destroy();
    }

    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: mockData.enrollmentTrends.map(item => item.month),
        datasets: [
          {
            label: 'Enrollments',
            data: mockData.enrollmentTrends.map(item => item.enrollments),
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Completions',
            data: mockData.enrollmentTrends.map(item => item.completions),
            borderColor: '#FFC185',
            backgroundColor: 'rgba(255, 193, 133, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

    this.charts.set('enrollment', chart);
  }

  createGradeChart() {
    const canvas = document.getElementById('gradeChart');
    if (!canvas) return;

    // Destroy existing chart if it exists
    if (this.charts.has('grade')) {
      this.charts.get('grade').destroy();
    }

    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: mockData.gradeDistribution.map(item => item.grade),
        datasets: [{
          data: mockData.gradeDistribution.map(item => item.count),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          }
        }
      }
    });

    this.charts.set('grade', chart);
  }

  createProgressChart() {
    const canvas = document.getElementById('progressChart');
    if (!canvas) return;

    // Destroy existing chart if it exists
    if (this.charts.has('progress')) {
      this.charts.get('progress').destroy();
    }

    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: mockData.studentProgress.map(item => item.course),
        datasets: [{
          label: 'Progress (%)',
          data: mockData.studentProgress.map(item => item.progress),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
          borderColor: ['#1FB8CD', '#FFC185', '#B4413C'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });

    this.charts.set('progress', chart);
  }

  // Chatbot Management
  openChatbot() {
    const chatbotModal = document.getElementById('chatbotModal');
    if (chatbotModal) {
      chatbotModal.classList.remove('hidden');
    }
  }

  closeChatbot() {
    const chatbotModal = document.getElementById('chatbotModal');
    if (chatbotModal) {
      chatbotModal.classList.add('hidden');
    }
  }

  sendMessage() {
    const input = document.getElementById('chatInput');
    if (!input) return;
    
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message
    this.addChatMessage(message, 'user');
    input.value = '';

    // Process bot response
    setTimeout(() => {
      this.processBotResponse(message);
    }, 500);
  }

  addChatMessage(message, type, isChart = false, chartData = null) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat__message chat__message--${type}`;

    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'chat__avatar';
    avatarDiv.innerHTML = type === 'bot' ? '<i class="fas fa-robot"></i>' : (this.currentUser ? this.currentUser.name.split(' ').map(n => n[0]).join('') : 'U');

    const contentDiv = document.createElement('div');
    contentDiv.className = 'chat__content';

    if (isChart && chartData) {
      const chartId = `chat-chart-${Date.now()}`;
      contentDiv.innerHTML = `
        <p>${message}</p>
        <div class="chat__chart">
          <div class="chart__container" style="position: relative; height: 200px;">
            <canvas id="${chartId}"></canvas>
          </div>
        </div>
        <small class="chat__time">Just now</small>
      `;
    } else {
      contentDiv.innerHTML = `
        <p>${message}</p>
        <small class="chat__time">Just now</small>
      `;
    }

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Initialize chart if needed
    if (isChart && chartData) {
      setTimeout(() => {
        const canvas = document.getElementById(chartId);
        if (canvas) {
          this.createChatChart(canvas, chartData);
        }
      }, 100);
    }
  }

  processBotResponse(userMessage) {
    const qaData = mockData.chatbotQA[this.currentRole] || mockData.chatbotQA.admin;
    const response = this.findBestMatch(userMessage, qaData);

    if (response) {
      if (response.type === 'chart') {
        this.addChatMessage(response.answer, 'bot', true, {
          type: response.chartType,
          dataKey: response.chartData
        });
      } else {
        this.addChatMessage(response.answer, 'bot');
      }
    } else {
      const defaultResponse = `I'm sorry, I didn't understand that. Try asking about ${this.currentRole === 'admin' ? 'enrollment trends, grade distribution, or system statistics' : 'your progress, deadlines, or performance'}.`;
      this.addChatMessage(defaultResponse, 'bot');
    }
  }

  findBestMatch(userMessage, qaData) {
    const normalizedMessage = userMessage.toLowerCase();
    
    // First try exact matches
    for (const qa of qaData) {
      if (normalizedMessage.includes(qa.question.toLowerCase())) {
        return qa;
      }
    }

    // Then try partial matches with keywords
    const keywords = ['progress', 'enrollment', 'trends', 'grade', 'distribution', 'performance', 'deadlines'];
    for (const keyword of keywords) {
      if (normalizedMessage.includes(keyword)) {
        for (const qa of qaData) {
          if (qa.question.toLowerCase().includes(keyword)) {
            return qa;
          }
        }
      }
    }

    return null;
  }

  createChatChart(canvas, chartData) {
    const ctx = canvas.getContext('2d');
    let data, options;

    switch (chartData.dataKey) {
      case 'enrollmentTrends':
        data = {
          labels: mockData.enrollmentTrends.map(item => item.month),
          datasets: [{
            label: 'Enrollments',
            data: mockData.enrollmentTrends.map(item => item.enrollments),
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4,
            fill: true
          }]
        };
        break;
      case 'gradeDistribution':
        data = {
          labels: mockData.gradeDistribution.map(item => item.grade),
          datasets: [{
            data: mockData.gradeDistribution.map(item => item.count),
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
          }]
        };
        break;
      case 'studentProgress':
        data = {
          labels: mockData.studentProgress.map(item => item.course),
          datasets: [{
            label: 'Progress (%)',
            data: mockData.studentProgress.map(item => item.progress),
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
          }]
        };
        break;
    }

    options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: chartData.type === 'doughnut',
          position: 'bottom'
        }
      },
      scales: chartData.type !== 'doughnut' ? {
        y: {
          beginAtZero: true
        }
      } : {}
    };

    new Chart(ctx, {
      type: chartData.type,
      data: data,
      options: options
    });
  }

  // Utility Functions
  formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000 / 60); // minutes

    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  }

  getStatusClass(status) {
    switch (status) {
      case 'submitted': return 'status--success';
      case 'pending': return 'status--warning';
      case 'not_started': return 'status--error';
      default: return 'status--info';
    }
  }

  formatStatus(status) {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  window.lmsApp = new LMSApp();
});