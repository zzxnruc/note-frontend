/**
 * NoteCard component
 *
 * Renders a single note card with title, content preview,
 * category badge, status badge, date and action buttons.
 *
 * Props:
 *   note       - note object { id, title, content, status, categoryId, createdAt }
 *   category   - category object { id, name, color }
 *   onEdit     - function(noteId) called when Edit button is clicked
 *   onDelete   - function(noteId) called when Delete button is clicked
 *   onClick    - function(noteId) called when card is clicked (open detail)
 */
function NoteCard({ note, category, onEdit, onDelete, onClick }) {
  const date = new Date(note.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  const el = document.createElement('div');
  el.className = 'note-card';
  el.onclick = () => onClick(note.id);

  el.innerHTML = `
    <div class="note-card-top">
      <div class="note-title">${note.title}</div>
      <div class="card-actions">
        <button class="btn-icon" title="Edit">✏️</button>
        <button class="btn-icon" title="Delete">🗑️</button>
      </div>
    </div>
    <div class="note-content">${note.content}</div>
    <div class="note-footer">
      <div class="note-cat-label">
        <span class="cat-dot" style="background:${category ? category.color : '#ccc'}"></span>
        ${category ? category.name : 'Unknown'}
      </div>
      <span class="status-badge status-${note.status}">${note.status}</span>
    </div>
    <div class="note-date">${date}</div>
  `;

  el.querySelectorAll('.btn-icon')[0].onclick = (e) => { e.stopPropagation(); onEdit(note.id); };
  el.querySelectorAll('.btn-icon')[1].onclick = (e) => { e.stopPropagation(); onDelete(note.id); };

  return el;
}
