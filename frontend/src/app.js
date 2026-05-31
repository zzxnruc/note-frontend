/**
 * app.js — NoteApp root
 *
 * Initialises in-memory data store and renders the application shell:
 * sidebar navigation + main content area.
 * Handles routing between NotesPage and CategoriesPage.
 */

// ── In-memory data store ──
let categories = [
  { id: 'cat1', name: 'School', color: '#457b9d' },
  { id: 'cat2', name: 'Personal', color: '#2d6a4f' },
  { id: 'cat3', name: 'Work', color: '#e76f51' },
];
let notes = [
  { id: 'note1', title: 'Backend homework', content: 'Prepare schema, DAO and all API endpoints for the Note Management backend.', status: 'active', categoryId: 'cat1', createdAt: '2026-05-20T10:00:00Z' },
  { id: 'note2', title: 'Shopping list', content: 'Milk, bread, eggs, butter, coffee, apples, pasta.', status: 'active', categoryId: 'cat2', createdAt: '2026-05-21T14:30:00Z' },
  { id: 'note3', title: 'Project meeting notes', content: 'Discuss Q3 roadmap, review sprint backlog, assign tasks for next week.', status: 'active', categoryId: 'cat3', createdAt: '2026-05-22T09:00:00Z' },
  { id: 'note4', title: 'Lecture summary', content: 'Cloud architecture — microservices vs monolith.', status: 'archived', categoryId: 'cat1', createdAt: '2026-05-18T16:00:00Z' },
];

let currentCatFilter = null;

// ── App shell ──
function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="app">
      <aside class="sidebar" id="sidebar"></aside>
      <main class="main" id="main-content"></main>
    </div>
  `;
  renderSidebar();
  navigateTo('notes', null);
}

// ── Sidebar ──
function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `
    <div class="logo">📋 NoteApp</div>
    <div class="nav-item active" id="nav-all">
      <span>🗒️</span> All Notes
      <span class="nav-count">${notes.length}</span>
    </div>
    <div class="sidebar-label">Categories</div>
    <div id="sidebar-cats"></div>
    <div style="margin-top:auto;padding-top:16px;border-top:1px solid var(--border)">
      <div class="nav-item" id="nav-cats">
        <span>🏷️</span> Manage Categories
      </div>
    </div>
  `;

  sidebar.querySelector('#nav-all').onclick = () => {
    currentCatFilter = null;
    setActiveNav('nav-all');
    navigateTo('notes', null);
  };
  sidebar.querySelector('#nav-cats').onclick = () => {
    setActiveNav('nav-cats');
    navigateTo('categories', null);
  };

  const catsEl = sidebar.querySelector('#sidebar-cats');
  categories.forEach(cat => {
    const count = notes.filter(n => n.categoryId === cat.id).length;
    const item = document.createElement('div');
    item.className = 'nav-item';
    item.id = 'nav-cat-' + cat.id;
    item.innerHTML = `
      <span class="cat-dot" style="background:${cat.color}"></span>
      ${cat.name}
      <span class="nav-count">${count}</span>
    `;
    item.onclick = () => {
      currentCatFilter = cat.id;
      setActiveNav('nav-cat-' + cat.id);
      navigateTo('notes', cat.id);
    };
    catsEl.appendChild(item);
  });
}

function setActiveNav(id) {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

// ── Router ──
function navigateTo(page, catId) {
  const main = document.getElementById('main-content');
  main.innerHTML = '';

  if (page === 'notes') {
    const notesPage = NotesPage({
      notes, categories,
      filterCatId: catId,
      onNotesChange: (updated) => {
        notes = updated;
        renderSidebar();
        setActiveNav(catId ? 'nav-cat-' + catId : 'nav-all');
      }
    });
    main.appendChild(notesPage);
  }

  if (page === 'categories') {
    const catsPage = CategoriesPage({
      categories, notes,
      onCategoriesChange: (updated) => {
        categories = updated;
        renderSidebar();
        setActiveNav('nav-cats');
      }
    });
    main.appendChild(catsPage);
  }
}

// ── Toast ──
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

// ── Init ──
renderApp();
