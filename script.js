// ═══════════════════════════════════════════════════════
// TASKQUEST - JAVASCRIPT
// ═══════════════════════════════════════════════════════

const $ = id => document.getElementById(id);
const $$ = selector => document.querySelectorAll(selector);

// ── STATE ──
let state = {
  user: null,
  quests: [],
  plants: [],
  reminders: [],
  achievements: [],
  xp: 0,
  gems: 0,
  streak: 0,
  pet: {
    emoji: "🐼",
    name: "Peppy",
    level: 1,
    energy: 80,
    health: 85,
    mood: 90,
    hunger: 60
  }
};

let selectedAvatar = "👨‍💻";
let selectedGoals = ["coding"];
let selectedPet = {
  emoji: "🐼",
  name: "Peppy"
};

let currentQuestFilter = "all";
let currentCategoryFilter = "all";


// ═══════════════════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════════════════

function saveState() {
  localStorage.setItem("taskQuestState", JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem("taskQuestState");

  if (saved) {
    try {
      state = JSON.parse(saved);
    } catch (error) {
      console.error("Could not load saved data:", error);
    }
  }
}


// ═══════════════════════════════════════════════════════
// AUTHENTICATION
// ═══════════════════════════════════════════════════════

$("goSignup")?.addEventListener("click", () => {
  $("loginCard").style.display = "none";
  $("signupCard").style.display = "block";
});

$("goLogin")?.addEventListener("click", () => {
  $("signupCard").style.display = "none";
  $("loginCard").style.display = "block";
});

$("signupBtn")?.addEventListener("click", () => {
  const username = $("su-user").value.trim();
  const password = $("su-pass").value.trim();

  if (!username || !password) {
    showToast("Please enter username and password", "warn");
    return;
  }

  if (password.length < 4) {
    showToast("Password must be at least 4 characters", "warn");
    return;
  }

  localStorage.setItem(
    "taskQuestAccount",
    JSON.stringify({
      username,
      password
    })
  );

  state.user = {
    username
  };

  saveState();

  $("authScreen").style.display = "none";
  $("obScreen").classList.add("show");

  showToast("Account created successfully! 🎉");
});

$("loginBtn")?.addEventListener("click", () => {
  const username = $("li-user").value.trim();
  const password = $("li-pass").value.trim();

  const account = JSON.parse(
    localStorage.getItem("taskQuestAccount") || "null"
  );

  if (!account) {
    showToast("No account found. Please sign up first.", "warn");
    return;
  }

  if (
    account.username !== username ||
    account.password !== password
  ) {
    showToast("Invalid username or password", "warn");
    return;
  }

  loadState();

  $("authScreen").style.display = "none";
  $("appScreen").classList.add("show");

  initializeApp();

  showToast(`Welcome back, ${username}! 👋`);
});


// ═══════════════════════════════════════════════════════
// ONBOARDING
// ═══════════════════════════════════════════════════════

function showOnboardingStep(step) {
  $$(".ob-step").forEach(item => {
    item.classList.remove("active");
  });

  $(`obs${step}`)?.classList.add("active");
}

$("obNext1")?.addEventListener("click", () => {
  const name = $("ob-name").value.trim();
  const role = $("ob-role").value.trim();
  const city = $("ob-city").value.trim();
  const bio = $("ob-bio").value.trim();

  if (!name) {
    showToast("Please enter your name", "warn");
    return;
  }

  state.user = {
    ...state.user,
    name,
    role,
    city,
    bio,
    avatar: selectedAvatar,
    goals: selectedGoals
  };

  showOnboardingStep(2);
});

$$(".ob-av").forEach(item => {
  item.addEventListener("click", () => {
    $$(".ob-av").forEach(av => av.classList.remove("sel"));

    item.classList.add("sel");

    selectedAvatar = item.dataset.av;
  });
});

$("obNext2")?.addEventListener("click", () => {
  showOnboardingStep(3);
});

$("obBack2")?.addEventListener("click", () => {
  showOnboardingStep(1);
});

$$(".ob-goal").forEach(item => {
  item.addEventListener("click", () => {
    const goal = item.dataset.g;

    item.classList.toggle("sel");

    if (selectedGoals.includes(goal)) {
      selectedGoals = selectedGoals.filter(g => g !== goal);
    } else {
      selectedGoals.push(goal);
    }
  });
});

$("obNext3")?.addEventListener("click", () => {
  if (!selectedGoals.length) {
    showToast("Please select at least one goal", "warn");
    return;
  }

  showOnboardingStep(4);
});

$("obBack3")?.addEventListener("click", () => {
  showOnboardingStep(2);
});

$$(".ob-pet").forEach(item => {
  item.addEventListener("click", () => {
    $$(".ob-pet").forEach(pet => {
      pet.classList.remove("sel");
    });

    item.classList.add("sel");

    selectedPet = {
      emoji: item.dataset.pet,
      name: item.dataset.pn
    };
  });
});

$("obNext4")?.addEventListener("click", () => {
  state.user.avatar = selectedAvatar;
  state.user.goals = selectedGoals;

  state.pet.emoji = selectedPet.emoji;
  state.pet.name = selectedPet.name;

  $("splashPet").textContent = selectedPet.emoji;
  $("splashTitle").textContent = `You're all set, ${state.user.name}!`;
  $("splashSub").textContent =
    "Welcome to TaskQuest. Your journey starts now!";

  showOnboardingStep(5);
});

$("obBack4")?.addEventListener("click", () => {
  showOnboardingStep(3);
});

$("obFinish")?.addEventListener("click", () => {
  createDefaultData();

  saveState();

  $("obScreen").classList.remove("show");
  $("appScreen").classList.add("show");

  initializeApp();

  showToast("Your quest begins now! ⚡");
});


// ═══════════════════════════════════════════════════════
// DEFAULT DATA
// ═══════════════════════════════════════════════════════

function createDefaultData() {
  if (!state.quests.length) {
    state.quests = [
      {
        id: Date.now() + 1,
        name: "Practice coding for 30 minutes",
        category: "coding",
        xp: 100,
        done: false
      },
      {
        id: Date.now() + 2,
        name: "Learn something new",
        category: "learning",
        xp: 75,
        done: false
      },
      {
        id: Date.now() + 3,
        name: "Take a short walk",
        category: "health",
        xp: 50,
        done: false
      }
    ];
  }

  if (!state.plants.length) {
    state.plants = [
      {
        id: 1,
        name: "Coding",
        emoji: "🌱",
        level: 1,
        watered: 0
      },
      {
        id: 2,
        name: "Learning",
        emoji: "🌿",
        level: 1,
        watered: 0
      },
      {
        id: 3,
        name: "Health",
        emoji: "🌵",
        level: 1,
        watered: 0
      }
    ];
  }

  if (!state.reminders.length) {
    state.reminders = [
      {
        id: 1,
        text: "Complete today's quests",
        color: "#7c3aed"
      },
      {
        id: 2,
        text: "Water your garden",
        color: "#22c55e"
      }
    ];
  }
}


// ═══════════════════════════════════════════════════════
// APP INITIALIZATION
// ═══════════════════════════════════════════════════════

function initializeApp() {
  createDefaultData();

  updateUserInterface();
  renderQuests();
  renderGarden();
  renderReminders();
  renderAchievements();
  renderStats();
  updatePet();
  updateStreak();

  saveState();
}


// ═══════════════════════════════════════════════════════
// USER INTERFACE
// ═══════════════════════════════════════════════════════

function updateUserInterface() {
  if (!state.user) return;

  const hour = new Date().getHours();

  let greeting = "Good Morning";

  if (hour >= 12 && hour < 18) {
    greeting = "Good Afternoon";
  }

  if (hour >= 18) {
    greeting = "Good Evening";
  }

  $("homeGreet").textContent =
    `${greeting}, ${state.user.name || state.user.username}! 👋`;

  $("avatarBtn").textContent =
    state.user.avatar || "👨‍💻";

  $("heroRole").textContent =
    state.user.role || "Beginner";

  $("sbPetName").textContent = state.pet.name;
  $("sbPetEmoji").textContent = state.pet.emoji;
}


// ═══════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════

$$(".ni").forEach(item => {
  item.addEventListener("click", () => {
    openPage(item.dataset.page);
  });
});

$$(".bni").forEach(item => {
  item.addEventListener("click", () => {
    const page = item.dataset.page;

    if (page) {
      openPage(page);
    }
  });
});

function openPage(pageName) {
  $$(".page").forEach(page => {
    page.classList.remove("active");
  });

  $(`#page-${pageName}`)?.classList.add("active");

  $$(".ni").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.page === pageName
    );
  });

  $$(".bni").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.page === pageName
    );
  });

  if (pageName === "quests") {
    renderQuests();
  }

  if (pageName === "garden") {
    renderGarden();
  }

  if (pageName === "pet") {
    updatePet();
  }

  if (pageName === "stats") {
    renderStats();
  }

  if (pageName === "achievements") {
    renderAchievements();
  }
}


