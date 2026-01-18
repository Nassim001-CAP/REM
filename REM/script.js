// Données des compétences depuis l'Excel
const competencesExcel = [
    { name: "Notions générales de la logistique", level: 1 },
    { name: "Gestion de la demande", level: 1 },
    { name: "Logistique Amont", level: 1 },
    { name: "Logistique Interne", level: 1 },
    { name: "Commerce international", level: 1 },
    { name: "E- Sourcing/achats", level: 1 },
    { name: "SI- Planification", level: 1 },
    { name: "SI- Entreposage", level: 1 },
    { name: "SI- Transport", level: 1 },
    { name: "Distribution", level: 1 },
    { name: "Introduction to Supply Chain Management", level: 1 },
    { name: "Supply Chain : Strategical and Financial issues", level: 1 },
    { name: "KPI et BUSINESS INTELLIGENCE", level: 1 },
    { name: "Projets logistiques", level: 1 },
    { name: "Algorithmique et Programmation Python", level: 2 },
    { name: "Développement d'application de bases de données", level: 2 },
    { name: "Systèmes réseaux", level: 2 },
    { name: "Concepts liés aux systèmes d'information", level: 2 },
    { name: "Cahier des charges", level: 2 },
    { name: "Design thinking et UX UI", level: 2 },
    { name: "Programmation II, Django", level: 2 },
    { name: "Programmation web CMS", level: 2 },
    { name: "BD ORACLE", level: 2 },
    { name: "TMS ODOO", level: 2 },
    { name: "ERP SAP", level: 2 },
    { name: "SAP WM / EWM", level: 2 },
    { name: "Paramétrage SPRO", level: 1 },
    { name: "SAP SD", level: 2 },
    { name: "SAP MM", level: 2 },
    { name: "WMS INFOLOG", level: 2 },
    { name: "MACHINE LEARNING", level: 2 },
    { name: "Processus Procure-to-Pay (P2P)", level: 2 },
    { name: "BLOCK CHAIN", level: 2 },
    { name: "Outils spécifiques à la logistique", level: 3 },
    { name: "Recherche opérationnelle", level: 3 },
    { name: "Aide multicritère à la décision et prévisions", level: 3 },
    { name: "Statistiques", level: 3 },
    { name: "E-Commerce et Web marchand", level: 3 },
    { name: "Compatibilité générale et analytique", level: 3 },
    { name: "Finance", level: 3 },
    { name: "Business Process Modeling", level: 3 },
    { name: "Entrepreneuriat et leadership", level: 3 },
    { name: "Méthodologie de recherche scientifique", level: 3 },
    { name: "Gestion de projet", level: 3 },
    { name: "Gestion de projets agiles (SCRUM)", level: 3 },
    { name: "Lean six sigma", level: 3 },
    { name: "Gestion des ressources humaines", level: 3 },
    { name: "E- Douane", level: 3 },
    { name: "Droit appliqué à la logistique", level: 3 },
    { name: "Soft skills", level: 4 },
    { name: "Anglais", level: 4 },
    { name: "Espagnol", level: 4 },
    { name: "Techniques de communication", level: 4 },
    { name: "Recherche d'emploi", level: 4 },
    { name: "Travail en équipe", level: 4 }
];

let competences = [];
let currentFilter = 'all';

// DOM Elements
const form = document.getElementById('competenceForm');
const competenceNameInput = document.getElementById('competenceName');
const competenceLevelSelect = document.getElementById('competenceLevel');
const tableBody = document.getElementById('tableBody');
const emptyMessage = document.getElementById('emptyMessage');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('editModal');
const closeBtn = document.querySelector('.close');
const editForm = document.getElementById('editForm');
const editIdInput = document.getElementById('editId');
const editNameInput = document.getElementById('editName');
const editLevelSelect = document.getElementById('editLevel');
const cancelBtn = document.querySelector('.btn-cancel');
const resetBtn = document.getElementById('resetBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCompetences();
    renderTable();
    updateStats();
    setupEventListeners();
});

function setupEventListeners() {
    // Form submission
    form.addEventListener('submit', addCompetence);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => filterCompetences(btn.dataset.level));
    });
    
    // Modal
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    editForm.addEventListener('submit', updateCompetence);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Reset
    resetBtn.addEventListener('click', resetToExcel);
}

