const STORAGE_KEY = "todos";
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");
// Vérification rapide : décommente pour t'assurer qu'aucun n'est null.
// console.log(form, input, errorMessage, list, counter, clearBtn);
 console.log(form, input, errorMessage, list, counter, clearBtn);
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.classList.add("invalid");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  input.classList.remove("invalid");
}

function createTodoItem(text, completed = false) {
  const li = document.createElement("li");
 if (completed) {
    li.classList.add("completed");
  }
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
checkbox.checked = completed;
const span = document.createElement("span");
  span.className = "todo-text";
span.textContent = text;
const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✕";
 
li.append(checkbox, span, deleteBtn);
  return li;
}

form.addEventListener("submit", (event) => {
event.preventDefault();
const text = input.value.trim();
 
if (text === "") {
  showError("Veuillez saisir une tâche.");
  return;
}
  
   hideError();

const todo = createTodoItem(text);
list.appendChild(todo);

input.value = "";
input.focus();

updateCounter();
saveTodos();
});

list.addEventListener("click", (event) => {
  
  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updateCounter();
    saveTodos();
  }
});

list.addEventListener("change", (event) => {
  
  if (event.target.type === "checkbox") {
    event.target
      .closest("li")
      .classList.toggle("completed", event.target.checked);

    updateCounter();
    saveTodos();
  }
});



function updateCounter() {
  const remaining = list.querySelectorAll("li:not(.completed)").length;

  
  counter.textContent =
    remaining <= 1
      ? `${remaining} tâche restante`
      : `${remaining} tâches restantes`;
}

clearBtn.addEventListener("click", () => {
 
  document.querySelectorAll("li.completed").forEach((item) => {
    item.remove();
    });

   updateCounter();
  saveTodos();
});

function saveTodos() {

  const todos = [];

  list.querySelectorAll("li").forEach((li) => {
    todos.push({
      text: li.querySelector(".todo-text").textContent,
      completed: li.classList.contains("completed")
    });
     });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}


function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return; // rien n'a encore été sauvegardé

  try {
    const todos = JSON.parse(raw);

    todos.forEach((todo) => {
      list.appendChild(
        createTodoItem(todo.text, todo.completed)
      );
    });
  } catch (error) {
    console.error(error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

list.addEventListener("dblclick", (event) => {
  if (event.target.classList.contains("todo-text")) {
    const nouveauTexte = prompt(
      "Modifier la tâche :",
      event.target.textContent
    );

    if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
      event.target.textContent = nouveauTexte.trim();
      saveTodos();
    }
  }
});
loadTodos();
updateCounter();