let currentLevel = "basico";
let currentMode = "nombre";
let pool = [];
let currentIndex = 0;
let score = 0;

const levelSelect = document.getElementById("levelSelect");
const modeSelect = document.getElementById("modeSelect");
const nameDisplay = document.getElementById("nameDisplay");
const pistasList = document.getElementById("pistasList");
const scoreValue = document.getElementById("scoreValue");
const correctBtn = document.getElementById("correctBtn");
const skipBtn = document.getElementById("skipBtn");
const revealBtn = document.getElementById("revealBtn");

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initGame() {
  pool = shuffle(personajes[currentLevel]);
  currentIndex = 0;
  score = 0;
  updateScore();
  renderCard();
}

function updateScore() {
  scoreValue.textContent = score;
}

function renderCard() {
  const person = pool[currentIndex];
  pistasList.innerHTML = "";

  if (currentMode === "nombre") {
    nameDisplay.textContent = person.nombre;
    revealBtn.classList.add("hidden");
  } else {
    nameDisplay.textContent = "???";
    revealBtn.classList.remove("hidden");

    person.pistas.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p;
      pistasList.appendChild(li);
    });
  }
}

function nextPerson() {
  currentIndex = (currentIndex + 1) % pool.length;
  renderCard();
}

levelSelect.addEventListener("change", () => {
  currentLevel = levelSelect.value;
  initGame();
});

modeSelect.addEventListener("change", () => {
  currentMode = modeSelect.value;
  initGame();
});

correctBtn.addEventListener("click", () => {
  score++;
  updateScore();
  nextPerson();
});

skipBtn.addEventListener("click", () => {
  nextPerson();
});

revealBtn.addEventListener("click", () => {
  nameDisplay.textContent = pool[currentIndex].nombre;
});

document.addEventListener("DOMContentLoaded", () => {
  initGame();
});
