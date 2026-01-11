// Cybersecurity Dashboard - Main JavaScript

import { getIcon } from '../img/icons.js';

// DOM elements
let dashboardElements = {};
let incidentData = [];
let activeTab = 'all';
let currentTheme = 'dark';

// Initialize the dashboard
export function initDashboard() {
  // Cache DOM elements
  cacheDOMElements();

  // Initialize event listeners
  initEventListeners();

  // Load dashboard data
  loadDashboardData();

  // Load incident data
  loadIncidentData();

  // Initialize security metrics
  updateMetrics();

  // Initialize charts
  initCharts();
}

// Cache all DOM elements for performance
function cacheDOMElements() {
  dashboardElements = {
    tabs: document.querySelectorAll('.tab'),
    incidentTable: document.querySelector('.incident-table tbody'),
    themeToggle: document.querySelector('#theme-toggle'),
    securityScore: document.querySelector('#security-score'),
    activeThreatCount: document.querySelector('#active-threats'),
    vulnerabilityCount: document.querySelector('#vulnerabilities'),
    complianceScore: document.querySelector('#compliance-score'),
    searchInput: document.querySelector('.search-input'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    incidentView: document.querySelector('#incident-view'),
    complianceView: document.querySelector('#compliance-view'),
    userAccessView: document.querySelector('#user-access-view'),
    dashboardView: document.querySelector('#dashboard-view'),
    navLinks: document.querySelectorAll('.nav-link')
  };
}

// Initialize event listeners
function initEventListeners() {
  // Tab switching
  if (dashboardElements.tabs) {
    dashboardElements.tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        dashboardElements.tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeTab = tab.dataset.status || 'all';
        renderIncidentTable();
      });
    });
  }

  // Theme toggle
  if (dashboardElements.themeToggle) {
    dashboardElements.themeToggle.addEventListener('change', toggleTheme);
  }

  // Search functionality
  if (dashboardElements.searchInput) {
    dashboardElements.searchInput.addEventListener('input', handleSearch);
  }

  // Filter buttons
  if (dashboardElements.filterButtons) {
    dashboardElements.filterButtons.forEach(btn => {
      btn.addEventListener('click', handleFilter);
    });
  }

  // Navigation links
  if (dashboardElements.navLinks) {
    dashboardElements.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        if (view) {
          switchView(view);
        }
      });
    });
  }
}

// Toggle between light and dark theme
function toggleTheme() {
  const body = document.body;
  if (body.classList.contains('light-theme')) {
    body.classList.remove('light-theme');
    currentTheme = 'dark';
  } else {
    body.classList.add('light-theme');
    currentTheme = 'light';
  }

  // Update charts for theme
  updateChartsForTheme();

  // Save theme preference
  localStorage.setItem('securityDashboardTheme', currentTheme);
}

// Load the user's theme preference
function loadThemePreference() {
  const savedTheme = localStorage.getItem('securityDashboardTheme');
  if (savedTheme) {
    currentTheme = savedTheme;
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      if (dashboardElements.themeToggle) {
        dashboardElements.themeToggle.checked = true;
      }
    }
  }
}

// Handle search functionality
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase();
  const tableRows = dashboardElements.incidentTable.querySelectorAll('tr');

  tableRows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// Handle filtering
function handleFilter(e) {
  const filterType = e.currentTarget.dataset.filter;
  // Implementation depends on your filtering logic
  console.log('Filtering by:', filterType);
}

// Switch between different views
function switchView(viewName) {
  // Hide all views
  [dashboardElements.dashboardView,
   dashboardElements.incidentView,
   dashboardElements.complianceView,
   dashboardElements.userAccessView].forEach(view => {
    if (view) view.classList.add('hidden');
  });

  // Show requested view
  const targetView = document.querySelector(`#${viewName}-view`);
  if (targetView) {
    targetView.classList.remove('hidden');
  }

  // Update active navigation link
  dashboardElements.navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.view === viewName) {
      link.classList.add('active');
    }
  });
}

// Load mock dashboard data
function loadDashboardData() {
  // This would typically be an API call
  console.log('Loading dashboard data...');
  // Mock data is hardcoded in the updateMetrics function
}

