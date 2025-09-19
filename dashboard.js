// Dashboard page script

let projectsData = [];
let changesData = [];
let statusChart = null;
let countryChart = null;
let priorityChart = null;
let managerChart = null;

document.addEventListener('DOMContentLoaded', async () => {
    projectsData = await Utils.loadProjects();
    changesData = await Utils.loadChanges();
    bindSlicers();
    updateKPIs();
    updateFilters();
    renderCharts();
});

function bindSlicers() {
    document.getElementById('clearSlicers').addEventListener('click', () => {
        document.getElementById('countryFilter').value = '';
        document.getElementById('priorityFilter').value = '';
        document.getElementById('statusFilter').value = '';
        updateKPIs();
        renderCharts();
    });

    document.querySelectorAll('.tile-status').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('statusFilter').value = btn.dataset.status;
            renderCharts();
            updateKPIs();
        });
    });

    document.querySelectorAll('.mini-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('priorityFilter').value = btn.dataset.priority;
            renderCharts();
            updateKPIs();
        });
    });

    document.getElementById('countryFilter').addEventListener('change', () => { renderCharts(); updateKPIs(); });
    document.getElementById('priorityFilter').addEventListener('change', () => { renderCharts(); updateKPIs(); });
    document.getElementById('statusFilter').addEventListener('change', () => { renderCharts(); updateKPIs(); });
}

function getFiltered() {
    const c = document.getElementById('countryFilter').value;
    const p = document.getElementById('priorityFilter').value;
    const s = document.getElementById('statusFilter').value;
    return projectsData.filter(x => (!c || x.country === c) && (!p || x.priority === p) && (!s || x.status === s));
}

function updateKPIs() {
    const data = getFiltered();
    const countByStatus = (st) => data.filter(x => x.status === st).length;

    setText('kpi-total', data.length);
    setText('kpi-live', countByStatus('LIVE'));
    setText('count-tbe', countByStatus('TBE'));
    setText('count-frd', countByStatus('FRD'));
    setText('count-live', countByStatus('LIVE'));
    setText('count-uat', countByStatus('UAT'));
    setText('count-pip', countByStatus('PIP'));

    const high = data.filter(x => (x.priority || '').toLowerCase() === 'high');
    setText('kpi-high-wip-uat', high.filter(x => x.status === 'PIP' || x.status === 'UAT').length);
    setText('kpi-high-frd-pip', high.filter(x => x.status === 'FRD' || x.status === 'PIP').length);

    // secondary KPIs
    document.getElementById('total-projects').textContent = data.length;
    document.getElementById('live-projects').textContent = countByStatus('LIVE');
    const delayed = data.filter(p => p.endDate && new Date(p.endDate) < new Date()).length;
    document.getElementById('delayed-projects').textContent = delayed;
    const uniqueManagers = [...new Set(data.map(p => p.manager).filter(Boolean))].length;
    document.getElementById('total-managers').textContent = uniqueManagers;
}

function updateFilters() {
    const countryFilter = document.getElementById('countryFilter');
    const countries = [...new Set(projectsData.map(p => p.country).filter(Boolean))].sort();
    countryFilter.innerHTML = '<option value="">All Countries</option>';
    countries.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; countryFilter.appendChild(o); });
}

function renderCharts() {
    const data = getFiltered();
    renderStatusChart(data);
    renderCountryChart(data);
    renderPriorityChart(data);
    renderManagerChart(data);
}

function renderStatusChart(data) {
    const ctx = document.getElementById('statusChart'); if (!ctx) return;
    const counts = countBy(data, x => x.status);
    if (statusChart) statusChart.destroy();
    statusChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels: Object.keys(counts), datasets: [{ data: Object.values(counts), backgroundColor: ['#28a745','#ffc107','#17a2b8','#dc3545','#6c757d','#fd7e14','#20c997'], borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
}

function renderCountryChart(data) {
    const ctx = document.getElementById('countryChart'); if (!ctx) return;
    const counts = countBy(data, x => x.country);
    if (countryChart) countryChart.destroy();
    countryChart = new Chart(ctx, {
        type: 'bar',
        data: { labels: Object.keys(counts), datasets: [{ label: 'Projects', data: Object.values(counts), backgroundColor: 'rgba(102,126,234,0.8)', borderColor: 'rgba(102,126,234,1)', borderWidth: 1 }] },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
    });
}

function renderPriorityChart(data) {
    const ctx = document.getElementById('priorityChart'); if (!ctx) return;
    const counts = countBy(data, x => x.priority || 'Not Set');
    if (priorityChart) priorityChart.destroy();
    priorityChart = new Chart(ctx, {
        type: 'pie',
        data: { labels: Object.keys(counts), datasets: [{ data: Object.values(counts), backgroundColor: ['#dc3545','#ffc107','#28a745','#6c757d'], borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
}

function renderManagerChart(data) {
    const ctx = document.getElementById('managerChart'); if (!ctx) return;
    const counts = {};
    data.forEach(p => { if (p.manager) counts[p.manager] = (counts[p.manager] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,10);
    if (managerChart) managerChart.destroy();
    managerChart = new Chart(ctx, {
        type: 'bar',
        data: { labels: sorted.map(x => x[0]), datasets: [{ label: 'Projects', data: sorted.map(x => x[1]), backgroundColor: 'rgba(118,75,162,0.8)', borderColor: 'rgba(118,75,162,1)', borderWidth: 1 }] },
        options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', scales: { x: { beginAtZero: true } } }
    });
}

function countBy(arr, fn) {
    const out = {}; arr.forEach(x => { const k = fn(x) || 'Unknown'; out[k] = (out[k] || 0) + 1; }); return out;
}

function setText(id, v) { const el = document.getElementById(id); if (el) el.textContent = v; }


