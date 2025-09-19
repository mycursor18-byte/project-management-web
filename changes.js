let changesData = [];
let currentEditingId = null;

document.addEventListener('DOMContentLoaded', async () => {
    changesData = await Utils.loadChanges();
    bindChangeUI();
    await syncChangesFromApi();
    renderChangesTable();
});

function bindChangeUI() {
    document.getElementById('addChangeBtn').addEventListener('click', () => openChangeModal());
    document.getElementById('changeForm').addEventListener('submit', handleChangeSubmit);
    document.getElementById('cancelChange').addEventListener('click', closeChangeModal);
    document.querySelector('.close').addEventListener('click', closeChangeModal);
    window.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) closeChangeModal(); });
}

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

function populateChangeForm(c) {
    document.getElementById('changeNumber').value = c.cmNumber || '';
    document.getElementById('changeCompany').value = c.company || '';
    document.getElementById('changeCategory').value = c.category || '';
    document.getElementById('changeProjectName').value = c.projectName || '';
    document.getElementById('changeDescription').value = c.description || '';
    document.getElementById('changeRequestor').value = c.requestor || '';
    document.getElementById('changeRequestDate').value = c.requestDate || '';
    document.getElementById('changeItem').value = c.changeItem || '';
    document.getElementById('changePriority').value = c.priority || '';
    document.getElementById('changeRiskLevel').value = c.riskLevel || '';
    document.getElementById('changeProcessStatus').value = c.processStatus || '';
    document.getElementById('changeImplementationStatus').value = c.implementationStatus || '';
    document.getElementById('changeBeginDate').value = c.beginDate || '';
    document.getElementById('changeEndDate').value = c.endDate || '';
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
    try {
        if (currentEditingId) {
            await fetch(`/api/changes?id=${currentEditingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: currentEditingId, ...formData }) });
        } else {
            await fetch('/api/changes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
        }
        await syncChangesFromApi();
    } catch (_) {
        if (currentEditingId) {
            const idx = changesData.findIndex(c => c.id === currentEditingId);
            if (idx !== -1) changesData[idx] = { ...changesData[idx], ...formData };
        } else {
            changesData.push({ id: Date.now(), ...formData });
        }
        Utils.saveChanges(changesData);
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
        const tr = document.createElement('tr');
        tr.innerHTML = `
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
                    <button class="action-btn btn-warning" data-action="edit" data-id="${change.id}"><i class="fas fa-edit"></i></button>
                    <button class="action-btn btn-danger" data-action="del" data-id="${change.id}"><i class="fas fa-trash"></i></button>
                </div>
            </td>`;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(b => b.addEventListener('click', () => editChange(+b.dataset.id)));
    tbody.querySelectorAll('button[data-action="del"]').forEach(b => b.addEventListener('click', () => deleteChange(+b.dataset.id)));
}

function editChange(id) {
    const c = changesData.find(x => x.id === id);
    if (c) openChangeModal(c);
}

function deleteChange(id) {
    if (!confirm('Delete this change request?')) return;
    try {
        await fetch(`/api/changes?id=${id}`, { method: 'DELETE' });
        await syncChangesFromApi();
    } catch (_) {
        changesData = changesData.filter(x => x.id !== id);
        Utils.saveChanges(changesData);
    }
    renderChangesTable();
}

async function syncChangesFromApi() {
    try {
        const res = await fetch('/api/changes');
        if (res.ok) changesData = await res.json();
    } catch (_) { /* ignore */ }
}


