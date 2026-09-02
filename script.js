const defaultState = {
username: "",
heroName: "Hero",
heroRole: "Adventurer",

avatar: "🧑‍💻",

pet: "🐼",
petName: "Peppy",

xp: 0,
level: 1,

gems: 0,

streak: 0,
lastCompletedDate: "",

quests: [],

petStats: {
energy: 80,
health: 90,
mood: 85
},

theme: "purple",
mode: "dark"
};

let state = JSON.parse(
localStorage.getItem("taskQuestData")
) || structuredClone(defaultState);

let currentFilter = "all";

/* =====================================
SAVE
===================================== */

function saveState() {
localStorage.setItem(
"taskQuestData",
JSON.stringify(state)
);
}

/* =====================================
START APP
===================================== */

document.addEventListener(
"DOMContentLoaded",
() => {

```
initializeApp();
```

}
);

function initializeApp() {

applyTheme();

setupAuth();

setupOnboarding();

setupNavigation();

setupTheme();

setupQuestModal();

setupQuestFilters();

setupPetActions();

setupQuoteRefresh();

setupLogout();

if (state.username) {

```
showApp();
```

} else {

```
showAuth();
```

}

}

/* =====================================
SCREEN MANAGEMENT
===================================== */

function showAuth() {

document
.getElementById("authScreen")
.classList
.remove("hidden");

document
.getElementById("onboardingScreen")
.classList
.add("hidden");

document
.getElementById("app")
.classList
.add("hidden");

}

function showOnboarding() {

document
.getElementById("authScreen")
.classList
.add("hidden");

document
.getElementById("onboardingScreen")
.classList
.remove("hidden");

document
.getElementById("app")
.classList
.add("hidden");

}

function showApp() {

document
.getElementById("authScreen")
.classList
.add("hidden");

document
.getElementById("onboardingScreen")
.classList
.add("hidden");

document
.getElementById("app")
.classList
.remove("hidden");

updateUI();

}

/* =====================================
AUTH
===================================== */

function setupAuth() {

const authTabs =
document.querySelectorAll(".auth-tab");

authTabs.forEach(tab => {

```
tab.addEventListener(
  "click",
  () => {

    authTabs.forEach(
      item => item.classList.remove("active")
    );

    tab.classList.add("active");


    const type =
      tab.dataset.auth;


    document
      .getElementById("loginForm")
      .classList.toggle(
        "hidden",
        type !== "login"
      );


    document
      .getElementById("signupForm")
      .classList.toggle(
        "hidden",
        type !== "signup"
      );

  }
);
```

});

document
.getElementById("loginBtn")
.addEventListener(
"click",
login
);

document
.getElementById("signupBtn")
.addEventListener(
"click",
signup
);

}

function login() {

const username =
document
.getElementById("loginUsername")
.value
.trim();

if (!username) {

```
showToast(
  "Please enter your username ⚠️"
);

return;
```

}

state.username = username;

if (!state.heroName) {
state.heroName = username;
}

saveState();

if (
state.heroRole &&
state.heroRole !== "Adventurer"
) {

```
showApp();
```

} else {

```
showOnboarding();
```

}

}

function signup() {

const username =
document
.getElementById("signupUsername")
.value
.trim();

if (!username) {

```
showToast(
  "Choose a username first!"
);

return;
```

}

state.username = username;

state.heroName = username;

saveState();

showOnboarding();

}

/* =====================================
ONBOARDING
===================================== */

let selectedAvatar = "🧑‍💻";

let selectedPet = "🐼";

function setupOnboarding() {

document
.querySelectorAll(".next-step")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      const next =
        button.dataset.next;

      changeOnboardingStep(next);

    }
  );

});
```

document
.querySelectorAll(".prev-step")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      const previous =
        button.dataset.prev;

      changeOnboardingStep(previous);

    }
  );

});
```

document
.querySelectorAll(".avatar-option")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      document
        .querySelectorAll(".avatar-option")
        .forEach(
          item => item.classList.remove("selected")
        );


      button.classList.add("selected");


      selectedAvatar =
        button.textContent.trim();

    }
  );

});
```

document
.querySelectorAll(".pet-choice")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      document
        .querySelectorAll(".pet-choice")
        .forEach(
          item => item.classList.remove("selected")
        );


      button.classList.add("selected");


      selectedPet =
        button.dataset.pet;

    }
  );

});
```