// ═══════════════════════════════════════════════════════
// QUESTS
// ═══════════════════════════════════════════════════════

function getCategoryIcon(category) {
  const icons = {
    coding: "💻",
    learning: "📚",
    health: "❤️",
    mindfulness: "🧘",
    other: "⭐"
  };

  return icons[category] || "🎯";
}

function renderQuestItem(quest) {
  return `
    <div class="quest ${quest.done ? "done" : ""}">
      <div class="qi purple">
        ${getCategoryIcon(quest.category)}
      </div>

      <div style="flex:1">
        <div class="qname">${escapeHTML(quest.name)}</div>
        <div class="qsub">
          ${quest.category}
        </div>
      </div>

      <div class="qxp">
        +${quest.xp} XP
      </div>

      <div
        class="qchk ${quest.done ? "done" : ""}"
        onclick="toggleQuest(${quest.id})"
      ></div>
    </div>
  `;
}

function renderQuests() {
  let quests = [...state.quests];

  if (currentQuestFilter === "active") {
    quests = quests.filter(q => !q.done);
  }

  if (currentQuestFilter === "done") {
    quests = quests.filter(q => q.done);
  }

  if (currentCategoryFilter !== "all") {
    quests = quests.filter(
      q => q.category === currentCategoryFilter
    );
  }

  const html = quests.length
    ? quests.map(renderQuestItem).join("")
    : `<div style="padding:20px;text-align:center;color:var(--tm)">
        No quests found.
      </div>`;

  if ($("questList")) {
    $("questList").innerHTML = state.quests
      .slice(0, 5)
      .map(renderQuestItem)
      .join("");
  }

  if ($("questPageList")) {
    $("questPageList").innerHTML = html;
  }

  const done = state.quests.filter(q => q.done).length;
  const total = state.quests.length;

  if ($("questBadge")) {
    $("questBadge").textContent =
      `${done}/${total} Done`;
  }

  if ($("qPageBdg")) {
    $("qPageBdg").textContent =
      `${done}/${total}`;
  }

  updateXP();
  renderQuestStats();
}

