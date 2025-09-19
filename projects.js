let projectsData = [];
let currentEditingId = null;

document.addEventListener('DOMContentLoaded', async () => {
    projectsData = await Utils.loadProjects();
    bindProjectUI();
    await syncFromApi();
    renderProjectsTable();
});

function bindProjectUI() {
    document.getElementById('addProjectBtn').addEventListener('click', () => openProjectModal());
    document.getElementById('projectForm').addEventListener('submit', handleProjectSubmit);
    document.getElementById('cancelProject').addEventListener('click', closeProjectModal);
    document.querySelector('.close').addEventListener('click', closeProjectModal);
    window.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) closeProjectModal(); });
}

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

function populateProjectForm(p) {
    document.getElementById('projectSrNo').value = p.srNo || '';
    document.getElementById('projectLoadType').value = p.loadType || '';
    document.getElementById('projectCountry').value = p.country || '';
    document.getElementById('projectName').value = p.projectName || '';
    document.getElementById('projectPriority').value = p.priority || '';
    document.getElementById('projectApp').value = p.app || '';
    document.getElementById('projectDashboard').value = p.dashboard || '';
    document.getElementById('projectStatus').value = p.status || '';
    document.getElementById('projectDate').value = p.date || '';
    document.getElementById('projectStartDate').value = p.startDate || '';
    document.getElementById('projectEndDate').value = p.endDate || '';
    document.getElementById('projectManager').value = p.manager || '';
    document.getElementById('projectRemark').value = p.remark || '';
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
    try {
        if (currentEditingId) {
            await fetch(`/api/projects?id=${currentEditingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: currentEditingId, ...formData }) });
        } else {
            await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
        }
        await syncFromApi();
    } catch (_) {
        if (currentEditingId) {
            const idx = projectsData.findIndex(p => p.id === currentEditingId);
            if (idx !== -1) projectsData[idx] = { ...projectsData[idx], ...formData };
        } else {
            projectsData.push({ id: Date.now(), ...formData });
        }
        Utils.saveProjects(projectsData);
    }
    closeProjectModal();
    renderProjectsTable();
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
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${project.srNo || ''}</td>
            <td>${project.loadType || ''}</td>
            <td>${project.country || ''}</td>
            <td>${project.projectName || ''}</td>
            <td><span class="status-badge priority-${(project.priority || 'normal').toLowerCase()}">${project.priority || 'Not Set'}</span></td>
            <td>${project.app || ''}</td>
            <td>${project.dashboard || ''}</td>
            <td><span class="status-badge status-${(project.status || '').toLowerCase()}">${project.status || ''}</span></td>
            <td>${project.date || ''}</td>
            <td>${project.startDate || ''}</td>
            <td>${project.endDate || ''}</td>
            <td>${project.manager || ''}</td>
            <td>${project.remark || ''}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn btn-warning" data-action="edit" data-id="${project.id}"><i class="fas fa-edit"></i></button>
                    <button class="action-btn btn-danger" data-action="del" data-id="${project.id}"><i class="fas fa-trash"></i></button>
                </div>
            </td>`;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(b => b.addEventListener('click', () => editProject(+b.dataset.id)));
    tbody.querySelectorAll('button[data-action="del"]').forEach(b => b.addEventListener('click', () => deleteProject(+b.dataset.id)));
}

async function syncFromApi() {
    try {
        const res = await fetch('/api/projects');
        if (res.ok) {
            projectsData = await res.json();
        }
    } catch (_) { /* ignore, stay local */ }
}

function editProject(id) {
    const p = projectsData.find(x => x.id === id);
    if (p) openProjectModal(p);
}

function deleteProject(id) {
    if (!confirm('Delete this project?')) return;
    try {
        await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
        await syncFromApi();
    } catch (_) {
        projectsData = projectsData.filter(x => x.id !== id);
        Utils.saveProjects(projectsData);
    }
    renderProjectsTable();
}


