/* ═══════════════════════════════════════════
   app.js  —  Association Manager
═══════════════════════════════════════════ */

/* ══════════════════════════════
   BRAND DROPDOWN
══════════════════════════════ */
/* NEW — Add New Association trigger */
function addNewAssociation() {
  const dropdown = document.getElementById('brandDropdown');
  const trigger  = document.getElementById('brandTrigger');
  const overlay  = document.getElementById('dropdownOverlay');

  if (!dropdown.classList.contains('open')) {
    dropdown.classList.add('open');
    trigger.classList.add('open');
    overlay.classList.add('show');

    setTimeout(() => {
      const input = document.getElementById('bdSearch');
      if (input) input.focus();
    }, 50);
  } else {
    closeBrandDropdown();
  }
}

function toggleBrandDropdown(e) {
  e.stopPropagation();
  const trigger  = document.getElementById('brandTrigger');
  const dropdown = document.getElementById('brandDropdown');
  const overlay  = document.getElementById('dropdownOverlay');

  const isOpen = dropdown.classList.contains('open');

  if (isOpen) {
    closeBrandDropdown();
  } else {
    dropdown.classList.add('open');
    trigger.classList.add('open');
    overlay.classList.add('show');
    // Focus search input
    setTimeout(() => {
      const input = document.getElementById('bdSearch');
      if (input) input.focus();
    }, 50);
  }
}

function closeBrandDropdown() {
  document.getElementById('brandDropdown').classList.remove('open');
  document.getElementById('brandTrigger').classList.remove('open');
  document.getElementById('dropdownOverlay').classList.remove('show');
  // Clear search
  const bdSearch = document.getElementById('bdSearch');
  if (bdSearch) { bdSearch.value = ''; filterBrandDropdown(''); }
}

function selectBrand(itemEl, name) {
  // Update selected state
  document.querySelectorAll('.bd-item').forEach(i => i.classList.remove('selected'));
  itemEl.classList.add('selected');

  // Update navbar brand name
  document.getElementById('brandName').textContent = name;

  // Close dropdown
  closeBrandDropdown();

  // Toast
  showToast('Switched to ' + name);
}

function filterBrandDropdown(query) {
  const q = query.toLowerCase().trim();
  document.querySelectorAll('.bd-item').forEach(item => {
    const name = item.querySelector('.bd-name').textContent.toLowerCase();
    item.style.display = (!q || name.includes(q)) ? '' : 'none';
  });
}

/* ══════════════════════════════
   TREE VIEW — L1 toggle
══════════════════════════════ */
function toggleNode(rowEl) {
  const node     = rowEl.closest('.tree-node');
  const children = node.querySelector(':scope > .tree-children');
  if (!children) return;

  if (node.classList.contains('open')) {
    node.classList.remove('open');
    children.classList.add('collapsed');
  } else {
    node.classList.add('open');
    children.classList.remove('collapsed');
  }
}

/* ══════════════════════════════
   TREE VIEW — L2 toggle (grandchildren)
══════════════════════════════ */
function toggleChildNode(rowEl) {
  const grandchildren = rowEl.nextElementSibling;
  if (!grandchildren || !grandchildren.classList.contains('tree-grandchildren')) return;

  if (rowEl.classList.contains('open')) {
    rowEl.classList.remove('open');
    grandchildren.classList.add('collapsed');
  } else {
    rowEl.classList.add('open');
    grandchildren.classList.remove('collapsed');
  }
}

/* ══════════════════════════════
   TREE VIEW — select node
══════════════════════════════ */
function selectNode(rowEl) {
  document.querySelectorAll('.tree-row.selectable').forEach(r => r.classList.remove('active'));
  rowEl.classList.add('active');

  // Update dot colors
  document.querySelectorAll('.tree-row.selectable .leaf-icon circle').forEach(c => {
    c.setAttribute('fill', '#9ca3af');
  });
  rowEl.querySelectorAll('.leaf-icon circle').forEach(c => {
    c.setAttribute('fill', '#2563eb');
  });
}