window.toggleQuest = function (id) {
  const quest = state.quests.find(q => q.id === id);

  if (!quest) return;

  quest.done = !quest.done;

  if (quest.done) {
    state.xp += Number(quest.xp);
    state.gems += 5;
    state.pet.energy = Math.min(
      100,
      state.pet.energy + 5
    );

    showToast(
      `Quest completed! +${quest.xp} XP ⚡`
    );
  } else {
    state.xp = Math.max(
      0,
      state.xp - Number(quest.xp)
    );

    state.gems = Math.max(
      0,
      state.gems - 5
    );
  }

  saveState();

  renderQuests();
  updatePet();
  updateStreak();
};

function renderQuestStats() {
  const total = state.quests.length;

  const done = state.quests.filter(
    q => q.done
  ).length;

  const earnedXP = state.quests
    .filter(q => q.done)
    .reduce(
      (sum, q) => sum + Number(q.xp),
      0
    );

  const percent = total
    ? Math.round((done / total) * 100)
    : 0;

  if ($("qs-total")) {
    $("qs-total").textContent = total;
  }

  if ($("qs-done")) {
    $("qs-done").textContent = done;
  }

  if ($("qs-xp")) {
    $("qs-xp").textContent = earnedXP;
  }

  if ($("qs-pct")) {
    $("qs-pct").textContent = `${percent}%`;
  }
}