// Load mock incident data
function loadIncidentData() {
  // This would typically be an API call to get incidents
  incidentData = [
    {
      id: 'INC-001',
      title: 'Suspicious Login Attempt',
      severity: 'critical',
      timestamp: '2025-04-20T08:13:42',
      status: 'new',
      source: '192.168.1.45',
      assignee: 'Sarah Chen'
    },
    {
      id: 'INC-002',
      title: 'Failed Firewall Rule Update',
      severity: 'warning',
      timestamp: '2025-04-20T07:42:18',
      status: 'investigating',
      source: 'Firewall-01',
      assignee: 'Mike Johnson'
    },
    {
      id: 'INC-003',
      title: 'Malware Detection on Workstation',
      severity: 'critical',
      timestamp: '2025-04-19T23:11:05',
      status: 'remediated',
      source: 'WS-DEV-12',
      assignee: 'Alex Wong'
    },
    {
      id: 'INC-004',
      title: 'Unauthorized Access Attempt',
      severity: 'critical',
      timestamp: '2025-04-19T18:26:33',
      status: 'investigating',
      source: '203.87.132.15',
      assignee: 'Sarah Chen'
    },
    {
      id: 'INC-005',
      title: 'SSL Certificate Expiration Warning',
      severity: 'warning',
      timestamp: '2025-04-19T14:05:22',
      status: 'investigating',
      source: 'api.example.com',
      assignee: 'Unassigned'
    },
    {
      id: 'INC-006',
      title: 'Data Exfiltration Attempt',
      severity: 'critical',
      timestamp: '2025-04-19T12:33:48',
      status: 'mitigated',
      source: '10.12.35.78',
      assignee: 'Mike Johnson'
    },
    {
      id: 'INC-007',
      title: 'System Update Failed',
      severity: 'warning',
      timestamp: '2025-04-19T11:15:17',
      status: 'remediated',
      source: 'DB-Server-3',
      assignee: 'Alex Wong'
    },
    {
      id: 'INC-008',
      title: 'DDoS Attack Detected',
      severity: 'critical',
      timestamp: '2025-04-19T08:05:41',
      status: 'mitigated',
      source: 'Multiple',
      assignee: 'Sarah Chen'
    }
  ];

  renderIncidentTable();
}

// Render the incident table based on active tab and filters
function renderIncidentTable() {
  if (!dashboardElements.incidentTable) return;

  // Clear the table
  dashboardElements.incidentTable.innerHTML = '';

  // Filter incidents based on activeTab
  const filteredIncidents = activeTab === 'all'
    ? incidentData
    : incidentData.filter(incident => incident.status === activeTab);

  // Generate HTML for each incident
  filteredIncidents.forEach(incident => {
    const row = document.createElement('tr');

    // Format date for better readability
    const date = new Date(incident.timestamp);
    const formattedDate = date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    row.innerHTML = `
      <td>${incident.id}</td>
      <td>${incident.title}</td>
      <td><span class="badge badge-${incident.severity}">${incident.severity}</span></td>
      <td>${formattedDate}</td>
      <td>${incident.source}</td>
      <td>${incident.assignee}</td>
      <td>
        <button class="btn btn-outline btn-sm">Details</button>
      </td>
    `;

    // Add event listener for the details button
    const detailsBtn = row.querySelector('.btn');
    detailsBtn.addEventListener('click', () => showIncidentDetails(incident));

    dashboardElements.incidentTable.appendChild(row);
  });
}

// Show incident details modal/panel
function showIncidentDetails(incident) {
  console.log('Showing details for incident:', incident);
  // Implementation for showing incident details would go here
  // This could be a modal or a slide-in panel
}

// Update security metrics with mock data
function updateMetrics() {
  if (dashboardElements.securityScore) {
    dashboardElements.securityScore.textContent = '78';
  }

  if (dashboardElements.activeThreatCount) {
    dashboardElements.activeThreatCount.textContent = '12';
  }

  if (dashboardElements.vulnerabilityCount) {
    dashboardElements.vulnerabilityCount.textContent = '38';
  }

  if (dashboardElements.complianceScore) {
    dashboardElements.complianceScore.textContent = '92%';
  }
}

// Initialize charts and graphs
function initCharts() {
  // This function would initialize charts using a library like Chart.js
  console.log('Initializing security dashboard charts...');

  // Mock implementation - in a real app, we'd use a charting library
  initThreatActivityChart();
  initVulnerabilityChart();
  initNetworkTrafficChart();
}

// Update chart themes based on current UI theme
function updateChartsForTheme() {
  // This would update chart colors based on theme
  console.log('Updating charts for theme:', currentTheme);
}

// Mock chart initializations
function initThreatActivityChart() {
  const chartContainer = document.querySelector('#threat-activity-chart');
  if (chartContainer) {
    chartContainer.innerHTML = `
      <div class="mock-chart" style="height: 100%; display: flex; align-items: center; justify-content: center;">
        <p>Threat Activity Chart (Mock)</p>
      </div>
    `;
  }
}

function initVulnerabilityChart() {
  const chartContainer = document.querySelector('#vulnerability-chart');
  if (chartContainer) {
    chartContainer.innerHTML = `
      <div class="mock-chart" style="height: 100%; display: flex; align-items: center; justify-content: center;">
        <p>Vulnerability Distribution Chart (Mock)</p>
      </div>
    `;
  }
}

function initNetworkTrafficChart() {
  const chartContainer = document.querySelector('#network-traffic-chart');
  if (chartContainer) {
    chartContainer.innerHTML = `
      <div class="mock-chart" style="height: 100%; display: flex; align-items: center; justify-content: center;">
        <p>Network Traffic Chart (Mock)</p>
      </div>
    `;
  }
}

// Entry point - initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  loadThemePreference();
  initDashboard();
});
