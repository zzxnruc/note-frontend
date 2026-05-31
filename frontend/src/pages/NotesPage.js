/**
 * NotesPage
 *
 * Displays a grid of notes with filter bar (status chips + search).
 * Allows creating, editing, deleting and viewing note detail.
 *
 * Props:
 *   notes       - array of note objects
 *   categories  - array of category objects
 *   filterCatId - categoryId to pre-filter, or null for all
 *   onNotesChange - function(updatedNotes) called when notes array changes
 */
function NotesPage({ notes, categories, filterCatId, onNotesChange }) {
  let statusFilter = 'all';
  let searchQuery = '';
  let activeCatId = filterCatId || null;

  const el = document.createElement('div');

  function getFiltered() {
    return notes.filter(n => {
      if (activeCatId && n.categoryId !== activeCatId) return false;
      if (statusFilter !== 'all' && n.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!n.title.toLowerCase().includes(q) && !n.content.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }

  function render() {
    const filtered = getFiltered();
    const catName = activeCatId ? (categories.find(c => c.id === activeCatId)?.name || 'Notes') : 'All Notes';

    el.innerHTML = `
      <div class="topbar">
        <div class="page-title">${catName}</div>
        <button class="btn btn-primary" id="np-new">+ New Note</button>
      </div>
      <div class="filter-bar">
        <button class="filter-chip ${statusFilter === 'all' ? 'active' : ''}" data-status="all">All</button>
        <button class="filter-chip ${statusFilter === 'active' ? 'active' : ''}" data-status="active">Active</button>
        <button class="filter-chip ${statusFilter === 'archived' ? 'active' : ''}" data-status="archived">Archived</button>
        <input class="search-input" type="text" placeholder="Search notes..." value="${searchQuery}" />
      </div>
      <div class="notes-grid" id="np-grid"></div>
    `;

    el.querySelector('#np-new').onclick = () => openNoteForm(null);
    el.querySelectorAll('.filter-chip').forEach(chip => {
      chip.onclick = () => { statusFilter = chip.dataset.status; render(); };
    });
    el.querySelector('.search-input').oninput = (e) => { searchQuery = e.target.value; render(); };

    const grid = el.querySelector('#np-grid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🗒️</div><h3>No notes found</h3><p>Create a new note or change your filters.</p></div>`;
      return;
    }
    filtered.forEach(note => {
      const cat = categories.find(c => c.id === note.categoryId);
      const card = NoteCard({
        note, category: cat,
        onEdit: (id) => openNoteForm(notes.find(n => n.id === id)),
        onDelete: (id) => deleteNote(id),
        onClick: (id) => openDetail(id)
      });
      grid.appendChild(card);
    });
  }

  function openNoteForm(note) {
    const form = NoteForm({
      note, categories,
      onSave: (data) => {
        if (note) {
          Object.assign(note, data);
        } else {
          notes.unshift({ id: 'note' + Date.now(), ...data, createdAt: new Date().toISOString() });
        }
        document.body.removeChild(form);
        onNotesChange(notes);
        render();
        showToast(note ? 'Note updated' : 'Note created');
      },
      onClose: () => document.body.removeChild(form)
    });
    document.body.appendChild(form);
  }

  function deleteNote(id) {
    if (!confirm('Delete this note?')) return;
    const idx = notes.findIndex(n => n.id === id);
    if (idx !== -1) notes.splice(idx, 1);
    onNotesChange(notes);
    render();
    showToast('Note deleted');
  }

  function openDetail(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    const cat = categories.find(c => c.id === note.categoryId);
    const date = new Date(note.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    el.innerHTML = `
      <div style="margin-bottom:18px">
        <button class="btn btn-ghost btn-sm" id="back-btn">← Back</button>
      </div>
      <div class="note-detail">
        <div class="detail-title">${note.title}</div>
        <div class="detail-meta">
          <span class="status-badge status-${note.status}">${note.status}</span>
          <span class="note-cat-label">
            <span class="cat-dot" style="background:${cat ? cat.color : '#ccc'}"></span>
            ${cat ? cat.name : 'Unknown'}
          </span>
          <span class="note-date">${date}</span>
        </div>
        <div class="detail-content">${note.content}</div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-sm" id="d-edit">Edit</button>
          <button class="btn btn-ghost btn-sm" id="d-toggle">${note.status === 'active' ? 'Archive' : 'Restore'}</button>
          <button class="btn btn-danger btn-sm" id="d-delete">Delete</button>
        </div>
      </div>
    `;

    el.querySelector('#back-btn').onclick = render;
    el.querySelector('#d-edit').onclick = () => openNoteForm(note);
    el.querySelector('#d-toggle').onclick = () => {
      note.status = note.status === 'active' ? 'archived' : 'active';
      onNotesChange(notes);
      openDetail(id);
      showToast('Status updated');
    };
    el.querySelector('#d-delete').onclick = () => { deleteNote(id); };
  }

  render();
  return el;
}