// ═══════════════════════════════════════════════════════
// QUEST FILTERS
// ═══════════════════════════════════════════════════════

$$("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentQuestFilter = button.dataset.filter;

    $$("[data-filter]").forEach(item => {
      item.style.background = "";
      item.style.color = "";
      item.style.borderColor = "";
    });

    button.style.background = "var(--p)";
    button.style.color = "#fff";
    button.style.borderColor = "var(--p)";

    renderQuests();
  });
});

$$("[data-cat]").forEach(button => {
  button.addEventListener("click", () => {
    currentCategoryFilter = button.dataset.cat;

    $$("[data-cat]").forEach(item => {
      item.style.background = "";
      item.style.color = "";
      item.style.borderColor = "";
    });

    button.style.background =
      "rgba(124,58,237,.2)";

    button.style.color = "var(--pl)";
    button.style.borderColor = "var(--pl)";

    renderQuests();
  });
});


// ═══════════════════════════════════════════════════════
// ADD QUEST
// ═══════════════════════════════════════════════════════

function openQuestModal() {
  $("questModal")?.classList.add("open");
}

function closeQuestModal() {
  $("questModal")?.classList.remove("open");
}

$("addQuestBtnHome")?.addEventListener(
  "click",
  openQuestModal
);

$("addQuestBtnPage")?.addEventListener(
  "click",
  openQuestModal
);

$("addQuestBtnPage2")?.addEventListener(
  "click",
  openQuestModal
);

$("saveQuestBtn")?.addEventListener("click", () => {
  const name = $("questName").value.trim();

  const category = $("questCategory").value;

  const xp = Number(
    $("questXP").value
  ) || 50;

  if (!name) {
    showToast(
      "Please enter a quest name",
      "warn"
    );

    return;
  }

  state.quests.push({
    id: Date.now(),
    name,
    category,
    xp,
    done: false
  });

  $("questName").value = "";

  saveState();

  closeQuestModal();

  renderQuests();

  showToast("New quest added! 🎯");
});


// ═══════════════════════════════════════════════════════
// XP AND LEVEL SYSTEM
// ═══════════════════════════════════════════════════════

function getLevel() {
  return Math.floor(state.xp / 1000) + 1;
}

function updateXP() {
  const level = getLevel();

  const currentXP = state.xp % 1000;

  const percent =
    Math.min(100, currentXP / 10);

  if ($("heroLvl")) {
    $("heroLvl").textContent = level;
  }

  if ($("xpLvl")) {
    $("xpLvl").textContent = level;
  }

  if ($("heroXpLbl")) {
    $("heroXpLbl").textContent =
      `${currentXP} / 1000 XP`;
  }

  if ($("xpVals")) {
    $("xpVals").textContent =
      `${currentXP}/1000 XP`;
  }

  if ($("xpPct")) {
    $("xpPct").textContent =
      `${Math.round(percent)}%`;
  }

  if ($("heroXpBar")) {
    $("heroXpBar").style.width =
      `${percent}%`;
  }

  if ($("xpCircle")) {
    const circumference = 263.9;

    const offset =
      circumference -
      (percent / 100) * circumference;

    $("xpCircle").style.strokeDashoffset =
      offset;
  }

  if ($("xpMsg")) {
    $("xpMsg").textContent =
      percent >= 100
        ? "Level up! 🚀"
        : `${1000 - currentXP} XP to next level`;
  }

  if ($("gemsVal")) {
    $("gemsVal").textContent = state.gems;
  }

  if ($("gardenGems")) {
    $("gardenGems").textContent = state.gems;
  }

  if ($("petGems")) {
    $("petGems").textContent = state.gems;
  }

  const oldLevel =
    Number($("heroLvl")?.dataset.previous || 1);

  if (level > oldLevel) {
    showLevelUp(level);
  }

  if ($("heroLvl")) {
    $("heroLvl").dataset.previous = level;
  }
}


// ═══════════════════════════════════════════════════════
// GARDEN
// ═══════════════════════════════════════════════════════

