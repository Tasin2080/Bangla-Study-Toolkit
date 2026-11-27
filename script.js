const dictionary = {
  knowledge: "জ্ঞান — information and understanding gained through learning.",
  beautiful: "সুন্দর — pleasing to look at.",
  book: "বই — a set of written or printed pages.",
  school: "বিদ্যালয় / স্কুল — a place where students learn.",
  friend: "বন্ধু — a person you know and like.",
  water: "পানি / জল — the clear liquid we drink."
};

document.getElementById("lookup").addEventListener("click", () => {
  const word = document.getElementById("word").value.trim().toLowerCase();
  const output = document.getElementById("meaning");
  output.textContent = word ? (dictionary[word] || "Not in this small demo dictionary yet. You can add it in script.js!") : "Please enter a word.";
});
document.getElementById("word").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("lookup").click();
});

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task");
const taskList = document.getElementById("tasks");
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem("bst-tasks") || "[]"); } catch { tasks = []; }
function saveTasks() { localStorage.setItem("bst-tasks", JSON.stringify(tasks)); }
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; checkbox.checked = task.done;
    checkbox.addEventListener("change", () => { tasks[index].done = checkbox.checked; saveTasks(); renderTasks(); });
    label.className = task.done ? "done" : "";
    label.append(checkbox, document.createTextNode(task.text));
    const remove = document.createElement("button");
    remove.type = "button"; remove.textContent = "Remove"; remove.className = "secondary";
    remove.addEventListener("click", () => { tasks.splice(index, 1); saveTasks(); renderTasks(); });
    li.append(label, " ", remove); taskList.append(li);
  });
}
taskForm.addEventListener("submit", e => {
  e.preventDefault(); const text = taskInput.value.trim(); if (!text) return;
  tasks.push({text, done:false}); saveTasks(); renderTasks(); taskInput.value = "";
});
renderTasks();

document.getElementById("calculate").addEventListener("click", () => {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  const op = document.getElementById("operator").value;
  if (document.getElementById("num1").value === "" || document.getElementById("num2").value === "") {
    document.getElementById("answer").textContent = "Enter both numbers first."; return;
  }
  if (op === "/" && b === 0) { document.getElementById("answer").textContent = "Cannot divide by zero."; return; }
  const result = op === "+" ? a+b : op === "-" ? a-b : op === "*" ? a*b : a/b;
  document.getElementById("answer").textContent = `Answer: ${Number(result.toFixed(8))}`;
});

let remaining = 25 * 60, interval = null;
const timerDisplay = document.getElementById("timer");
function showTime() { timerDisplay.textContent = `${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`; }
document.getElementById("start").addEventListener("click", () => {
  if (interval) return;
  interval = setInterval(() => { remaining--; showTime(); if (remaining <= 0) { clearInterval(interval); interval = null; alert("Focus session complete. Great work!"); } }, 1000);
});
document.getElementById("pause").addEventListener("click", () => { clearInterval(interval); interval = null; });
document.getElementById("reset").addEventListener("click", () => { clearInterval(interval); interval = null; remaining = 25*60; showTime(); });
showTime();
document.getElementById("year").textContent = new Date().getFullYear();
