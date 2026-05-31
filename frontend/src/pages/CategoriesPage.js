/**
 * CategoriesPage
 *
 * Displays a grid of category cards.
 * Allows creating, editing and deleting categories.
 * Cannot delete a category that contains notes.
 *
 * Props:
 *   categories         - array of category objects
 *   notes              - array of note objects (used for count and delete guard)
 *   onCategoriesChange - function(updatedCategories) called when categories change
 */
function CategoriesPage({ categories, notes, onCategoriesChange }) {
  const el = document.createElement('div');

  function render() {
    el.innerHTML = `
      <div class="topbar">
        <div class="page-title">Categories</div>
        <button class="btn btn-primary" id="cp-new">+ New Category</button>
      </div>
      <div class="cat-grid" id="cp-grid"></div>
    `;

    el.querySelector('#cp-new').onclick = () => openCatForm(null);

    const grid = el.querySelector('#cp-grid');
    if (!categories.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🏷️</div><h3>No categories yet</h3><p>Create a category to organise your notes.</p></div>`;
      return;
    }

    categories.forEach(cat => {
      const count = notes.filter(n => n.categoryId === cat.id).length;
      const card = document.createElement('div');
      card.className = 'cat-card';
      card.innerHTML = `
        <div class="cat-card-top">
          <div class="cat-color-box" style="background:${cat.color}33">
            <span style="display:flex;align-items:center;justify-content:center;height:100%;font-size:18px">🏷️</span>
          </div>
          <div>
            <div class="cat-card-name">${cat.name}</div>
            <div class="cat-card-count">${count} note${count !== 1 ? 's' : ''}</div>
          </div>
          <span class="cat-dot" style="background:${cat.color};margin-left:auto"></span>
        </div>
        <div class="cat-card-actions">
          <button class="btn btn-ghost btn-sm">Edit</button>
          <button class="btn btn-danger btn-sm">Delete</button>
        </div>
      `;
      card.querySelectorAll('.btn')[0].onclick = () => openCatForm(cat);
      card.querySelectorAll('.btn')[1].onclick = () => deleteCategory(cat.id);
      grid.appendChild(card);
    });
  }

  function openCatForm(cat) {
    const form = CategoryForm({
      category: cat,
      onSave: (data) => {
        if (cat) {
          Object.assign(cat, data);
        } else {
          categories.push({ id: 'cat' + Date.now(), ...data });
        }
        document.body.removeChild(form);
        onCategoriesChange(categories);
        render();
        showToast(cat ? 'Category updated' : 'Category created');
      },
      onClose: () => document.body.removeChild(form)
    });
    document.body.appendChild(form);
  }

  function deleteCategory(id) {
    const hasNotes = notes.some(n => n.categoryId === id);
    if (hasNotes) { showToast('Cannot delete — category has notes'); return; }
    if (!confirm('Delete this category?')) return;
    const idx = categories.findIndex(c => c.id === id);
    if (idx !== -1) categories.splice(idx, 1);
    onCategoriesChange(categories);
    render();
    showToast('Category deleted');
  }

  render();
  return el;
}