function renderGarden() {
  const total = state.plants.length;

  const watered = state.plants.reduce(
    (sum, plant) =>
      sum + Number(plant.watered || 0),
    0
  );

  const bloomed = state.plants.filter(
    plant => plant.level >= 5
  ).length;

  if ($("g-total")) {
    $("g-total").textContent = total;
  }

  if ($("g-watered")) {
    $("g-watered").textContent = watered;
  }

  if ($("g-bloomed")) {
    $("g-bloomed").textContent = bloomed;
  }

  const gardenHTML = state.plants
    .map(plant => `
      <div class="plant-card">
        <div class="plvl">
          Lv. ${plant.level}
        </div>

        <div style="font-size:3rem">
          ${plant.emoji}
        </div>

        <div style="font-weight:800;margin-top:5px">
          ${escapeHTML(plant.name)}
        </div>

        <div style="font-size:.65rem;color:var(--tm)">
          Watered ${plant.watered} times
        </div>

        <button
          class="wbtn"
          onclick="waterPlant(${plant.id})"
        >
          💧 Water
        </button>
      </div>
    `)
    .join("");

  if ($("gardenBig")) {
    $("gardenBig").innerHTML = gardenHTML;
  }

  if ($("homeGarden")) {
    $("homeGarden").innerHTML = state.plants
      .slice(0, 4)
      .map(plant => `
        <div class="plant-mini">
          <div style="font-size:2rem">
            ${plant.emoji}
          </div>

          <div style="font-size:.68rem;font-weight:700">
            ${escapeHTML(plant.name)}
          </div>

          <div style="font-size:.56rem;color:var(--pl)">
            Lv. ${plant.level}
          </div>
        </div>
      `)
      .join("");
  }
}

window.waterPlant = function (id) {
  const plant = state.plants.find(
    plant => plant.id === id
  );

  if (!plant) return;

  plant.watered =
    Number(plant.watered || 0) + 1;

  if (plant.watered % 3 === 0) {
    plant.level += 1;

    state.gems += 2;

    showToast(
      `${plant.name} leveled up! 🌱`
    );
  } else {
    showToast(
      `You watered ${plant.name}! 💧`
    );
  }

  saveState();

  renderGarden();
  updateXP();
};


// ═══════════════════════════════════════════════════════
// PET SYSTEM
// ═══════════════════════════════════════════════════════

function updatePet() {
  const pet = state.pet;

  const level = Math.floor(
    state.xp / 500
  ) + 1;

  pet.level = level;

  $("sbPetName") &&
    ($("sbPetName").textContent =
      pet.name);

  $("sbPetLvl") &&
    ($("sbPetLvl").textContent =
      `Level ${level}`);

  $("sbPetEmoji") &&
    ($("sbPetEmoji").textContent =
      pet.emoji);

  $("petBigEmoji") &&
    ($("petBigEmoji").textContent =
      pet.emoji);

  $("petBadge") &&
    ($("petBadge").textContent =
      `${pet.name} the Buddy`);

  $("petLvlTxt") &&
    ($("petLvlTxt").textContent =
      `Level ${level}`);

  $("sbEnergy") &&
    ($("sbEnergy").textContent =
      `${pet.energy}/100`);

  $("sbEnergyBar") &&
    ($("sbEnergyBar").style.width =
      `${pet.energy}%`);

  $("petEnTxt") &&
    ($("petEnTxt").textContent =
      pet.energy);

  $("petEnVal") &&
    ($("petEnVal").textContent =
      pet.energy);

  $("petEnBar") &&
    ($("petEnBar").style.width =
      `${pet.energy}%`);

  $("petHpVal") &&
    ($("petHpVal").textContent =
      pet.health);

  $("petHpBar") &&
    ($("petHpBar").style.width =
      `${pet.health}%`);

  $("petMdVal") &&
    ($("petMdVal").textContent =
      pet.mood);

  $("petMdBar") &&
    ($("petMdBar").style.width =
      `${pet.mood}%`);

  $("petFdVal") &&
    ($("petFdVal").textContent =
      pet.hunger);

  $("petFdBar") &&
    ($("petFdBar").style.width =
      `${pet.hunger}%`);

  let mood = "😊 Happy";

  if (pet.mood < 40) {
    mood = "😢 Sad";
  } else if (pet.mood < 70) {
    mood = "😐 Okay";
  }

  $("petMoodBadge") &&
    ($("petMoodBadge").textContent = mood);
}

