/**
 * Todo.js
 * -------
 * Represents a single Todo item (Model / Entity class).
 */

class Todo {
  /**
   * @param {number} id        - Unique identifier
   * @param {string} text      - Task description
   * @param {string} tag       - Category: 'work' | 'personal' | 'urgent' | ''
   * @param {string} dueDate   - ISO date string (YYYY-MM-DD) or ''
   */
  constructor(id, text, tag = '', dueDate = '') {
    this.id        = id;
    this.text      = text;
    this.tag       = tag;
    this.dueDate   = dueDate;
    this.done      = false;
    this.createdAt = new Date().toISOString();
  }

  /** Mark this task as complete */
  complete() {
    this.done = true;
    this.completedAt = new Date().toISOString();
  }

  /** Mark this task as incomplete */
  uncomplete() {
    this.done = false;
    this.completedAt = null;
  }

  /** Toggle done state */
  toggle() {
    this.done ? this.uncomplete() : this.complete();
  }

  /** Update fields */
  update(text, tag, dueDate) {
    this.text    = text;
    this.tag     = tag;
    this.dueDate = dueDate;
  }

  /** Check if past due date */
  isOverdue() {
    if (!this.dueDate || this.done) return false;
    const today = new Date().toISOString().slice(0, 10);
    return this.dueDate < today;
  }

  /**
   * Restore a plain object (from JSON) into a proper Todo instance.
   * @param {Object} obj
   * @returns {Todo}
   */
  static fromJSON(obj) {
    const todo = new Todo(obj.id, obj.text, obj.tag, obj.dueDate);
    todo.done        = obj.done        ?? false;
    todo.createdAt   = obj.createdAt   ?? new Date().toISOString();
    todo.completedAt = obj.completedAt ?? null;
    return todo;
  }
}
