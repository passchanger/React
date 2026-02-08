const form = document.getElementById("todoForm");
const todoList = document.getElementById("todoList");

let editId = null;

let todos = JSON.parse(localStorage.getItem("todos")) || [];
renderTools();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const deadline = document.getElementById("deadline").value;

  if (editId) {
    todos = todos.map((todo) =>
      todo.id === editId ? { ...todo, title, description, deadline } : todo,
    );
    editId = null;
    form.querySelector("button").textContent = "Add Task";
  } else {
    todos.push({
      id: Date.now(),
      title,
      description,
      deadline,
    });
  }

  localStorage.setItem("todos", JSON.stringify(todos));
  form.reset();
  renderTools();
});

function renderTools() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = `
    
      <strong>${todo.title}</strong><br/>
      ${todo.description}<br/>
      <small>Deadline: ${todo.deadline}</small>
      <button class="edit" onclick="editTodo(${todo.id})">Edit</button>
    `;

    todoList.appendChild(li);
  });
}

function editTodo(id) {
  const todo = todos.find((t) => t.id === id);

  document.getElementById("title").value = todo.title;
  document.getElementById("description").value = todo.description;
  document.getElementById("deadline").value = todo.deadline;

  editId = id;
  form.querySelector("button").textContent = "Update Task";
}
