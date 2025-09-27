
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const todosUL = document.querySelector("#list");

let todo = "";

const deleteTodo = (e) => {
  e.target.parentElement.remove();
};

input.addEventListener("input", (e) => {
  todo = e.target.value;
  console.log(e.target.value);
});

console.log("todo", todo);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  todo
    ? (todosUL.innerHTML += `<li class="nnn">
    <input type='checkbox'>
    <span>${todo}</span>
    <button class="bb" onclick="deleteTodo(event)">🗑️</button>
    </li>`)
    : ``;
  input.value = "";
  todo = "";
});

// const toggleThemeBtn = document.getElementById('toggleThemeBtn');
// const body = document.body;

// toggleThemeBtn.addEventListener('click', () => {
//   document.body.style.backgroundColor = "white";
//   document.body.style.backgroundColor = "black";

//   if (body.classList.contains('light')) {
//     toggleThemeBtn.textContent = '☀️'; 
//   }
//   if (body.classList.contains('dark')) {
//     toggleThemeBtn.textContent = '🌙';  
//   }
// });

const toggleThemeBtn = document.getElementById('toggleThemeBtn');
const body = document.body;

toggleThemeBtn.addEventListener('click', () => {
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
    body.style.backgroundColor = 'black';
    toggleThemeBtn.textContent =  "☀️";
  } 
  else {
    body.classList.remove('dark');
    body.classList.add('light');
    body.style.backgroundColor = 'white';
    toggleThemeBtn.textContent = "🌙";
  }
});