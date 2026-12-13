// Mock data (same shape a real API would return)
const exercises = [
  {name: "Squat", sets: 4, reps: 10},
  {name: "Lunges", sets: 3, reps: 12},
  {name: "Leg press", sets: 3, reps: 10},
  {name: "Calf raise", sets: 4, reps: 15},
  {name: "Plank", sets: 3, reps: 1}
];
const list = document.getElementById("list");
const empty = document.getElementById("empty");
document.getElementById("count").textContent = exercises.length;

function render(q = "") {
  const items = exercises.filter(e => e.name.toLowerCase().includes(q.toLowerCase()));
  list.innerHTML = items.map(e =>
    `<li><span>${e.name}</span><small>${e.sets} sets · ${e.reps} reps</small></li>`).join("");
  empty.hidden = items.length > 0;
}
document.getElementById("search").addEventListener("input", e => render(e.target.value));
render();

// Simple screen switching with the URL hash
function show() {
  const id = ["home", "plan", "profile"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  document.querySelectorAll(".screen").forEach(s => s.hidden = s.id !== id);
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("active", a.hash === "#" + id));
}
addEventListener("hashchange", show);
show();
