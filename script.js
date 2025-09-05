const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const listInput = document.getElementById("list-input");
const datetimeInput = document.getElementById("datetime-input");
const taskContainer = document.getElementById("task-container");

let tasks = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = {
    id: Date.now(),
    title: taskInput.value,
    list: listInput.value || "General",
    datetime: datetimeInput.value,
    completed: false
  };
  tasks.push(task);
  renderTasks();
  form.reset();
});

function renderTasks() {
  taskContainer.innerHTML = "";
  const grouped = groupByList(tasks);

  for (const listName in grouped) {
    const listHeader = document.createElement("h2");
    listHeader.textContent = listName;
    taskContainer.appendChild(listHeader);

    grouped[listName].forEach(task => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task" + (task.completed ? " completed" : "");
      taskDiv.innerHTML = `
        <strong>${task.title}</strong><br/>
        ${task.datetime ? `📅 ${new Date(task.datetime).toLocaleString()}<br/>` : ""}
        <div class="actions">
          <button class="complete">✔️</button>
          <button class="edit">✏️</button>
          <button class="delete">🗑️</button>
        </div>
      `;

      // Complete
      taskDiv.querySelector(".complete").onclick = () => {
        task.completed = !task.completed;
        renderTasks();
      };

      // Edit
      taskDiv.querySelector(".edit").onclick = () => {
        const newTitle = prompt("Edit task:", task.title);
        if (newTitle) {
          task.title = newTitle;
          renderTasks();
        }
      };

      // Delete
      taskDiv.querySelector(".delete").onclick = () => {
        tasks = tasks.filter(t => t.id !== task.id);
        renderTasks();
      };

      taskContainer.appendChild(taskDiv);
    });
  }
}

function groupByList(tasks) {
  return tasks.reduce((acc, task) => {
    acc[task.list] = acc[task.list] || [];
    acc[task.list].push(task);
    return acc;
  }, {});
}