const form = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");
const deleteAllBtn = document.getElementById("deleteAll");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (todoInput.value === "" || dateInput.value === "") {
    alert("To-Do dan Tanggal wajib diisi!");
    return;
  }

  addTodo(todoInput.value, dateInput.value);
  todoInput.value = "";
  dateInput.value = "";
});

function addTodo(todo, date) {
  const li = document.createElement("li");

  li.innerHTML = `
    <span>${todo} - ${date}</span>
    <div>
      <button class="complete">✓</button>
      <button class="delete">✕</button>
    </div>
  `;

  todoList.appendChild(li);
}

todoList.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }

  if (e.target.classList.contains("complete")) {
    e.target.parentElement.parentElement.classList.toggle("completed");
  }
});

filter.addEventListener("change", function(e) {
  const todos = todoList.childNodes;

  todos.forEach(function(todo) {
    switch (e.target.value) {
      case "all":
        todo.style.display = "flex";
        break;
      case "completed":
        todo.style.display = todo.classList.contains("completed") ? "flex" : "none";
        break;
      case "uncompleted":
        todo.style.display = !todo.classList.contains("completed") ? "flex" : "none";
        break;
    }
  });
});

deleteAllBtn.addEventListener("click", function () {
  if (todoList.children.length === 0) {
    alert("Tidak ada to-do yang bisa dihapus.");
    return;
  }

  const confirmDelete = confirm("Yakin ingin menghapus semua to-do?");
  if (confirmDelete) {
    todoList.innerHTML = "";
  }
});