/* ══════════════════════════════
   SIDEBAR SEARCH
══════════════════════════════ */
function filterSidebar(query) {
  const q = query.toLowerCase().trim();
  document.querySelectorAll('.tree-node').forEach(node => {
    if (!q) { node.style.display = ''; return; }
    const allText = node.innerText.toLowerCase();
    node.style.display = allText.includes(q) ? '' : 'none';
  });
}

/* ══════════════════════════════
   ACTION TOOLBAR
══════════════════════════════ */

// ABN badge toggle
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.abn-badge').forEach(function (badge) {
    badge.addEventListener('click', function () {
      badge.classList.toggle('active');
    });
  });
});

// Change View
function handleChangeView() {
  showToast('View changed');
}

// Reset All — resets all switches to OFF, clears form inputs
function handleResetAll() {
  if (!confirm('Reset all settings to default?')) return;

  // Reset all switches to OFF
  document.querySelectorAll('.switch input[type="checkbox"]').forEach(function (cb) {
    cb.checked = false;
  });

  // Clear form inputs (except error ones, keep placeholder styling)
  document.querySelectorAll('.fi').forEach(function (input) {
    input.value = '';
  });
  document.querySelectorAll('.phone-fi').forEach(function (input) {
    input.value = '';
  });

  // Reset logo box
  const logoBox = document.getElementById('logoBox');
  if (logoBox) {
    logoBox.innerHTML = `
      <input type="file" id="logoFile" accept="image/*" onchange="previewLogo(event)">
      <span class="logo-plus">+</span>
      <span class="logo-lbl">Your Logo</span>
    `;
    logoBox.onclick = function () { document.getElementById('logoFile').click(); };
  }

  showToast('All settings reset');
}

// Undo
var undoStack = [];
function handleUndo() {
  if (undoStack.length === 0) {
    showToast('Nothing to undo');
    return;
  }
  var last = undoStack.pop();
  if (last && last.type === 'switch') {
    last.el.checked = last.prev;
  }
  showToast('Undone');
}

// Redo
function handleRedo() {
  showToast('Nothing to redo');
}

// Save Changes
function handleSave() {
  var btn = document.getElementById('saveBtn');
  btn.classList.add('saved');
  btn.textContent = '✓ Saved!';
  showToast('Changes saved successfully');

  setTimeout(function () {
    btn.classList.remove('saved');
    btn.innerHTML = `Save Changes
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
        <polyline points="17 21 17 13 7 13 7 21"/>
        <polyline points="7 3 7 8 15 8"/>
      </svg>`;
  }, 2000);
}

/* ══════════════════════════════
   LOGO PREVIEW
══════════════════════════════ */
function previewLogo(event) {
  var file = event.target.files[0];
  if (!file) return;

  var box = document.getElementById('logoBox');
  var reader = new FileReader();

  reader.onload = function (e) {
    box.innerHTML = `
      <img src="${e.target.result}" alt="Logo"
           style="max-width:76px;max-height:76px;border-radius:5px;object-fit:contain;">
      <input type="file" id="logoFile" accept="image/*" onchange="previewLogo(event)">
    `;
    box.onclick = function () { document.getElementById('logoFile').click(); };
  };
  reader.readAsDataURL(file);
}

/* ══════════════════════════════
   TOAST
══════════════════════════════ */
var toastTimer = null;
function showToast(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2200);
}

/* ══════════════════════════════
   NAV TAB SWITCHING
══════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.navbar-links a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.navbar-links a').forEach(function (l) { l.classList.remove('active'); });
      link.classList.add('active');
    });
  });

  // Init tree: open nodes show children, closed hide
  document.querySelectorAll('.tree-node.open').forEach(function (node) {
    var children = node.querySelector(':scope > .tree-children');
    if (children) children.classList.remove('collapsed');
  });
  document.querySelectorAll('.tree-node:not(.open)').forEach(function (node) {
    var children = node.querySelector(':scope > .tree-children');
    if (children) children.classList.add('collapsed');
  });
});