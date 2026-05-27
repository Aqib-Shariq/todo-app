/**
 * TodoService.js
 * --------------
 * Business logic layer: filtering, searching, and statistics.
 * Depends on TodoRepository.
 */

class TodoService {
  /**
   * @param {TodoRepository} repository
   */
  constructor(repository) {
    this.repo = repository;
  }

  /**
   * Filter and search todos.
   * @param {string} filter  - 'all' | 'active' | 'done' | 'work' | 'personal' | 'urgent'
   * @param {string} query   - search string
   * @returns {Todo[]}
   */
  filter(filter = 'all', query = '') {
    let list = this.repo.getAll();

    // Search
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(t => t.text.toLowerCase().includes(q));
    }

    // Filter
    switch (filter) {
      case 'active':   return list.filter(t => !t.done);
      case 'done':     return list.filter(t =>  t.done);
      case 'work':
      case 'personal':
      case 'urgent':   return list.filter(t => t.tag === filter);
      default:         return list; // 'all'
    }
  }

  /**
   * Return summary statistics.
   * @returns {{ total: number, done: number, pending: number, overdue: number }}
   */
  getStats() {
    const all     = this.repo.getAll();
    const done    = all.filter(t => t.done).length;
    const overdue = all.filter(t => t.isOverdue()).length;
    return {
      total:   all.length,
      done,
      pending: all.length - done,
      overdue,
    };
  }

  /**
   * Completion percentage (0–100).
   * @returns {number}
   */
  getCompletionPct() {
    const { total, done } = this.getStats();
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }
}
