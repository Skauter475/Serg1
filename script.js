// ===== Тестовые данные (потом заменишь на запрос к серверу) =====
const profiles = [
  { id: 1, name: "Анна",   age: 24, city: "Харьков", bio: "Люблю кофе, книги и путешествия.", photo: "https://picsum.photos/seed/anna/500/600" },
  { id: 2, name: "Мария",  age: 27, city: "Киев",    bio: "Йога по утрам, кино по вечерам.",  photo: "https://picsum.photos/seed/maria/500/600" },
  { id: 3, name: "Олег",   age: 29, city: "Львов",   bio: "Программист, играю на гитаре.",    photo: "https://picsum.photos/seed/oleg/500/600" },
  { id: 4, name: "Дарья",  age: 25, city: "Одесса",  bio: "Море, фотография и хорошая музыка.", photo: "https://picsum.photos/seed/darya/500/600" }
];

let currentIndex = 0;
const likedProfiles = [];
const dislikedProfiles = [];

// ===== Элементы =====
const card = document.getElementById("card");
const photoEl = document.getElementById("card-photo");
const nameEl = document.getElementById("card-name");
const ageEl = document.getElementById("card-age");
const cityEl = document.getElementById("card-city");
const bioEl = document.getElementById("card-bio");
const emptyEl = document.getElementById("empty");
const actionsEl = document.querySelector(".actions");

const likeBtn = document.getElementById("btn-like");
const dislikeBtn = document.getElementById("btn-dislike");

// ===== Показ анкеты =====
function showProfile() {
  const p = profiles[currentIndex];

  if (!p) {
    card.classList.add("hidden");
    actionsEl.classList.add("hidden");
    emptyEl.classList.remove("hidden");
    return;
  }

  photoEl.src = p.photo;
  nameEl.textContent = p.name;
  ageEl.textContent = p.age;
  cityEl.textContent = p.city;
  bioEl.textContent = p.bio;
}

// ===== Лайк / дизлайк =====
function handleLike() {
  const p = profiles[currentIndex];
  if (!p) return;

  likedProfiles.push(p);
  console.log("LIKE:", p);
  // TODO: отправить лайк на сервер (fetch POST /api/like)

  nextProfile("swipe-right");
}

function handleDislike() {
  const p = profiles[currentIndex];
  if (!p) return;

  dislikedProfiles.push(p);
  console.log("DISLIKE:", p);
  // TODO: отправить дизлайк на сервер (fetch POST /api/dislike)

  nextProfile("swipe-left");
}

function nextProfile(animationClass) {
  card.classList.add(animationClass);

  setTimeout(() => {
    card.classList.remove(animationClass);
    currentIndex++;
    showProfile();
  }, 300);
}

likeBtn.addEventListener("click", handleLike);
dislikeBtn.addEventListener("click", handleDislike);

// Стрелки на клавиатуре: ← дизлайк, → лайк
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") handleLike();
  if (e.key === "ArrowLeft") handleDislike();
});

// ===== Навигация между экранами =====
const screens = {
  discover: document.getElementById("screen-discover"),
  matches: document.getElementById("screen-matches"),
  profile: document.getElementById("screen-profile")
};

const navButtons = {
  discover: document.getElementById("btn-discover"),
  matches: document.getElementById("btn-matches"),
  profile: document.getElementById("btn-profile")
};

function showScreen(name) {
  for (const key in screens) {
    screens[key].classList.toggle("hidden", key !== name);
    navButtons[key].classList.toggle("active", key === name);
  }
  if (name === "matches") renderMatches();
}

function renderMatches() {
  const list = document.getElementById("matches-list");
  list.innerHTML = "";
  likedProfiles.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.name}, ${p.age} — ${p.city}`;
    list.appendChild(li);
  });
}

navButtons.discover.addEventListener("click", () => showScreen("discover"));
navButtons.matches.addEventListener("click", () => showScreen("matches"));
navButtons.profile.addEventListener("click", () => showScreen("profile"));

// ===== Старт =====
showProfile();