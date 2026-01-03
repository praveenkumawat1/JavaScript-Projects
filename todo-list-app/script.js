let input = document.querySelector("#todoInput");
let list = document.querySelector("#todoList");
let addbtn = document.querySelector("#addbtn");

let createTodo = (text) => {
  let li = document.createElement("li");

  li.innerHTML = `<span>${text}</span>
                  <div class="actions">
                  <button class="done" data-action="toggle">✓</button>
                  <button class="delete" data-action="delete">✕</button>
                  </div>
          `;
  return li;
};

let addTodo = () => {
  let value = input.value.trim();
  if (!value) return;

  list.appendChild(createTodo(value));
  input.value = "";
};

list.addEventListener("click", (e) => {
  let action = e.target.dataset.action;
  if (!action) return;

  let li = e.target.closest("li");

  if (action == "toggle") {
    li.classList.toggle("completed");
  }

  if (action == "delete") {
    li.remove();
  }
});

addbtn.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});
