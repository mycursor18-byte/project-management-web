// Global Variables
let projectsData = [];
let changesData = [];
let currentEditingId = null;

// Chart instances
let statusChart = null;
let countryChart = null;
let priorityChart = null;
let managerChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadData();
    setupEventListeners();
    setupNavigation();
    initializeCharts();
}

// Load data from CSV files (simulated with sample data)
function loadData() {
    // Sample project data based on the CSV structure
    projectsData = [
        {
            id: 1,
            srNo: 5,
            loadType: 'GH',
            country: 'IND',
            projectName: 'Cabin Cleaning Check',
            priority: '',
            app: 'YES',
            dashboard: 'YES',
            status: 'LIVE',
            date: '2023-07-05',
            startDate: '2023-05-05',
            endDate: '2023-07-05',
            manager: 'Namith Karkera',
            remark: ''
        },
        {
            id: 2,
            srNo: 5,
            loadType: 'GH',
            country: 'IST',
            projectName: 'Cabin Cleaning Check',
            priority: 'High',
            app: 'YES',
            dashboard: 'YES',
            status: 'FRD',
            date: '2025-09-09',
            startDate: '2025-09-09',
            endDate: '2025-10-10',
            manager: 'Serhat Sermen',
            remark: 'Waiting for App Translation & Airline email list from business'
        },
        {
            id: 3,
            srNo: 6,
            loadType: 'GH',
            country: 'IND',
            projectName: 'Cabin Item Found',
            priority: '',
            app: 'YES',
            dashboard: 'YES',
            status: 'LIVE',
            date: '2022-03-25',
            startDate: '2022-02-21',
            endDate: '2022-03-25',
            manager: 'Namith Karkera',
            remark: ''
        },
        {
            id: 4,
            srNo: 8,
            loadType: 'GH',
            country: 'IND',
            projectName: 'CARGO HOLD REPORTING',
            priority: '',
            app: 'YES',
            dashboard: 'YES',
            status: 'LIVE',
            date: '2023-12-28',
            startDate: '2023-11-20',
            endDate: '2023-12-28',
            manager: 'Namith Karkera',
            remark: ''
        },
        {
            id: 5,
            srNo: 9,
            loadType: 'Cargo',
            country: 'ISTW',
            projectName: 'CELEBI SMART CHECK-IT (NALLIAN CHECKLIST)',
            priority: '',
            app: 'YES',
            dashboard: 'YES',
            status: 'LIVE',
            date: '2024-07-30',
            startDate: '2024-05-28',
            endDate: '2024-07-30',
            manager: 'Serhat Sermen',
            remark: ''
        }
    ];

    // Sample change data based on the CSV structure
    changesData = [
        {
            id: 1,
            cmNumber: 'CM202507/04',
            company: 'Global',
            category: 'Enhancement',
            projectName: 'Global Operations Process Compliance',
            description: '1) Airline Name Change – AnadoluJet to AJet\nThe system still reflected the outdated name –AnadoluJet.\n2) Missing Airlines in the System\nDespite prior requests, the following airlines had not been added: Iran Aseman, Sichuan Airlines, Wizz Air Budapest.',
            requestor: 'ONUR KAN ÖDEŞ',
            requestDate: '2025-07-01',
            changeItem: 'PowerApps',
            priority: 'Normal',
            riskLevel: 'Low',
            processStatus: 'Success',
            implementationStatus: 'Success',
            beginDate: '2025-06-24',
            endDate: '2025-06-24'
        },
        {
            id: 2,
            cmNumber: 'CM202507/03',
            company: 'Global',
            category: 'Enhancement',
            projectName: 'Global Operations Process Compliance',
            description: 'Our request to add five new questions to the existing checklist had not been implemented.',
            requestor: 'ONUR KAN ÖDEŞ',
            requestDate: '2025-07-01',
            changeItem: 'PowerApps',
            priority: 'Normal',
            riskLevel: 'Medium',
            processStatus: 'Success',
            implementationStatus: 'Success',
            beginDate: '2025-06-24',
            endDate: '2025-06-24'
        },
        {
            id: 3,
            cmNumber: 'CM202507/02',
            company: 'Global',
            category: 'Customization',
            projectName: 'HOTO',
            description: 'Need to update TIME ZONE to turkey in HOTO report',
            requestor: 'BERK CEMİL ÖZCAN',
            requestDate: '2025-07-01',
            changeItem: 'PowerApps',
            priority: 'Normal',
            riskLevel: 'Low',
            processStatus: 'Success',
            implementationStatus: 'Success',
            beginDate: '2025-06-02',
            endDate: '2025-06-02'
        }
    ];

    // Load more sample data to populate the dashboard
    loadMoreSampleData();
    
    updateDashboard();
    renderProjectsTable();
    renderChangesTable();
}