document
.getElementById("finishOnboarding")
.addEventListener(
"click",
finishOnboarding
);

}

function changeOnboardingStep(stepNumber) {

document
.querySelectorAll(".onboarding-step")
.forEach(
step => step.classList.remove("active")
);

document
.getElementById(
`step${stepNumber}`
)
.classList
.add("active");

const indicators =
document.querySelectorAll(".step");

indicators.forEach(
(step, index) => {

```
  step.classList.toggle(
    "active",
    index < Number(stepNumber)
  );

}
```

);

}

function finishOnboarding() {

const heroName =
document
.getElementById("heroName")
.value
.trim();

const heroRole =
document
.getElementById("heroRole")
.value
.trim();

if (!heroName) {

```
showToast(
  "Tell us your hero name first! ⚔️"
);

changeOnboardingStep(1);

return;
```

}

state.heroName = heroName;

state.heroRole =
heroRole || "Adventurer";

state.avatar = selectedAvatar;

state.pet = selectedPet;

const petNames = {
"🐼": "Peppy",
"🦊": "Foxy",
"🐲": "Draco",
"🐱": "Mochi"
};

state.petName =
petNames[selectedPet];

saveState();

showToast(
"Your adventure begins! 🚀"
);

setTimeout(
() => {
showApp();
},
400
);

}

/* =====================================
NAVIGATION
===================================== */

function setupNavigation() {

document
.querySelectorAll(".nav-item")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      openPage(
        button.dataset.page
      );

    }
  );

});
```

document
.querySelectorAll("[data-page-go]")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      openPage(
        button.dataset.pageGo
      );

    }
  );

});
```

}

function openPage(pageName) {

document
.querySelectorAll(".page")
.forEach(
page => page.classList.remove("active")
);

const page =
document.getElementById(pageName);

if (page) {
page.classList.add("active");
}

document
.querySelectorAll(".nav-item")
.forEach(
button => {

```
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );

  }
);
```

const titles = {
dashboard: `Good morning, ${state.heroName}! 👋`,
quests: "Quest Board 🎯",
garden: "Focus Garden 🌱",
pet: "Quest Buddy 🐾",
achievements: "Achievements 🏆",
stats: "Hero Statistics 📊"
};

document
.getElementById("pageTitle")
.textContent =
titles[pageName];

updateUI();

window.scrollTo({
top: 0,
behavior: "smooth"
});

}

/* =====================================
THEME
===================================== */

function setupTheme() {

const toggle =
document.getElementById("themeToggle");

const panel =
document.getElementById("themePanel");

toggle.addEventListener(
"click",
event => {

```
  event.stopPropagation();

  panel.classList.toggle("show");

}
```

);

document.addEventListener(
"click",
event => {

```
  if (
    !panel.contains(event.target) &&
    !toggle.contains(event.target)
  ) {

    panel.classList.remove("show");

  }

}
```

);

document
.querySelectorAll(".theme-color")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      state.theme =
        button.dataset.theme;


      saveState();

      applyTheme();

      showToast(
        `${button.textContent.trim()} activated ✨`
      );

    }
  );

});
```

document
.getElementById("modeToggle")
.addEventListener(
"click",
() => {

```
    state.mode =
      state.mode === "dark"
        ? "light"
        : "dark";


    saveState();

    applyTheme();

  }
);
```

}

function applyTheme() {

if (state.theme === "purple") {

```
document.body.removeAttribute(
  "data-theme"
);
```

} else {

```
document.body.setAttribute(
  "data-theme",
  state.theme
);
```

}

document.body.classList.toggle(
"light-mode",
state.mode === "light"
);

document
.querySelectorAll(".theme-color")
.forEach(
button => {

```
    button.classList.toggle(
      "active",
      button.dataset.theme === state.theme
    );

  }
);
```

const modeIcon =
document.getElementById("modeIcon");

const modeText =
document.getElementById("modeText");

if (modeIcon && modeText) {

```
if (state.mode === "dark") {

  modeIcon.textContent = "🌙";

  modeText.textContent = "Dark Mode";

} else {

  modeIcon.textContent = "☀️";

  modeText.textContent = "Light Mode";

}
```

}

}

/* =====================================
QUEST MODAL
===================================== */

function setupQuestModal() {

const modal =
document.getElementById("questModal");

const openButtons = [
document.getElementById("addQuestBtn"),
document.getElementById("quickAddQuest")
];

openButtons.forEach(button => {

```
if (!button) return;