function petAction(type) {
  const pet = state.pet;

  switch (type) {
    case "feed":
      pet.hunger = Math.min(
        100,
        pet.hunger + 15
      );

      pet.health = Math.min(
        100,
        pet.health + 5
      );

      break;

    case "play":
      pet.mood = Math.min(
        100,
        pet.mood + 15
      );

      pet.energy = Math.max(
        0,
        pet.energy - 10
      );

      break;

    case "rest":
      pet.energy = Math.min(
        100,
        pet.energy + 20
      );

      break;
  }

  saveState();

  updatePet();

  showToast(
    `${state.pet.name} feels better! 🐾`
  );
}

$("pa-feed")?.addEventListener(
  "click",
  () => petAction("feed")
);

$("pa-play")?.addEventListener(
  "click",
  () => petAction("play")
);

$("pa-rest")?.addEventListener(
  "click",
  () => petAction("rest")
);

$("giveBtn")?.addEventListener("click", () => {
  state.pet.energy = Math.min(
    100,
    state.pet.energy + 10
  );

  state.pet.mood = Math.min(
    100,
    state.pet.mood + 5
  );

  saveState();

  updatePet();

  showToast(
    `You gave ${state.pet.name} some love! 💜`
  );
});


// ═══════════════════════════════════════════════════════
// REMINDERS
// ═══════════════════════════════════════════════════════

function renderReminders() {
  if (!$("reminderList")) return;

  if (!state.reminders.length) {
    $("reminderList").innerHTML =
      `<div style="padding:15px;color:var(--tm);font-size:.75rem">
        No reminders yet.
      </div>`;

    return;
  }

  $("reminderList").innerHTML =
    state.reminders
      .map(reminder => `
        <div class="reminder">
          <div
            class="rdot"
            style="background:${reminder.color}"
          ></div>

          <div style="flex:1;font-size:.75rem;font-weight:700">
            ${escapeHTML(reminder.text)}
          </div>

          <div
            style="cursor:pointer;color:var(--rd)"
            onclick="deleteReminder(${reminder.id})"
          >
            ×
          </div>
        </div>
      `)
      .join("");
}

window.deleteReminder = function (id) {
  state.reminders =
    state.reminders.filter(
      reminder => reminder.id !== id
    );

  saveState();

  renderReminders();

  showToast("Reminder removed");
};


// ═══════════════════════════════════════════════════════
// STREAK
// ═══════════════════════════════════════════════════════

function updateStreak() {
  const doneToday = state.quests.some(
    quest => quest.done
  );

  if (doneToday) {
    state.streak = Math.max(
      state.streak,
      1
    );
  }

  $("streakVal") &&
    ($("streakVal").textContent =
      state.streak);

  $("streakDays") &&
    ($("streakDays").textContent =
      `${state.streak} Days`);

  $("streakSub") &&
    ($("streakSub").textContent =
      state.streak
        ? "Keep it going! 🔥"
        : "Start your streak today!");

  if ($("daysRow")) {
    const days = [
      "M",
      "T",
      "W",
      "T",
      "F",
      "S",
      "S"
    ];

    $("daysRow").innerHTML =
      days
        .map((day, index) => `
          <div class="day-dot">
            <div class="dot ${
              index < state.streak
                ? "done"
                : ""
            }">
              ${
                index < state.streak
                  ? "✓"
                  : day
              }
            </div>
          </div>
        `)
        .join("");
  }
}


// ═══════════════════════════════════════════════════════
// ACHIEVEMENTS
// ═══════════════════════════════════════════════════════

