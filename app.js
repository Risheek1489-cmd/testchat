const STORAGE_KEY = "productive-todo-v1";

const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const dueInput = document.getElementById("task-due");
const notesInput = document.getElementById("task-notes");

const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("filter-status");
const sortByInput = document.getElementById("sort-by");

const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const clearDoneBtn = document.getElementById("clear-done");
const template = document.getElementById("task-template");

const openCount = document.getElementById("open-count");
const doneCount = document.getElementById("done-count");
const dueTodayCount = document.getElementById("due-today-count");
const highPriorityCount = document.getElementById("high-priority-count");

let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function formatDate(dateStr) {
  if (!dateStr) return "No due date";
  const date = new Date(`${dateStr}T00:00:00`);
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function isDueToday(task) {
  if (!task.dueDate) return false;
  const today = new Date();
  const iso = today.toISOString().slice(0, 10);
  return task.dueDate === iso;
}

function isOverdue(task) {
  if (!task.dueDate || task.done) return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate < today;
}

function priorityRank(priority) {
  return { high: 0, medium: 1, low: 2 }[priority] ?? 3;
}

function filteredTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  return tasks
    .filter((task) => {
      if (statusFilter.value === "open" && task.done) return false;
      if (statusFilter.value === "done" && !task.done) return false;
      if (!searchTerm) return true;
      return `${task.title} ${task.notes}`.toLowerCase().includes(searchTerm);
    })
    .sort((a, b) => {
      if (sortByInput.value === "created") {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (sortByInput.value === "dueDate") {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return priorityRank(a.priority) - priorityRank(b.priority) || a.createdAt.localeCompare(b.createdAt);
    });
}

function renderStats() {
  const open = tasks.filter((task) => !task.done);
  openCount.textContent = String(open.length);
  doneCount.textContent = String(tasks.length - open.length);
  dueTodayCount.textContent = String(open.filter(isDueToday).length);
  highPriorityCount.textContent = String(open.filter((task) => task.priority === "high").length);
}

function renderTasks() {
  list.innerHTML = "";
  const view = filteredTasks();

  emptyState.hidden = view.length !== 0;

  for (const task of view) {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = task.id;
    node.classList.toggle("done", task.done);
    node.classList.toggle("overdue", isOverdue(task));

    const toggle = node.querySelector(".toggle");
    toggle.checked = task.done;

    const title = node.querySelector(".task-title");
    title.textContent = task.title;

    const notes = node.querySelector(".task-notes");
    notes.textContent = task.notes || "No notes.";

    const priority = node.querySelector(".priority-pill");
    priority.textContent = task.priority;
    priority.classList.add(`priority-${task.priority}`);

    const dueLabel = node.querySelector(".due-label");
    dueLabel.textContent = `Due: ${formatDate(task.dueDate)}`;

    const createdLabel = node.querySelector(".created-label");
    createdLabel.textContent = `Created: ${formatDate(task.createdAt.slice(0, 10))}`;

    const deleteBtn = node.querySelector(".delete-btn");

    toggle.addEventListener("change", () => {
      task.done = toggle.checked;
      saveTasks();
      render();
    });

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      render();
    });

    list.append(node);
  }

  renderStats();
}

function render() {
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) return;

  tasks.push({
    id: crypto.randomUUID(),
    title,
    priority: priorityInput.value,
    dueDate: dueInput.value || "",
    notes: notesInput.value.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  });

  saveTasks();
  form.reset();
  priorityInput.value = "medium";
  statusFilter.value = "open";
  render();
  titleInput.focus();
});

searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
sortByInput.addEventListener("change", render);

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

render();
