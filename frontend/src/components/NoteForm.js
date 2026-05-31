/**
 * NoteForm component
 *
 * Modal form for creating and editing notes.
 * Renders title, content, category select and status select.
 *
 * Props:
 *   note        - note object to edit, or null for new note
 *   categories  - array of category objects
 *   onSave      - function(noteData) called on form submit
 *   onClose     - function() called when modal is closed
 */
function NoteForm({ note, categories, onSave, onClose }) {
  const isEdit = !!note;

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.onclick = (e) => { if (e.target === overlay) onClose(); };

  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-title">${isEdit ? 'Edit Note' : 'New Note'}</div>
      <div class="form-group">
        <label>Title *</label>
        <input id="nf-title" type="text" placeholder="Note title..." value="${isEdit ? note.title : ''}" />
      </div>
      <div class="form-group">
        <label>Content *</label>
        <textarea id="nf-content" placeholder="Write your note...">${isEdit ? note.content : ''}</textarea>
      </div>
      <div class="form-group">
        <label>Category *</label>
        <select id="nf-cat">
          ${categories.map(c => `<option value="${c.id}" ${isEdit && note.categoryId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Status</label>
        <select id="nf-status">
          <option value="active" ${!isEdit || note.status === 'active' ? 'selected' : ''}>Active</option>
          <option value="archived" ${isEdit && note.status === 'archived' ? 'selected' : ''}>Archived</option>
        </select>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" id="nf-cancel">Cancel</button>
        <button class="btn btn-primary" id="nf-save">Save Note</button>
      </div>
    </div>
  `;

  overlay.querySelector('#nf-cancel').onclick = onClose;
  overlay.querySelector('#nf-save').onclick = () => {
    const title = overlay.querySelector('#nf-title').value.trim();
    const content = overlay.querySelector('#nf-content').value.trim();
    const categoryId = overlay.querySelector('#nf-cat').value;
    const status = overlay.querySelector('#nf-status').value;
    if (!title || !content || !categoryId) { showToast('Please fill all required fields'); return; }
    onSave({ title, content, categoryId, status });
  };

  return overlay;
}
