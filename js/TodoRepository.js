/**
 * TodoRepository.js
 * -----------------
 * Handles all data persistence using localStorage.
 * Responsible for CRUD operations on Todo items.
 */

class TodoRepository {
  /**
   * @param {string} storageKey - localStorage key to store todos under
   */
  constructor(storageKey = 'mytodos_v1') {
    this.storageKey = storageKey;
    this._todos     = this._load();
    this._nextId    = this._computeNextId();
  }

  // ── Private Helpers ───────────────────────────────

  _load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      return JSON.parse(raw).map(obj => Todo.fromJSON(obj));
    } catch (e) {
      console.warn('[TodoRepository] Failed to load from localStorage:', e);
      return [];
    }
  }

  _save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this._todos));
    } catch (e) {
      console.error('[TodoRepository] Failed to save to localStorage:', e);
    }
  }

  _computeNextId() {
    if (this._todos.length === 0) return 1;
    return Math.max(...this._todos.map(t => t.id)) + 1;
  }

  // ── Public API ────────────────────────────────────

  /**
   * Add a new todo.
   * @param {string} text
   * @param {string} tag
   * @param {string} dueDate
   * @returns {Todo}
   */
  add(text, tag = '', dueDate = '') {
    const todo = new Todo(this._nextId++, text.trim(), tag, dueDate);
    this._todos.unshift(todo);
    this._save();
    return todo;
  }

  /**
   * Toggle done state of a todo by id.
   * @param {number} id
   * @returns {Todo|null}
   */
  toggle(id) {
    const todo = this.findById(id);
    if (!todo) return null;
    todo.toggle();
    this._save();
    return todo;
  }

  /**
   * Update text, tag, dueDate of a todo.
   * @param {number} id
   * @param {string} text
   * @param {string} tag
   * @param {string} dueDate
   * @returns {Todo|null}
   */
  update(id, text, tag, dueDate) {
    const todo = this.findById(id);
    if (!todo) return null;
    todo.update(text.trim(), tag, dueDate);
    this._save();
    return todo;
  }

  /**
   * Remove a todo by id.
   * @param {number} id
   * @returns {boolean}
   */
  remove(id) {
    const before = this._todos.length;
    this._todos = this._todos.filter(t => t.id !== id);
    this._save();
    return this._todos.length < before;
  }

  /**
   * Remove all completed todos.
   * @returns {number} count of removed items
   */
  clearCompleted() {
    const before = this._todos.length;
    this._todos = this._todos.filter(t => !t.done);
    this._save();
    return before - this._todos.length;
  }

  /**
   * Find a todo by id.
   * @param {number} id
   * @returns {Todo|undefined}
   */
  findById(id) {
    return this._todos.find(t => t.id === id);
  }

  /**
   * Return all todos (shallow copy).
   * @returns {Todo[]}
   */
  getAll() {
    return [...this._todos];
  }

  /**
   * Total number of todos.
   * @returns {number}
   */
  count() {
    return this._todos.length;
  }
}