function loadMoreSampleData() {
    // Add more sample projects to make the dashboard more interesting
    const additionalProjects = [
        { id: 6, srNo: 11, loadType: 'GH', country: 'IST', projectName: 'CREST | Celebi Real-time Equipment Serviceability Tracker', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2025-02-03', startDate: '2025-01-16', endDate: '2025-02-03', manager: 'Serhat Sermen', remark: '' },
        { id: 7, srNo: 13, loadType: 'GH', country: 'IND', projectName: 'Customer Penalty Tracker', priority: '', app: 'YES', dashboard: 'NO', status: 'LIVE', date: '2025-01-16', startDate: '2024-11-20', endDate: '2025-01-06', manager: 'Namith Karkera', remark: '' },
        { id: 8, srNo: 14, loadType: 'GH', country: 'IND', projectName: 'Daily Ramp Safety Checklist', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2021-08-12', startDate: '2021-07-20', endDate: '2021-08-12', manager: 'Namith Karkera', remark: '' },
        { id: 9, srNo: 15, loadType: 'GH', country: 'IND', projectName: 'Damaged Baggage Reporting', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2024-08-29', startDate: '2024-08-08', endDate: '2024-08-29', manager: 'Namith Karkera', remark: '' },
        { id: 10, srNo: 16, loadType: 'GH', country: 'IND', projectName: 'Damaged ULD Reporting', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2022-03-22', startDate: '2022-01-24', endDate: '2022-03-22', manager: 'Namith Karkera', remark: '' },
        { id: 11, srNo: 17, loadType: 'GH', country: 'IND', projectName: 'Digital Skill Card', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '', startDate: '', endDate: '', manager: 'Namith Karkera', remark: '' },
        { id: 12, srNo: 18, loadType: 'GH', country: 'IND', projectName: 'Digitalized Daily Briefing', priority: '', app: 'YES', dashboard: 'NO', status: 'LIVE', date: '2023-01-01', startDate: '2022-11-10', endDate: '2023-01-01', manager: 'Namith Karkera', remark: '' },
        { id: 13, srNo: 19, loadType: 'GH', country: 'IST', projectName: 'Driver Scoring Checklist', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2025-08-15', startDate: '2025-08-04', endDate: '2025-08-15', manager: 'Serhat Sermen', remark: '' },
        { id: 14, srNo: 20, loadType: 'GH', country: 'IND', projectName: 'Equipment\'s Rental Tracker', priority: '', app: 'YES', dashboard: 'NO', status: 'LIVE', date: '2025-04-24', startDate: '2025-03-05', endDate: '2025-04-24', manager: 'Namith Karkera', remark: '' },
        { id: 15, srNo: 23, loadType: 'Cargo', country: 'FRA', projectName: 'Frankfurt Pharma Check App', priority: 'High', app: '', dashboard: 'YES', status: 'UAT', date: '2025-09-15', startDate: '2025-05-20', endDate: '2025-09-15', manager: 'Ahmet Balakci', remark: 'App is in UAT, waiting for user to go live' }
    ];
    
    projectsData = [...projectsData, ...additionalProjects];
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const module = e.currentTarget.dataset.module;
            switchModule(module);
        });
    });

    // Project form
    document.getElementById('addProjectBtn').addEventListener('click', openProjectModal);
    document.getElementById('projectForm').addEventListener('submit', handleProjectSubmit);
    document.getElementById('cancelProject').addEventListener('click', closeProjectModal);

    // Change form
    document.getElementById('addChangeBtn').addEventListener('click', openChangeModal);
    document.getElementById('changeForm').addEventListener('submit', handleChangeSubmit);
    document.getElementById('cancelChange').addEventListener('click', closeChangeModal);

    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            modal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Export button
    document.getElementById('exportBtn').addEventListener('click', exportData);

    // Filters
    document.getElementById('countryFilter').addEventListener('change', applyFilters);
    document.getElementById('priorityFilter').addEventListener('change', applyFilters);
    document.getElementById('statusFilter').addEventListener('change', applyFilters);
}

// Navigation functions
function setupNavigation() {
    // Set initial active module
    switchModule('dashboard');
}

function switchModule(moduleName) {
    // Hide all modules
    document.querySelectorAll('.module').forEach(module => {
        module.classList.remove('active');
    });

    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected module
    document.getElementById(moduleName).classList.add('active');

    // Add active class to selected nav button
    document.querySelector(`[data-module="${moduleName}"]`).classList.add('active');

    // Update dashboard if switching to it
    if (moduleName === 'dashboard') {
        updateDashboard();
    }
}

// Dashboard functions
function updateDashboard() {
    updateKPIs();
    updateCharts();
    updateFilters();
}

function updateKPIs() {
    const totalProjects = projectsData.length;
    const liveProjects = projectsData.filter(p => p.status === 'LIVE').length;
    const delayedProjects = projectsData.filter(p => {
        if (!p.endDate) return false;
        return new Date(p.endDate) < new Date();
    }).length;
    const uniqueManagers = [...new Set(projectsData.map(p => p.manager).filter(m => m))].length;

    document.getElementById('total-projects').textContent = totalProjects;
    document.getElementById('live-projects').textContent = liveProjects;
    document.getElementById('delayed-projects').textContent = delayedProjects;
    document.getElementById('total-managers').textContent = uniqueManagers;
}

function initializeCharts() {
    // Initialize charts when dashboard is first loaded
    setTimeout(() => {
        updateCharts();
    }, 100);
}

function updateCharts() {
    updateStatusChart();
    updateCountryChart();
    updatePriorityChart();
    updateManagerChart();
}

function updateStatusChart() {
    const ctx = document.getElementById('statusChart');
    if (!ctx) return;

    const statusCounts = {};
    projectsData.forEach(project => {
        statusCounts[project.status] = (statusCounts[project.status] || 0) + 1;
    });

    if (statusChart) {
        statusChart.destroy();
    }

    statusChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(statusCounts),
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: [
                    '#28a745', '#ffc107', '#17a2b8', '#dc3545', '#6c757d', '#fd7e14', '#20c997'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateCountryChart() {
    const ctx = document.getElementById('countryChart');
    if (!ctx) return;

    const countryCounts = {};
    projectsData.forEach(project => {
        countryCounts[project.country] = (countryCounts[project.country] || 0) + 1;
    });

    if (countryChart) {
        countryChart.destroy();
    }

    countryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(countryCounts),
            datasets: [{
                label: 'Projects',
                data: Object.values(countryCounts),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updatePriorityChart() {
    const ctx = document.getElementById('priorityChart');
    if (!ctx) return;

    const priorityCounts = {};
    projectsData.forEach(project => {
        const priority = project.priority || 'Not Set';
        priorityCounts[priority] = (priorityCounts[priority] || 0) + 1;
    });

    if (priorityChart) {
        priorityChart.destroy();
    }

    priorityChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(priorityCounts),
            datasets: [{
                data: Object.values(priorityCounts),
                backgroundColor: [
                    '#dc3545', '#ffc107', '#28a745', '#6c757d'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateManagerChart() {
    const ctx = document.getElementById('managerChart');
    if (!ctx) return;

    const managerCounts = {};
    projectsData.forEach(project => {
        if (project.manager) {
            managerCounts[project.manager] = (managerCounts[project.manager] || 0) + 1;
        }
    });

    if (managerChart) {
        managerChart.destroy();
    }

    const sortedManagers = Object.entries(managerCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10); // Top 10 managers

    managerChart = new Chart(ctx, {
        type: 'horizontalBar',
        data: {
            labels: sortedManagers.map(([name]) => name),
            datasets: [{
                label: 'Projects',
                data: sortedManagers.map(([,count]) => count),
                backgroundColor: 'rgba(118, 75, 162, 0.8)',
                borderColor: 'rgba(118, 75, 162, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateFilters() {
    const countryFilter = document.getElementById('countryFilter');
    const countries = [...new Set(projectsData.map(p => p.country))].sort();
    
    countryFilter.innerHTML = '<option value="">All Countries</option>';
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countryFilter.appendChild(option);
    });
}

function applyFilters() {
    const countryFilter = document.getElementById('countryFilter').value;
    const priorityFilter = document.getElementById('priorityFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;

    let filteredData = projectsData;

    if (countryFilter) {
        filteredData = filteredData.filter(p => p.country === countryFilter);
    }
    if (priorityFilter) {
        filteredData = filteredData.filter(p => p.priority === priorityFilter);
    }
    if (statusFilter) {
        filteredData = filteredData.filter(p => p.status === statusFilter);
    }

    // Update charts with filtered data
    updateChartsWithData(filteredData);
}

function updateChartsWithData(data) {
    // Update status chart
    const statusCounts = {};
    data.forEach(project => {
        statusCounts[project.status] = (statusCounts[project.status] || 0) + 1;
    });

    if (statusChart) {
        statusChart.data.labels = Object.keys(statusCounts);
        statusChart.data.datasets[0].data = Object.values(statusCounts);
        statusChart.update();
    }

    // Update other charts similarly...
}

// Project Management functions
function openProjectModal(project = null) {
    const modal = document.getElementById('projectModal');
    const form = document.getElementById('projectForm');
    const title = document.getElementById('modalTitle');

    if (project) {
        title.textContent = 'Edit Project';
        currentEditingId = project.id;
        populateProjectForm(project);
    } else {
        title.textContent = 'Add New Project';
        currentEditingId = null;
        form.reset();
    }

    modal.style.display = 'block';
}

function populateProjectForm(project) {
    document.getElementById('projectSrNo').value = project.srNo || '';
    document.getElementById('projectLoadType').value = project.loadType || '';
    document.getElementById('projectCountry').value = project.country || '';
    document.getElementById('projectName').value = project.projectName || '';
    document.getElementById('projectPriority').value = project.priority || '';
    document.getElementById('projectApp').value = project.app || '';
    document.getElementById('projectDashboard').value = project.dashboard || '';
    document.getElementById('projectStatus').value = project.status || '';
    document.getElementById('projectDate').value = project.date || '';
    document.getElementById('projectStartDate').value = project.startDate || '';
    document.getElementById('projectEndDate').value = project.endDate || '';
    document.getElementById('projectManager').value = project.manager || '';
    document.getElementById('projectRemark').value = project.remark || '';
}

function handleProjectSubmit(e) {
    e.preventDefault();
    
    const formData = {
        srNo: document.getElementById('projectSrNo').value,
        loadType: document.getElementById('projectLoadType').value,
        country: document.getElementById('projectCountry').value,
        projectName: document.getElementById('projectName').value,
        priority: document.getElementById('projectPriority').value,
        app: document.getElementById('projectApp').value,
        dashboard: document.getElementById('projectDashboard').value,
        status: document.getElementById('projectStatus').value,
        date: document.getElementById('projectDate').value,
        startDate: document.getElementById('projectStartDate').value,
        endDate: document.getElementById('projectEndDate').value,
        manager: document.getElementById('projectManager').value,
        remark: document.getElementById('projectRemark').value
    };

    if (currentEditingId) {
        // Update existing project
        const index = projectsData.findIndex(p => p.id === currentEditingId);
        if (index !== -1) {
            projectsData[index] = { ...projectsData[index], ...formData };
            showMessage('Project updated successfully!', 'success');
        }
    } else {
        // Add new project
        const newProject = {
            id: Date.now(),
            ...formData
        };
        projectsData.push(newProject);
        showMessage('Project added successfully!', 'success');
    }

    closeProjectModal();
    renderProjectsTable();
    updateDashboard();
}

function closeProjectModal() {
    document.getElementById('projectModal').style.display = 'none';
    document.getElementById('projectForm').reset();
    currentEditingId = null;
}

function renderProjectsTable() {
    const tbody = document.getElementById('projectsTableBody');
    tbody.innerHTML = '';

    projectsData.forEach(project => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${project.srNo || ''}</td>
            <td>${project.loadType || ''}</td>
            <td>${project.country || ''}</td>
            <td>${project.projectName || ''}</td>
            <td><span class="status-badge priority-${(project.priority || 'normal').toLowerCase()}">${project.priority || 'Not Set'}</span></td>
            <td>${project.app || ''}</td>
            <td>${project.dashboard || ''}</td>
            <td><span class="status-badge status-${project.status.toLowerCase()}">${project.status}</span></td>
            <td>${project.date || ''}</td>
            <td>${project.startDate || ''}</td>
            <td>${project.endDate || ''}</td>
            <td>${project.manager || ''}</td>
            <td>${project.remark || ''}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn btn-warning" onclick="editProject(${project.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn btn-danger" onclick="deleteProject(${project.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editProject(id) {
    const project = projectsData.find(p => p.id === id);
    if (project) {
        openProjectModal(project);
    }
}

function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projectsData = projectsData.filter(p => p.id !== id);
        renderProjectsTable();
        updateDashboard();
        showMessage('Project deleted successfully!', 'success');
    }
}

// Change Management functions
function openChangeModal(change = null) {
    const modal = document.getElementById('changeModal');
    const form = document.getElementById('changeForm');
    const title = document.getElementById('changeModalTitle');

    if (change) {
        title.textContent = 'Edit Change Request';
        currentEditingId = change.id;
        populateChangeForm(change);
    } else {
        title.textContent = 'Add New Change Request';
        currentEditingId = null;
        form.reset();
    }

    modal.style.display = 'block';
}

function populateChangeForm(change) {
    document.getElementById('changeNumber').value = change.cmNumber || '';
    document.getElementById('changeCompany').value = change.company || '';
    document.getElementById('changeCategory').value = change.category || '';
    document.getElementById('changeProjectName').value = change.projectName || '';
    document.getElementById('changeDescription').value = change.description || '';
    document.getElementById('changeRequestor').value = change.requestor || '';
    document.getElementById('changeRequestDate').value = change.requestDate || '';
    document.getElementById('changeItem').value = change.changeItem || '';
    document.getElementById('changePriority').value = change.priority || '';
    document.getElementById('changeRiskLevel').value = change.riskLevel || '';
    document.getElementById('changeProcessStatus').value = change.processStatus || '';
    document.getElementById('changeImplementationStatus').value = change.implementationStatus || '';
    document.getElementById('changeBeginDate').value = change.beginDate || '';
    document.getElementById('changeEndDate').value = change.endDate || '';
}

function handleChangeSubmit(e) {
    e.preventDefault();
    
    const formData = {
        cmNumber: document.getElementById('changeNumber').value,
        company: document.getElementById('changeCompany').value,
        category: document.getElementById('changeCategory').value,
        projectName: document.getElementById('changeProjectName').value,
        description: document.getElementById('changeDescription').value,
        requestor: document.getElementById('changeRequestor').value,
        requestDate: document.getElementById('changeRequestDate').value,
        changeItem: document.getElementById('changeItem').value,
        priority: document.getElementById('changePriority').value,
        riskLevel: document.getElementById('changeRiskLevel').value,
        processStatus: document.getElementById('changeProcessStatus').value,
        implementationStatus: document.getElementById('changeImplementationStatus').value,
        beginDate: document.getElementById('changeBeginDate').value,
        endDate: document.getElementById('changeEndDate').value
    };

    if (currentEditingId) {
        // Update existing change
        const index = changesData.findIndex(c => c.id === currentEditingId);
        if (index !== -1) {
            changesData[index] = { ...changesData[index], ...formData };
            showMessage('Change request updated successfully!', 'success');
        }
    } else {
        // Add new change
        const newChange = {
            id: Date.now(),
            ...formData
        };
        changesData.push(newChange);
        showMessage('Change request added successfully!', 'success');
    }

    closeChangeModal();
    renderChangesTable();
}

function closeChangeModal() {
    document.getElementById('changeModal').style.display = 'none';
    document.getElementById('changeForm').reset();
    currentEditingId = null;
}

function renderChangesTable() {
    const tbody = document.getElementById('changesTableBody');
    tbody.innerHTML = '';

    changesData.forEach(change => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${change.cmNumber || ''}</td>
            <td>${change.company || ''}</td>
            <td>${change.category || ''}</td>
            <td>${change.projectName || ''}</td>
            <td>${change.description || ''}</td>
            <td>${change.requestor || ''}</td>
            <td>${change.requestDate || ''}</td>
            <td>${change.changeItem || ''}</td>
            <td><span class="status-badge priority-${(change.priority || 'normal').toLowerCase()}">${change.priority || 'Not Set'}</span></td>
            <td><span class="status-badge risk-${(change.riskLevel || 'low').toLowerCase()}">${change.riskLevel || 'Not Set'}</span></td>
            <td><span class="status-badge status-${(change.processStatus || 'pending').toLowerCase()}">${change.processStatus || 'Not Set'}</span></td>
            <td><span class="status-badge status-${(change.implementationStatus || 'pending').toLowerCase()}">${change.implementationStatus || 'Not Set'}</span></td>
            <td>${change.beginDate || ''}</td>
            <td>${change.endDate || ''}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn btn-warning" onclick="editChange(${change.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn btn-danger" onclick="deleteChange(${change.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editChange(id) {
    const change = changesData.find(c => c.id === id);
    if (change) {
        openChangeModal(change);
    }
}

function deleteChange(id) {
    if (confirm('Are you sure you want to delete this change request?')) {
        changesData = changesData.filter(c => c.id !== id);
        renderChangesTable();
        showMessage('Change request deleted successfully!', 'success');
    }
}

// Utility functions
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Insert at the top of the active module
    const activeModule = document.querySelector('.module.active');
    activeModule.insertBefore(messageDiv, activeModule.firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function exportData() {
    const activeModule = document.querySelector('.module.active');
    
    if (activeModule.id === 'dashboard') {
        exportDashboardData();
    } else if (activeModule.id === 'projects') {
        exportProjectsData();
    } else if (activeModule.id === 'changes') {
        exportChangesData();
    }
}

function exportDashboardData() {
    // Export all data as JSON
    const data = {
        projects: projectsData,
        changes: changesData,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `celebi-dashboard-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function exportProjectsData() {
    const csv = convertToCSV(projectsData, [
        'srNo', 'loadType', 'country', 'projectName', 'priority', 'app', 'dashboard', 
        'status', 'date', 'startDate', 'endDate', 'manager', 'remark'
    ]);
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projects-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function exportChangesData() {
    const csv = convertToCSV(changesData, [
        'cmNumber', 'company', 'category', 'projectName', 'description', 'requestor', 
        'requestDate', 'changeItem', 'priority', 'riskLevel', 'processStatus', 
        'implementationStatus', 'beginDate', 'endDate'
    ]);
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `changes-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function convertToCSV(data, columns) {
    const headers = columns.join(',');
    const rows = data.map(item => 
        columns.map(col => {
            const value = item[col] || '';
            // Escape commas and quotes in CSV
            return `"${String(value).replace(/"/g, '""')}"`;
        }).join(',')
    );
    
    return [headers, ...rows].join('\n');
}
