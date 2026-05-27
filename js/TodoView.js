/**
 * TodoView.js
 * -----------
 * Responsible for all DOM rendering.
 * Pure view layer — no business logic here.
 */

class TodoView {
  /**
   * Render a single todo item as an HTML string.
   * @param {Todo} todo
   * @returns {string}
   */
  renderItem(todo) {
    const checkmark  = todo.done ? '✓' : '';
    const doneClass  = todo.done ? 'done' : '';
    const tagHtml    = todo.tag
      ? `<span class="tag tag-${todo.tag}">${todo.tag}</span>`
      : '';
    const overdueClass = todo.isOverdue() ? 'overdue' : '';
    const dueHtml    = todo.dueDate
      ? `<span class="due-date ${overdueClass}">${todo.isOverdue() ? '⚠ ' : ''}${todo.dueDate}</span>`
      : '';
    const metaHtml   = (tagHtml || dueHtml)
      ? `<div class="todo-meta">${tagHtml}${dueHtml}</div>`
      : '';

    return `
      <li class="todo-item ${doneClass}" id="todo-${todo.id}" data-id="${todo.id}">
        <div class="todo-check" role="checkbox" aria-checked="${todo.done}"
             tabindex="0" data-action="toggle" data-id="${todo.id}">${checkmark}</div>
        <div class="todo-body">
          <p class="todo-text">${this._escape(todo.text)}</p>
          ${metaHtml}
        </div>
        <div class="todo-actions">
          <button class="action-btn edit"   data-action="edit"   data-id="${todo.id}" title="Edit task"   aria-label="Edit task">✎</button>
          <button class="action-btn delete" data-action="delete" data-id="${todo.id}" title="Delete task" aria-label="Delete task">✕</button>
        </div>
      </li>`;
  }

  /**
   * Render the full todo list into a container element.
   * @param {HTMLElement} container
   * @param {Todo[]} todos
   */
  renderList(container, todos) {
    if (todos.length === 0) {
      container.innerHTML = `
        <li class="empty-state">
          <span class="empty-icon">✓</span>
          <p>Nothing here — add a task above!</p>
        </li>`;
      return;
    }
    container.innerHTML = todos.map(t => this.renderItem(t)).join('');
  }

  /**
   * Update progress bar and label.
   * @param {number} pct        - 0–100
   * @param {number} done
   * @param {number} total
   */
  renderProgress(pct, done, total) {
    const fillEl  = document.getElementById('progressFill');
    const textEl  = document.getElementById('progressText');
    const pctEl   = document.getElementById('progressPct');
    const barEl   = document.getElementById('progressBar');

    if (fillEl)  fillEl.style.width   = `${pct}%`;
    if (pctEl)   pctEl.textContent    = `${pct}%`;
    if (barEl)   barEl.setAttribute('aria-valuenow', pct);
    if (textEl) {
      textEl.textContent = total === 0
        ? 'no tasks yet'
        : `${done} of ${total} completed`;
    }
  }

  /**
   * Update the header stats block.
   * @param {{ pending: number, done: number, overdue: number }} stats
   */
  renderStats(stats) {
    const el = document.getElementById('headerStats');
    if (!el) return;
    const overdueHtml = stats.overdue > 0
      ? `<span style="color:var(--danger)">${stats.overdue} overdue</span><br>`
      : '';
    el.innerHTML = `${stats.pending} pending<br>${overdueHtml}${stats.done} done`;
  }

  /**
   * Show or hide the "clear completed" button.
   * @param {boolean} visible
   */
  setClearVisible(visible) {
    const el = document.getElementById('clearWrap');
    if (el) el.style.display = visible ? 'flex' : 'none';
  }

  /**
   * Show a brief toast notification.
   * @param {string} message
   */
  showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // ── Private ───────────────────────────────────────

  /** Escape HTML special characters to prevent XSS */
  _escape(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
