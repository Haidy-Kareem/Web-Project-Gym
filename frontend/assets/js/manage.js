// manage.js - owner: Member 6 (the Manage page).
// GET all into the table, add with POST, edit with PUT, delete with DELETE, one toast per outcome.
// All requests go through api.js (getJSON, postJSON, putJSON, delJSON). Errors arrive as { message, status, field }.
(function () {
  const byId = (id) => document.getElementById(id);

  // ---- Hooks (ids in manage.html) ----
  const tbody = byId('classes-tbody');
  const tableWrap = byId('table-wrap');
  const emptyState = byId('empty-state');
  const statusLine = byId('table-status');
  const form = byId('class-form');
  const panel = byId('class-panel');
  const backdrop = byId('panel-backdrop');
  const panelTitle = byId('panel-title');
  const formError = byId('form-error');
  const submitBtn = byId('form-submit');
  const deleteDialog = byId('delete-dialog');
  const deleteName = byId('delete-name');
  const deleteConfirm = byId('delete-confirm');
  const toastArea = byId('toast-area');

  let classes = [];        // last list from the server
  let deletingId = null;   // class waiting for the confirm dialog
  let saving = false;      // true while POST or PUT is in flight
  let lastFocus = null;    // element to focus again when the panel closes

  // ---- Small helpers ----
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // The API stores paths like /assets/img/...; the pages sit in frontend/, so drop the leading slash.
  function imageUrl(path) {
    const p = String(path ?? '').trim();
    if (!p) return 'assets/img/classes/class-placeholder.webp';
    if (/^(https?:)?\/\//i.test(p) || p.startsWith('data:')) return p;
    return p.replace(/^\/+/, '');
  }

  function toast(message, type) {
    const el = document.createElement('div');
    el.className = 'toast toast--' + (type === 'error' ? 'error' : 'success');
    el.textContent = message;
    toastArea.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }

  function showStatus(message, isError) {
    statusLine.textContent = message;
    statusLine.classList.toggle('manage__status--error', Boolean(isError));
    statusLine.hidden = false;
  }

  function hideStatus() {
    statusLine.hidden = true;
    statusLine.textContent = '';
  }

  // ---- Table ----
  function renderRows() {
    tbody.innerHTML = ''; // also removes the static sample rows
    if (classes.length === 0) {
      tableWrap.hidden = true;
      emptyState.hidden = false;
      return;
    }
    tableWrap.hidden = false;
    emptyState.hidden = true;

    tbody.innerHTML = classes.map((c) => `
      <tr data-id="${escapeHTML(c._id)}">
        <td><img class="table__thumb" src="${escapeHTML(imageUrl(c.image))}" alt="" width="64" height="48" loading="lazy"></td>
        <td>${escapeHTML(c.name)}</td>
        <td><span class="tag tag--muted">${escapeHTML(c.category)}</span></td>
        <td>${escapeHTML(c.coach)}</td>
        <td>${escapeHTML(c.day)}</td>
        <td>${escapeHTML(c.startTime)}</td>
        <td>${escapeHTML(c.price)} EGP</td>
        <td>
          <div class="table__actions">
            <button type="button" class="btn btn--ghost" data-action="edit" aria-label="Edit ${escapeHTML(c.name)}">Edit</button>
            <button type="button" class="btn btn--danger" data-action="delete" aria-label="Delete ${escapeHTML(c.name)}">Delete</button>
          </div>
        </td>
      </tr>`).join('');
  }

  // GET /api/classes
  async function loadClasses() {
    showStatus('Loading classes...');
    try {
      classes = await getJSON('/classes');
      hideStatus();
      renderRows();
    } catch (err) {
      tbody.innerHTML = '';
      tableWrap.hidden = true;
      emptyState.hidden = true;
      showStatus(err.message || 'Something went wrong.', true);
    }
  }

  // ---- Friendly validation messages ----
  // The server sends Mongoose texts such as "Path `name` is required." Turn them into plain sentences.
  const LABELS = {
    name: 'Class name', category: 'Category', level: 'Level', coach: 'Coach', day: 'Day',
    startTime: 'Start time', durationMinutes: 'Duration', capacity: 'Capacity', price: 'Price',
    room: 'Room', description: 'Description', image: 'Image path',
  };

  function friendlyMessage(err) {
    const msg = String(err.message || '');
    const field = err.field || (msg.match(/path[ "`]+(\w+)/i) || [])[1];
    const label = LABELS[field] || 'This field';
    let m;
    if (/is required/i.test(msg)) return label + ' is required';
    if ((m = msg.match(/shorter than the minimum allowed length \((\d+)\)/i))) return label + ' must be at least ' + m[1] + ' characters';
    if ((m = msg.match(/longer than the maximum allowed length \((\d+)\)/i))) return label + ' must be at most ' + m[1] + ' characters';
    if ((m = msg.match(/less than minimum allowed value \((\d+)\)/i))) return label + ' must be at least ' + m[1];
    if ((m = msg.match(/more than maximum allowed value \((\d+)\)/i))) return label + ' must be at most ' + m[1];
    if (/not a valid enum value/i.test(msg)) return 'Choose a valid ' + label.toLowerCase();
    if (/must be HH:MM/i.test(msg)) return 'Start time must be 24 hour, like 07:00';
    if (/cast to number failed/i.test(msg)) return label + ' must be a number';
    return msg; // already a readable sentence (for example the duplicate name message)
  }

  // ---- Form errors ----
  function clearErrors() {
    formError.hidden = true;
    formError.textContent = '';
    form.querySelectorAll('[data-error-for]').forEach((slot) => {
      slot.hidden = true;
      slot.textContent = '';
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  }

  // Put the server message next to its field; anything else goes in the form-level slot.
  function showFieldError(err) {
    const slot = err.field ? form.querySelector('[data-error-for="' + err.field + '"]') : null;
    const control = err.field ? form.elements[err.field] : null;
    if (slot && control) {
      slot.textContent = friendlyMessage(err);
      slot.hidden = false;
      control.setAttribute('aria-invalid', 'true');
      control.setAttribute('aria-describedby', slot.id);
      control.focus();
    } else {
      formError.textContent = friendlyMessage(err) || 'Something went wrong.';
      formError.hidden = false;
    }
  }

  // ---- Side panel (shared by Add and Edit) ----
  function fillForm(c) {
    Array.from(form.elements).forEach((el) => {
      if (!el.name) return;
      if (el.type === 'checkbox') {
        el.checked = c ? c[el.name] !== false : true;
      } else {
        el.value = c && c[el.name] !== undefined && c[el.name] !== null ? c[el.name] : '';
      }
    });
  }

  function openPanel(mode, c) {
    lastFocus = document.activeElement;
    clearErrors();
    fillForm(c || null);
    form.dataset.mode = mode;
    if (mode === 'edit') form.dataset.id = c._id; else delete form.dataset.id;
    panelTitle.textContent = mode === 'edit' ? 'Edit class' : 'Add class';
    submitBtn.textContent = mode === 'edit' ? 'Save changes' : 'Save class';

    backdrop.hidden = false;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('panel-open');
    byId('f-name').focus();
  }

  function closePanel() {
    if (saving) return; // do not close in the middle of a save
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    document.body.classList.remove('panel-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Read the form into the object the API expects (numbers as numbers, empty number = null so the server says "required").
  function readForm() {
    const data = {};
    Array.from(form.elements).forEach((el) => {
      if (!el.name) return;
      if (el.type === 'checkbox') data[el.name] = el.checked;
      else if (el.type === 'number') data[el.name] = el.value === '' ? null : Number(el.value);
      else data[el.name] = el.value.trim();
    });
    if (!data.image) delete data.image; // empty: the model uses its default photo (or keeps the old one on edit)
    return data;
  }

  // POST /api/classes or PUT /api/classes/:id
  async function saveClass(event) {
    event.preventDefault();
    if (saving) return; // second click while the first request is running
    saving = true;
    submitBtn.disabled = true;
    clearErrors();

    const editing = form.dataset.mode === 'edit';
    const body = readForm();
    try {
      if (editing) await putJSON('/classes/' + form.dataset.id, body);
      else await postJSON('/classes', body);
      saving = false;
      closePanel();
      toast(editing ? 'Class updated successfully.' : 'Class added successfully.', 'success');
      await loadClasses();
    } catch (err) {
      showFieldError(err);
      if (!err.field) toast('Something went wrong.', 'error');
    } finally {
      saving = false;
      submitBtn.disabled = false;
    }
  }

  // ---- Delete ----
  function askDelete(id) {
    const c = classes.find((item) => item._id === id);
    if (!c) return;
    deletingId = id;
    deleteName.textContent = c.name;
    deleteDialog.showModal();
  }

  // DELETE /api/classes/:id
  async function confirmDelete() {
    if (!deletingId || deleteConfirm.disabled) return;
    deleteConfirm.disabled = true;
    try {
      await delJSON('/classes/' + deletingId);
      deleteDialog.close();
      toast('Class deleted successfully.', 'success');
      await loadClasses();
    } catch (err) {
      deleteDialog.close();
      toast(err.status === 404 ? 'That class no longer exists.' : 'Something went wrong.', 'error');
      await loadClasses();
    } finally {
      deleteConfirm.disabled = false;
      deletingId = null;
    }
  }

  // ---- Events ----
  byId('add-class-btn').addEventListener('click', () => openPanel('add'));
  byId('empty-add-btn').addEventListener('click', () => openPanel('add'));
  byId('panel-close').addEventListener('click', closePanel);
  byId('panel-cancel').addEventListener('click', closePanel);
  backdrop.addEventListener('click', closePanel);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open') && !deleteDialog.open) closePanel();
  });
  form.addEventListener('submit', saveClass);

  // One listener on the table body for every Edit and Delete button.
  tbody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.closest('tr').dataset.id;
    if (btn.dataset.action === 'edit') {
      const c = classes.find((item) => item._id === id);
      if (c) openPanel('edit', c);
    } else if (btn.dataset.action === 'delete') {
      askDelete(id);
    }
  });

  byId('delete-cancel').addEventListener('click', () => { deletingId = null; deleteDialog.close(); });
  deleteConfirm.addEventListener('click', confirmDelete);

  loadClasses();
})();
