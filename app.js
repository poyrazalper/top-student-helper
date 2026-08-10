const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const passwordInput = document.getElementById("signupPassword");
const passwordTips = document.querySelectorAll("#passwordTips li");
const goalForm = document.getElementById("goalForm");
const goalSummary = document.getElementById("goalSummary");
const goalFields = goalSummary.querySelectorAll("[data-field]");
const trackerForm = document.getElementById("trackerForm");
const scoreList = document.getElementById("scoreList");
const mockForm = document.getElementById("mockForm");
const mockList = document.getElementById("mockList");
const activityForm = document.getElementById("activityForm");
const activityList = document.getElementById("activityList");
const documentSubmit = document.getElementById("documentSubmit");
const documentStatus = document.getElementById("documentStatus");
const yearSpan = document.getElementById("year");

const passwordRules = {
  length: (value) => value.length >= 8,
  uppercase: (value) => /[A-Z]/.test(value),
  number: (value) => /\d/.test(value),
  special: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value),
};

function toggleForms(target) {
  if (target === "login") {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  }
}

loginTab.addEventListener("click", () => toggleForms("login"));
signupTab.addEventListener("click", () => toggleForms("signup"));

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;
  passwordTips.forEach((tip) => {
    const rule = tip.getAttribute("data-rule");
    const valid = passwordRules[rule](value);
    tip.classList.toggle("valid", valid);
  });
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Logged in successfully. Welcome back!");
  loginForm.reset();
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = passwordInput.value;
  const allValid = Object.entries(passwordRules).every(([rule, check]) => {
    const valid = check(value);
    const tip = document.querySelector(`#passwordTips li[data-rule="${rule}"]`);
    tip.classList.toggle("valid", valid);
    return valid;
  });

  if (!allValid) {
    alert("Please create a stronger password before signing up.");
    return;
  }

  alert("Account created! You can now log in.");
  signupForm.reset();
  passwordTips.forEach((tip) => tip.classList.remove("valid"));
  toggleForms("login");
});

function updateGoalSummary(university, target, current) {
  goalSummary.classList.remove("hidden");
  goalFields.forEach((field) => {
    const key = field.getAttribute("data-field");
    if (key === "university") field.textContent = university;
    if (key === "target") field.textContent = target;
    if (key === "current") field.textContent = current;
    if (key === "progress") {
      const difference = target - current;
      if (difference <= 0) {
        field.textContent = "You have reached your SAT target. Maintain your momentum!";
        field.classList.add("success");
      } else {
        field.textContent = `You need ${difference} more points to reach your goal.`;
        field.classList.remove("success");
      }
    }
  });
}

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const university = document.getElementById("targetUniversity").value.trim();
  const target = Number(document.getElementById("targetSat").value);
  const current = Number(document.getElementById("currentSat").value);

  if (!university) {
    alert("Please enter your target university.");
    return;
  }

  if (current > target) {
    alert("Great job! Your current score already meets the target.");
  }

  updateGoalSummary(university, target, current);
  goalForm.reset();
});

function createScoreCard(date, score) {
  const card = document.createElement("div");
  card.className = "score-card";
  const formattedDate = new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  card.innerHTML = `
    <div class="tag">${formattedDate}</div>
    <strong>${score}</strong>
    <p>${score >= 1500 ? "Excellent progress!" : score >= 1400 ? "Keep pushing to close the gap." : "Focus on consistent practice."}</p>
  `;
  return card;
}

trackerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = document.getElementById("scoreDate").value;
  const score = Number(document.getElementById("scoreValue").value);

  if (!date || Number.isNaN(score)) {
    alert("Please provide a valid date and score.");
    return;
  }

  scoreList.prepend(createScoreCard(date, score));
  trackerForm.reset();
});

mockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("mockTitle").value.trim();
  const date = document.getElementById("mockDate").value;

  if (!title || !date) {
    alert("Add a test name and date to schedule a mock exam.");
    return;
  }

  const item = document.createElement("li");
  const formattedDate = new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  item.innerHTML = `
    <span>${title}</span>
    <span class="tag">${formattedDate}</span>
  `;
  mockList.prepend(item);
  mockForm.reset();
});

activityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const activity = document.getElementById("activityName").value.trim();
  const impact = document.getElementById("activityImpact").value.trim();

  if (!activity || !impact) {
    alert("Please describe the activity and your role.");
    return;
  }

  const item = document.createElement("li");
  item.innerHTML = `
    <span>${activity}</span>
    <span class="tag">${impact}</span>
  `;
  activityList.prepend(item);
  activityForm.reset();
});

documentSubmit.addEventListener("click", () => {
  documentStatus.classList.remove("hidden");
  documentStatus.textContent = "Your documents are queued for review.";
  setTimeout(() => {
    documentStatus.textContent = "A mentor will send feedback within 48 hours.";
  }, 2000);
});

yearSpan.textContent = new Date().getFullYear();