button.addEventListener(
  "click",
  () => {

    modal.classList.add("show");

    document
      .getElementById("questName")
      .focus();

  }
);
```

});

document
.getElementById("closeModal")
.addEventListener(
"click",
() => {

```
    modal.classList.remove("show");

  }
);
```

modal.addEventListener(
"click",
event => {

```
  if (event.target === modal) {

    modal.classList.remove("show");

  }

}
```

);

document
.getElementById("saveQuest")
.addEventListener(
"click",
addQuest
);

}

function addQuest() {

const name =
document
.getElementById("questName")
.value
.trim();

const category =
document
.getElementById("questCategory")
.value;

const xp =
Number(
document
.getElementById("questXp")
.value
);

if (!name) {

```
showToast(
  "Your quest needs a name! 🎯"
);

return;
```

}

const quest = {
id: Date.now(),

```
name,

category,

xp,

completed: false,

createdAt:
  new Date().toISOString()
```

};

state.quests.unshift(quest);

saveState();

document
.getElementById("questName")
.value = "";

document
.getElementById("questModal")
.classList
.remove("show");

updateUI();

showToast(
"New quest added! ⚔️"
);

}

/* =====================================
QUEST FILTERS
===================================== */

function setupQuestFilters() {

document
.querySelectorAll(".filter-btn")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      currentFilter =
        button.dataset.filter;


      document
        .querySelectorAll(".filter-btn")
        .forEach(
          item => item.classList.remove("active")
        );


      button.classList.add("active");


      renderQuestPage();

    }
  );

});
```

}

/* =====================================
COMPLETE QUEST
===================================== */

function toggleQuest(id) {

const quest =
state.quests.find(
item => item.id === id
);

if (!quest) return;

quest.completed =
!quest.completed;

if (quest.completed) {

```
state.xp += quest.xp;

state.gems += Math.ceil(
  quest.xp / 25
);


state.petStats.energy =
  Math.min(
    100,
    state.petStats.energy + 5
  );


state.petStats.mood =
  Math.min(
    100,
    state.petStats.mood + 7
  );


updateStreak();


checkLevelUp();


showToast(
  `Quest complete! +${quest.xp} XP ⚡`
);
```

} else {

```
state.xp =
  Math.max(
    0,
    state.xp - quest.xp
  );


state.gems =
  Math.max(
    0,
    state.gems -
    Math.ceil(quest.xp / 25)
  );
```

}

saveState();

updateUI();

}

function deleteQuest(id) {

state.quests =
state.quests.filter(
quest => quest.id !== id
);

saveState();

updateUI();

showToast(
"Quest removed."
);

}

/* =====================================
LEVEL SYSTEM
===================================== */

function getXpForLevel(level) {
return level * 500;
}

function checkLevelUp() {

let requiredXp =
getXpForLevel(state.level);

let leveledUp = false;

while (
state.xp >= requiredXp
) {

```
state.xp -= requiredXp;

state.level++;

requiredXp =
  getXpForLevel(state.level);

leveledUp = true;
```

}

if (leveledUp) {

```
saveState();

document
  .getElementById("newLevelText")
  .textContent =
  `Level ${state.level}`;


document
  .getElementById("levelUpPopup")
  .classList
  .remove("hidden");
```

}

}

/* =====================================
STREAK
===================================== */

function updateStreak() {

const today =
new Date()
.toISOString()
.split("T")[0];

if (
state.lastCompletedDate === today
) {
return;
}

const yesterday = new Date();

yesterday.setDate(
yesterday.getDate() - 1
);

const yesterdayString =
yesterday
.toISOString()
.split("T")[0];

if (
state.lastCompletedDate === yesterdayString
) {

```
state.streak++;
```

} else {

```
state.streak = 1;
```

}

state.lastCompletedDate = today;

}

/* =====================================
PET ACTIONS
===================================== */

