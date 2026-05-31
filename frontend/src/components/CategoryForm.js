/**
 * CategoryForm component
 *
 * Modal form for creating and editing categories.
 * Renders name input and color picker.
 *
 * Props:
 *   category - category object to edit, or null for new category
 *   onSave   - function(categoryData) called on form submit
 *   onClose  - function() called when modal is closed
 */
const CATEGORY_COLORS = ['#2d6a4f','#e76f51','#457b9d','#e9c46a','#9b5de5','#f4a261','#06d6a0','#ef233c'];

function CategoryForm({ category, onSave, onClose }) {
  const isEdit = !!category;
  let selectedColor = isEdit ? category.color : CATEGORY_COLORS[0];

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.onclick = (e) => { if (e.target === overlay) onClose(); };

  function renderSwatches() {
    overlay.querySelector('#cf-colors').innerHTML = CATEGORY_COLORS.map(c => `
      <div class="color-swatch ${c === selectedColor ? 'selected' : ''}"
        style="background:${c}" data-color="${c}"></div>
    `).join('');
    overlay.querySelectorAll('.color-swatch').forEach(s => {
      s.onclick = () => { selectedColor = s.dataset.color; renderSwatches(); };
    });
  }

  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-title">${isEdit ? 'Edit Category' : 'New Category'}</div>
      <div class="form-group">
        <label>Name *</label>
        <input id="cf-name" type="text" placeholder="Category name..." value="${isEdit ? category.name : ''}" />
      </div>
      <div class="form-group">
        <label>Color</label>
        <div class="color-row" id="cf-colors"></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" id="cf-cancel">Cancel</button>
        <button class="btn btn-primary" id="cf-save">Save Category</button>
      </div>
    </div>
  `;

  renderSwatches();
  overlay.querySelector('#cf-cancel').onclick = onClose;
  overlay.querySelector('#cf-save').onclick = () => {
    const name = overlay.querySelector('#cf-name').value.trim();
    if (!name) { showToast('Please enter a category name'); return; }
    onSave({ name, color: selectedColor });
  };

  return overlay;
}