function loadCompetences() {
    const saved = localStorage.getItem('competences');
    if (saved) {
        const parsed = JSON.parse(saved);
        // Vérifier si les données sauvegardées sont incomplètes
        if (parsed.length < competencesExcel.length) {
            // Recharger depuis Excel
            competences = competencesExcel.map((c, i) => ({
                id: i + 1,
                ...c
            }));
            saveCompetences();
        } else {
            competences = parsed;
        }
    } else {
        competences = competencesExcel.map((c, i) => ({
            id: i + 1,
            ...c
        }));
        saveCompetences();
    }
}

function saveCompetences() {
    localStorage.setItem('competences', JSON.stringify(competences));
}

function addCompetence(e) {
    e.preventDefault();
    
    const name = competenceNameInput.value.trim();
    const level = parseInt(competenceLevelSelect.value);
    
    if (!name || !level) return;
    
    const newCompetence = {
        id: competences.length > 0 ? Math.max(...competences.map(c => c.id)) + 1 : 1,
        name: name,
        level: level
    };
    
    competences.push(newCompetence);
    saveCompetences();
    renderTable();
    updateStats();
    
    // Reset form
    form.reset();
    competenceNameInput.focus();
}

function deleteCompetence(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette compétence ?')) {
        competences = competences.filter(c => c.id !== id);
        saveCompetences();
        renderTable();
        updateStats();
    }
}

function openEditModal(id) {
    const competence = competences.find(c => c.id === id);
    if (competence) {
        editIdInput.value = id;
        editNameInput.value = competence.name;
        editLevelSelect.value = competence.level;
        modal.classList.add('show');
        editNameInput.focus();
    }
}

function closeModal() {
    modal.classList.remove('show');
}

function updateCompetence(e) {
    e.preventDefault();
    
    const id = parseInt(editIdInput.value);
    const name = editNameInput.value.trim();
    const level = parseInt(editLevelSelect.value);
    
    const competence = competences.find(c => c.id === id);
    if (competence) {
        competence.name = name;
        competence.level = level;
        saveCompetences();
        renderTable();
        updateStats();
        closeModal();
    }
}

function filterCompetences(level) {
    currentFilter = level;
    
    // Update button states
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.level === level) {
            btn.classList.add('active');
        }
    });
    
    renderTable();
}

function getFilteredCompetences() {
    if (currentFilter === 'all') {
        return competences;
    }
    return competences.filter(c => c.level === parseInt(currentFilter));
}

function renderTable() {
    const filtered = getFilteredCompetences();
    tableBody.innerHTML = '';
    
    if (filtered.length === 0) {
        emptyMessage.classList.add('show');
        return;
    }
    
    emptyMessage.classList.remove('show');
    
    filtered.forEach(competence => {
        const row = document.createElement('tr');
        const percentage = (competence.level / 10) * 100;
        
        row.innerHTML = `
            <td class="competence-name">${escapeHtml(competence.name)}</td>
            <td>
                <span class="competence-level level-${competence.level}">
                    Niveau ${competence.level}
                </span>
            </td>
            <td>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${percentage}%">
                        ${percentage.toFixed(0)}%
                    </div>
                </div>
            </td>
            <td class="actions">
                <button class="btn btn-edit" onclick="openEditModal(${competence.id})">✏️ Éditer</button>
                <button class="btn btn-delete" onclick="deleteCompetence(${competence.id})">🗑️ Supprimer</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function updateStats() {
    const total = competences.length;
    const avgLevel = total > 0 ? (competences.reduce((sum, c) => sum + c.level, 0) / total).toFixed(1) : 0;
    const maxLevel = total > 0 ? Math.max(...competences.map(c => c.level)) : '-';
    
    document.getElementById('totalCount').textContent = total;
    document.getElementById('avgLevel').textContent = avgLevel;
    document.getElementById('maxLevel').textContent = maxLevel;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function resetToExcel() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser avec les données de l\'Excel ? Toutes vos modifications seront perdues.')) {
        competences = competencesExcel.map((c, i) => ({
            id: i + 1,
            ...c
        }));
        saveCompetences();
        currentFilter = 'all';
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.level === 'all') btn.classList.add('active');
        });
        renderTable();
        updateStats();
        alert('Données réinitialisées avec succès !');
    }
}
