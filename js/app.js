/**
 * app.js
 * ------
 * Main application controller.
 * Wires together Repository → Service → View and handles all user events.
 */

// ── Instantiate layers ────────────────────────────────────────────────────────
const repo    = new TodoRepository('mytodos_v1');
const service = new TodoService(repo);
const view    = new TodoView();

// ── App State ─────────────────────────────────────────────────────────────────
let currentFilter = 'all';
let editingId     = null;

// ── Render ────────────────────────────────────────────────────────────────────

/**
 * Re-render the entire UI based on current state.
 */
function render() {
  const query = document.getElementById('searchInput').value;
  const todos = service.filter(currentFilter, query);
  const stats = service.getStats();
  const pct   = service.getCompletionPct();

  view.renderList(document.getElementById('todoList'), todos);
  view.renderProgress(pct, stats.done, stats.total);
  view.renderStats(stats);
  view.setClearVisible(stats.done > 0);

  // Update section label
  const labels = {
    all: 'all tasks', active: 'active tasks', done: 'completed tasks',
    work: 'work tasks', personal: 'personal tasks', urgent: 'urgent tasks',
  };
  const label = document.getElementById('listLabel');
  if (label) label.textContent = labels[currentFilter] || 'all tasks';
}

// ── Add Task ──────────────────────────────────────────────────────────────────

function addTask() {
  const input   = document.getElementById('taskInput');
  const text    = input.value.trim();
  if (!text) {
    input.focus();
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    return;
  }
  const tag     = document.getElementById('tagSelect').value;
  const dueDate = document.getElementById('dueDate').value;

  repo.add(text, tag, dueDate);
  view.showToast('Task added ✓');

  // Reset inputs
  input.value = '';
  document.getElementById('tagSelect').value = '';
  document.getElementById('dueDate').value   = '';

  render();
  input.focus();
}

// ── Filter ────────────────────────────────────────────────────────────────────

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

// ── Edit Modal ────────────────────────────────────────────────────────────────

function openEdit(id) {
  const todo = repo.findById(id);
  if (!todo) return;
  editingId = id;
  document.getElementById('editText').value = todo.text;
  document.getElementById('editTag').value  = todo.tag;
  document.getElementById('editDue').value  = todo.dueDate;
  document.getElementById('editModal').classList.add('open');
  setTimeout(() => document.getElementById('editText').focus(), 50);
}

function saveEdit() {
  const text = document.getElementById('editText').value.trim();
  if (!text) return;
  repo.update(
    editingId,
    text,
    document.getElementById('editTag').value,
    document.getElementById('editDue').value
  );
  view.showToast('Task updated ✓');
  closeModal();
  render();
}

function closeModal() {
  document.getElementById('editModal').classList.remove('open');
  editingId = null;
}

// ── Clear Completed ───────────────────────────────────────────────────────────

function clearCompleted() {
  const count = repo.clearCompleted();
  view.showToast(`Cleared ${count} completed task${count !== 1 ? 's' : ''}`);
  render();
}

// ── Event Delegation (todo list) ──────────────────────────────────────────────

document.getElementById('todoList').addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id     = parseInt(btn.dataset.id, 10);
  const action = btn.dataset.action;

  if (action === 'toggle') { repo.toggle(id); render(); }
  if (action === 'edit')   { openEdit(id); }
  if (action === 'delete') {
    repo.remove(id);
    view.showToast('Task deleted');
    render();
  }
});

// Keyboard: spacebar / Enter on checkbox
document.getElementById('todoList').addEventListener('keydown', e => {
  if (e.key === ' ' || e.key === 'Enter') {
    const checkbox = e.target.closest('[data-action="toggle"]');
    if (checkbox) {
      e.preventDefault();
      const id = parseInt(checkbox.dataset.id, 10);
      repo.toggle(id);
      render();
    }
  }
});

// ── Filter bar ────────────────────────────────────────────────────────────────

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter, btn));
});

// ── Search ────────────────────────────────────────────────────────────────────

document.getElementById('searchInput').addEventListener('input', render);

// ── Add button & Enter key ────────────────────────────────────────────────────

document.getElementById('addBtn').addEventListener('click', addTask);

document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── Modal controls ────────────────────────────────────────────────────────────

document.getElementById('saveBtn').addEventListener('click', saveEdit);
document.getElementById('cancelBtn').addEventListener('click', closeModal);

document.getElementById('editText').addEventListener('keydown', e => {
  if (e.key === 'Enter')  saveEdit();
  if (e.key === 'Escape') closeModal();
});

// Close modal on backdrop click
document.getElementById('editModal').addEventListener('click', e => {
  if (e.target === document.getElementById('editModal')) closeModal();
});

// ── Clear completed ───────────────────────────────────────────────────────────

document.getElementById('clearBtn').addEventListener('click', clearCompleted);

// ── Keyboard shortcut: N = focus input ───────────────────────────────────────

document.addEventListener('keydown', e => {
  if (e.key === 'n' && !e.ctrlKey && !e.metaKey) {
    const active = document.activeElement;
    const isTyping = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
    if (!isTyping) {
      e.preventDefault();
      document.getElementById('taskInput').focus();
    }
  }
});

// ── Init ──────────────────────────────────────────────────────────────────────

render();
