/**
 * CategoryBadge component
 *
 * Renders a small colored dot with the category name.
 * Used inside NoteCard and note detail view.
 *
 * Props:
 *   category - category object { id, name, color }
 */
function CategoryBadge({ category }) {
  const el = document.createElement('span');
  el.className = 'note-cat-label';
  el.innerHTML = `
    <span class="cat-dot" style="background:${category ? category.color : '#ccc'}"></span>
    ${category ? category.name : 'Unknown'}
  `;
  return el;
}