function setupPetActions() {

document
.querySelectorAll("[data-pet-action]")
.forEach(button => {

```
  button.addEventListener(
    "click",
    () => {

      const action =
        button.dataset.petAction;


      if (action === "feed") {

        state.petStats.health =
          Math.min(
            100,
            state.petStats.health + 10
          );


        state.petStats.energy =
          Math.min(
            100,
            state.petStats.energy + 5
          );


        showToast(
          `${state.petName} enjoyed the food! 🍎`
        );

      }


      if (action === "play") {

        state.petStats.mood =
          Math.min(
            100,
            state.petStats.mood + 12
          );


        state.petStats.energy =
          Math.max(
            0,
            state.petStats.energy - 8
          );


        showToast(
          `${state.petName} is having fun! 🎮`
        );

      }


      if (action === "rest") {

        state.petStats.energy =
          Math.min(
            100,
            state.petStats.energy + 20
          );


        showToast(
          `${state.petName} feels refreshed! 😴`
        );

      }


      saveState();

      updateUI();

    }
  );

});
```

}

/* =====================================
RENDER UI
===================================== */

function updateUI() {

updateHero();

renderDashboardQuests();

renderQuestPage();

renderGarden();

renderPet();

renderAchievements();

renderStats();

renderWeekDays();

}

function updateHero() {

setText(
"heroGreeting",
`Ready for today's quest, ${state.heroName}?`
);

setText(
"levelDisplay",
state.level
);

const requiredXp =
getXpForLevel(state.level);

const percentage =
Math.min(
100,
(state.xp / requiredXp) * 100
);

setText(
"xpText",
`${state.xp} / ${requiredXp} XP`
);

setText(
"xpPercent",
`${Math.round(percentage)}%`
);

setWidth(
"xpBar",
percentage
);

setText(
"gemsDisplay",
state.gems
);

setText(
"gardenGems",
state.gems
);

setText(
"streakDisplay",
state.streak
);

setText(
"streakMessage",
state.streak > 0
? `Amazing! Keep your ${state.streak}-day streak alive!`
: "Start your streak today!"
);

document
.getElementById("avatarDisplay")
.textContent =
state.avatar;

document
.getElementById("heroPet")
.textContent =
state.pet;

}

function renderDashboardQuests() {

const container =
document.getElementById(
"dashboardQuestList"
);

const quests =
state.quests.slice(0, 4);

if (!quests.length) {

```
container.innerHTML = `
  <div class="empty-state">
    <p>No quests yet.</p>
    <small>Create your first mission! ⚔️</small>
  </div>
`;

return;
```

}

container.innerHTML =
quests
.map(
quest => `

```
    <div class="quest-item ${
      quest.completed
        ? "completed"
        : ""
    }">

      <button
        class="quest-check"
        onclick="toggleQuest(${quest.id})"
      >
        ${quest.completed ? "✓" : ""}
      </button>

      <div class="quest-info">

        <strong>
          ${escapeHtml(quest.name)}
        </strong>

        <small>
          ${getCategoryIcon(quest.category)}
          ${capitalize(quest.category)}
        </small>

      </div>

      <span class="quest-xp">
        +${quest.xp} XP
      </span>

      <button
        class="delete-quest"
        onclick="deleteQuest(${quest.id})"
      >
        ×
      </button>

    </div>

  `
  )
  .join("");
```

}

function renderQuestPage() {

const container =
document.getElementById(
"questPageList"
);

let quests =
[...state.quests];

if (currentFilter === "active") {

```
quests =
  quests.filter(
    quest => !quest.completed
  );
```

}

if (currentFilter === "completed") {

```
quests =
  quests.filter(
    quest => quest.completed
  );
```

}

if (!quests.length) {

```
container.innerHTML = `
  <div class="empty-garden">

    <span>🎯</span>

    <h3>No quests found</h3>

    <p>
      Create a new quest and begin your adventure!
    </p>

  </div>
`;

return;
```

}

container.innerHTML =
quests
.map(
quest => `

```
    <div class="quest-page-card ${
      quest.completed
        ? "completed"
        : ""
    }">

      <div class="quest-page-top">

        <span class="quest-category">
          ${getCategoryIcon(quest.category)}
          ${capitalize(quest.category)}
        </span>

        <button
          class="delete-quest"
          onclick="deleteQuest(${quest.id})"
        >
          🗑
        </button>

      </div>

      <h3>
        ${escapeHtml(quest.name)}
      </h3>

      <div class="quest-card-footer">

        <span>
          ⚡ ${quest.xp} XP
        </span>

        <button
          class="complete-btn"
          onclick="toggleQuest(${quest.id})"
        >
          ${
            quest.completed
              ? "Completed ✓"
              : "Complete"
          }
        </button>

      </div>

    </div>

  `
  )
  .join("");
```

}

function renderGarden() {

const garden =
document.getElementById(
"gardenGrid"
);

const completed =
state.quests.filter(
quest => quest.completed
).length;

const plants = [
"🌱",
"🌿",
"🌷",
"🌻",
"🌸",
"🌳",
"🍄",
"🌴"
];

const unlocked =
Math.min(
plants.length,
Math.floor(completed / 2)
);

const gardenPlants =
plants.slice(0, unlocked);

const miniGarden =
document.getElementById(
"miniGarden"
);

miniGarden.innerHTML =
gardenPlants.length
? gardenPlants
.slice(-4)
.map(
plant =>
`<span class="garden-plant">${plant}</span>`
)
.join("")
: `<span class="garden-plant">🌱</span>`;

if (!gardenPlants.length) {

```
garden.innerHTML = `
  <div class="empty-garden">

    <span>🌱</span>

    <h3>Your garden is waiting</h3>

    <p>
      Complete 2 quests to grow your first plant!
    </p>

  </div>
`;

return;
```

}

garden.innerHTML =
gardenPlants
.map(
(plant, index) => `

```
    <div class="plant-card">

      <div class="plant-emoji">
        ${plant}
      </div>

      <h3>
        Garden Plant ${index + 1}
      </h3>

      <small>
        Grown through your productivity ✨
      </small>

    </div>

  `
  )
  .join("");
```

}

function renderPet() {

const pet = state.pet;

[
"sidebarPet",
"dashboardPet",
"petBig"
]
.forEach(id => {

```
const element =
  document.getElementById(id);

if (element) {
  element.textContent = pet;
}
```

});

setText(
"sidebarPetName",
state.petName
);

setText(
"sidebarPetLevel",
`Level ${state.level}`
);

setText(
"buddyName",
state.petName
);

setText(
"petName",
state.petName
);

setText(
"petLevel",
`Level ${state.level} Adventurer`
);

const mood =
state.petStats.mood;

let moodText =
"😊 Happy";

if (mood >= 90) {
moodText = "🤩 Amazing";
} else if (mood >= 70) {
moodText = "😊 Happy";
} else if (mood >= 40) {
moodText = "😐 Okay";
} else {
moodText = "😴 Tired";
}

setText(
"petMoodBadge",
moodText
);

setText(
"buddyMood",
moodText
);

const energy =
state.petStats.energy;

const health =
state.petStats.health;

setText(
"energyValue",
energy
);

setText(
"healthValue",
health
);

setText(
"moodValue",
mood
);

setWidth(
"energyProgress",
energy
);

setWidth(
"healthProgress",
health
);

setWidth(
"moodProgress",
mood
);

setWidth(
"energyBar",
energy
);

}

function renderAchievements() {

const completed =
state.quests.filter(
quest => quest.completed
).length;

const achievements = [

```
{
  icon: "⚔️",
  title: "First Steps",
  description: "Complete your first quest.",
  unlocked: completed >= 1
},

{
  icon: "🔥",
  title: "On Fire",
  description: "Reach a 3-day streak.",
  unlocked: state.streak >= 3
},

{
  icon: "🌱",
  title: "Green Thumb",
  description: "Grow your first garden plant.",
  unlocked: completed >= 2
},

{
  icon: "⚡",
  title: "Power Player",
  description: "Earn 500 total XP.",
  unlocked: getTotalEarnedXp() >= 500
},

{
  icon: "💎",
  title: "Treasure Hunter",
  description: "Collect 50 gems.",
  unlocked: state.gems >= 50
},

{
  icon: "🏆",
  title: "Quest Master",
  description: "Complete 10 quests.",
  unlocked: completed >= 10
}
```

];

const container =
document.getElementById(
"achievementGrid"
);

container.innerHTML =
achievements
.map(
achievement => `

```
    <div class="achievement-card ${
      achievement.unlocked
        ? "unlocked"
        : "locked"
    }">

      <div class="achievement-icon">
        ${achievement.unlocked
          ? achievement.icon
          : "🔒"
        }
      </div>

      <h3>
        ${achievement.title}
      </h3>

      <p>
        ${achievement.description}
      </p>

    </div>

  `
  )
  .join("");
```

}

function renderStats() {

const total =
state.quests.length;

const completed =
state.quests.filter(
quest => quest.completed
).length;

setText(
"totalQuestsStat",
total
);

setText(
"completedQuestsStat",
completed
);

setText(
"totalXpStat",
getTotalEarnedXp()
);

setText(
"streakStat",
state.streak
);

}

function renderWeekDays() {

const container =
document.getElementById(
"weekDays"
);

if (!container) return;

const days = [
"M",
"T",
"W",
"T",
"F",
"S",
"S"
];

const today =
new Date().getDay();

const mondayIndex =
today === 0
? 6
: today - 1;

container.innerHTML =
days
.map(
(day, index) => `

```
    <div class="day ${
      state.streak > index &&
      index <= mondayIndex
        ? "active"
        : ""
    }">

      ${day}

    </div>

  `
  )
  .join("");
```

}

/* =====================================
QUOTES
===================================== */

const quotes = [

{
text:
"Success is the sum of small efforts repeated every day.",
author:
"Robert Collier"
},

{
text:
"The secret of getting ahead is getting started.",
author:
"Mark Twain"
},

{
text:
"Great things are done by a series of small things brought together.",
author:
"Vincent van Gogh"
},

{
text:
"Focus on being productive instead of busy.",
author:
"Tim Ferriss"
},

{
text:
"Your future is created by what you do today.",
author:
"Robert Kiyosaki"
}

];

function setupQuoteRefresh() {

const button =
document.querySelector(
".refresh-quote"
);

button.addEventListener(
"click",
() => {

```
  const quote =
    quotes[
      Math.floor(
        Math.random() * quotes.length
      )
    ];


  setText(
    "quoteText",
    `"${quote.text}"`
  );


  setText(
    "quoteAuthor",
    `— ${quote.author}`
  );


  showToast(
    "New inspiration unlocked ✨"
  );

}
```

);

}

/* =====================================
LOGOUT
===================================== */

function setupLogout() {

document
.getElementById("logoutBtn")
.addEventListener(
"click",
() => {

```
    if (
      confirm(
        "Are you sure you want to logout?"
      )
    ) {

      state.username = "";

      saveState();

      showAuth();

      showToast(
        "See you soon, Hero! 👋"
      );

    }

  }
);
```

document
.getElementById("closeLevelUp")
.addEventListener(
"click",
() => {

```
    document
      .getElementById("levelUpPopup")
      .classList
      .add("hidden");

  }
);
```

}

/* =====================================
HELPERS
===================================== */

function getCategoryIcon(category) {

const icons = {
coding: "💻",
learning: "📚",
health: "❤️",
mindfulness: "🧘",
other: "⭐"
};

return icons[category] || "⭐";

}

function capitalize(text) {

return (
text.charAt(0).toUpperCase() +
text.slice(1)
);

}

function getTotalEarnedXp() {

return state.quests
.filter(
quest => quest.completed
)
.reduce(
(total, quest) =>
total + quest.xp,
0
);

}

function setText(id, value) {

const element =
document.getElementById(id);

if (element) {
element.textContent = value;
}

}

function setWidth(id, value) {

const element =
document.getElementById(id);

if (element) {
element.style.width = `${value}%`;
}

}

function escapeHtml(text) {

const div =
document.createElement("div");

div.textContent = text;

return div.innerHTML;

}

/* =====================================
TOAST
===================================== */

let toastTimer;

function showToast(message) {

const toast =
document.getElementById("toast");

toast.textContent = message;

toast.classList.add("show");

clearTimeout(toastTimer);

toastTimer =
setTimeout(
() => {

```
    toast.classList.remove("show");

  },
  3000
);
```

}