function renderAchievements() {
  const achievements = [
    {
      icon: "🌟",
      name: "First Quest",
      unlocked:
        state.quests.some(q => q.done)
    },
    {
      icon: "🔥",
      name: "On Fire",
      unlocked: state.streak >= 3
    },
    {
      icon: "⚡",
      name: "XP Hunter",
      unlocked: state.xp >= 500
    },
    {
      icon: "🌱",
      name: "Gardener",
      unlocked:
        state.plants.some(
          plant => plant.level >= 2
        )
    },
    {
      icon: "💎",
      name: "Gem Collector",
      unlocked: state.gems >= 20
    }
  ];

  const unlocked =
    achievements.filter(
      achievement => achievement.unlocked
    ).length;

  if ($("homeAchGrid")) {
    $("homeAchGrid").innerHTML =
      achievements
        .slice(0, 5)
        .map(achievement => `
          <div class="
            ach-icon
            ach-purple
            ${
              achievement.unlocked
                ? ""
                : "locked"
            }
          ">
            ${achievement.icon}

            <div class="ach-tip">
              ${achievement.name}
            </div>
          </div>
        `)
        .join("");
  }

  if ($("achLbl")) {
    $("achLbl").textContent =
      `${unlocked}/${achievements.length} Unlocked`;
  }

  if ($("achBar")) {
    $("achBar").style.width =
      `${
        (unlocked / achievements.length) *
        100
      }%`;
  }
}


// ═══════════════════════════════════════════════════════
// STATS
// ═══════════════════════════════════════════════════════

function renderStats() {
  const total = state.quests.length;

  const completed =
    state.quests.filter(
      quest => quest.done
    ).length;

  const completion =
    total
      ? Math.round(
          (completed / total) * 100
        )
      : 0;

  // Add your stats page rendering here if needed.
  console.log({
    total,
    completed,
    completion,
    xp: state.xp,
    gems: state.gems
  });
}


// ═══════════════════════════════════════════════════════
// MOTIVATIONAL QUOTES
// ═══════════════════════════════════════════════════════

const quotes = [
  {
    text: "Success is the sum of small efforts repeated every day.",
    author: "Robert Collier"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    text: "Great things are done by a series of small things.",
    author: "Vincent van Gogh"
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  }
];

function showRandomQuote() {
  const quote =
    quotes[
      Math.floor(
        Math.random() * quotes.length
      )
    ];

  if ($("motiQ")) {
    $("motiQ").textContent =
      `"${quote.text}"`;
  }

  if ($("motiA")) {
    $("motiA").textContent =
      `— ${quote.author}`;
  }
}

$("motiCard")?.addEventListener(
  "click",
  showRandomQuote
);


// ═══════════════════════════════════════════════════════
// LEVEL UP
// ═══════════════════════════════════════════════════════

function showLevelUp(level) {
  $("levelUpText") &&
    ($("levelUpText").textContent =
      `You reached Level ${level}!`);

  $("lvlup")?.classList.add("show");
}

$("closeLevelUp")?.addEventListener(
  "click",
  () => {
    $("lvlup")?.classList.remove("show");
  }
);


// ═══════════════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════════════

let toastTimer;

function showToast(
  message,
  type = ""
) {
  const toast = $("toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;

  toast.className =
    `toast show ${type}`;

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}


// ═══════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════

function escapeHTML(value) {
  const div =
    document.createElement("div");

  div.textContent = value;

  return div.innerHTML;
}


// ═══════════════════════════════════════════════════════
// LOGOUT
// ═══════════════════════════════════════════════════════

$("logoutBtn")?.addEventListener(
  "click",
  () => {
    state.user = null;

    saveState();

    $("appScreen").classList.remove("show");

    $("authScreen").style.display = "flex";

    $("li-user").value = "";
    $("li-pass").value = "";

    showToast("Logged out successfully 👋");
  }
);


// ═══════════════════════════════════════════════════════
// START APPLICATION
// ═══════════════════════════════════════════════════════

document.addEventListener(
  "DOMContentLoaded",
  () => {
    loadState();

    showRandomQuote();

    const account = JSON.parse(
      localStorage.getItem(
        "taskQuestAccount"
      ) || "null"
    );

    if (
      account &&
      state.user
    ) {
      $("authScreen").style.display =
        "none";

      $("appScreen").classList.add(
        "show"
      );

      initializeApp();
    }
  }
);
