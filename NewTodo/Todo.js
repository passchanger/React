const form = document.getElementById("form");
const list = document.getElementById("todoList");
let editId = null;

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

renderTodos();

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const textarea = document.getElementById("description").value;
  const deadline = document.getElementById("deadline").value;

  if (editId) {
    todos = todos.map((todo) =>
      todo.id === editId ? { ...todo, title, textarea, deadline } : todo,
    );
    editId = null;
    form.querySelector("button").textContent = "task added";
  } else {
    todos.push({
      id: Date.now(),
      title,
      textarea,
      deadline,
    });
  }
  localStorage.setItem("todos", JSON.stringify(todos));
  form.reset();
  renderTodos();
});

function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${todo.title}</strong><br>
    ${todo.textarea}<br>
    <small>${todo.deadline}</small>
    <button class="edit" onclick="editTodo(${todo.id})">Edit</button>
    <button id="delete" onclick="deleteTodo(${todo.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function editTodo(id) {
  const todo = todos.find((t) => t.id === id);
  document.getElementById("title").value = todo.title;
  document.getElementById("description").value = todo.textarea;
  document.getElementById("deadline").value = todo.deadline;
  editId = id;
  form.querySelector("button").textContent = "Update Task";
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}
