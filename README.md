# MyTodos — Task Manager

A clean, fast, and fully featured **Todo App** built with vanilla HTML, CSS, and JavaScript using object-oriented principles (Java-style class architecture).

> 🚀 Live Demo: *(Add your GitHub Pages link here after deploying)*

---

## 📸 Preview

![MyTodos Screenshot](screenshot.png)

---

## ✨ Features

- ✅ Add tasks with **tags** (work / personal / urgent) and **due dates**
- 🔍 **Search** tasks in real-time
- 🗂️ **Filter** by status (all, active, done) or by tag
- ✏️ **Edit** tasks via a smooth modal dialog
- 🗑️ **Delete** individual tasks (hover to reveal)
- 🧹 **Clear all completed** tasks at once
- 📊 **Progress bar** showing completion percentage
- ⚠️ **Overdue indicator** for past-due items
- 💾 **Persists to localStorage** — survives page refresh
- ⌨️ **Keyboard shortcuts** — press `N` to focus input, `Enter` to save
- 📱 **Responsive** — works on mobile and desktop

---

## 🗂️ Project Structure

```
todo-app/
│
├── index.html              # App shell and markup
│
├── css/
│   └── style.css           # All styles, variables, animations
│
├── js/
│   ├── Todo.js             # Model class (entity)
│   ├── TodoRepository.js   # Data layer (localStorage CRUD)
│   ├── TodoService.js      # Business logic (filter, stats)
│   ├── TodoView.js         # DOM rendering layer
│   └── app.js              # Main controller / entry point
│
└── README.md
```

---

## 🏗️ Architecture

This project follows a **layered OOP architecture** inspired by Java design patterns:

| Class | Role |
|---|---|
| `Todo` | Entity / Model — represents one task |
| `TodoRepository` | Data Access Object — CRUD + localStorage |
| `TodoService` | Service Layer — filtering and statistics |
| `TodoView` | View Layer — all DOM rendering |
| `app.js` | Controller — wires everything together |

---

## 🚀 Getting Started

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/todo-app.git
   cd todo-app
   ```

2. **Open in browser:**
   ```bash
   # Simply open index.html in any browser
   open index.html
   ```
   Or use VS Code with the **Live Server** extension for hot reload.

> No build step, no npm install, no dependencies. Just open and use.

---

## 🌐 Deploy to GitHub Pages

1. Push your code to GitHub
2. Go to your repo → **Settings** → **Pages**
3. Under *Source*, select **main branch** → **/ (root)**
4. Click **Save** — your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/todo-app/
   ```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `N` | Focus the task input |
| `Enter` (in input) | Add the task |
| `Enter` (in modal) | Save edit |
| `Escape` (in modal) | Cancel edit |
| `Space` / `Enter` (on checkbox) | Toggle done |

---

## 🛠️ Technologies Used

- **HTML5** — semantic markup, ARIA accessibility attributes
- **CSS3** — custom properties, flexbox, keyframe animations
- **Vanilla JavaScript (ES6+)** — classes, localStorage, event delegation
- **Google Fonts** — Sora + JetBrains Mono

---

## 📝 License

MIT License — free to use, modify, and distribute.

---

## 👤 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)
