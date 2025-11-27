const state = {
  questions: [],
  filtered: [],
  currentIndex: 0,
  selectedChoice: null,
};

const elements = {
  sectionFilter: document.getElementById("sectionFilter"),
  difficultyFilter: document.getElementById("difficultyFilter"),
  searchInput: document.getElementById("searchInput"),
  questionTitle: document.getElementById("questionTitle"),
  questionMeta: document.getElementById("questionMeta"),
  choices: document.getElementById("choices"),
  feedback: document.getElementById("feedback"),
  revealBtn: document.getElementById("revealBtn"),
  nextBtn: document.getElementById("nextBtn"),
  reloadBtn: document.getElementById("reloadBtn"),
};

async function loadQuestions() {
  try {
    const response = await fetch("data/questions.json");
    if (!response.ok) throw new Error("JSON yüklenemedi");
    const data = await response.json();
    state.questions = data;
    buildSectionFilter();
    applyFilters();
  } catch (error) {
    showFeedback("Sorular yüklenemedi. JSON dosyasını kontrol edin.", true);
    console.error(error);
  }
}

function buildSectionFilter() {
  const sections = Array.from(new Set(state.questions.map((q) => q.section)));
  elements.sectionFilter.innerHTML = '<option value="all">Tümü</option>';
  sections.forEach((section) => {
    const option = document.createElement("option");
    option.value = section;
    option.textContent = section;
    elements.sectionFilter.appendChild(option);
  });
}

function applyFilters() {
  const section = elements.sectionFilter.value;
  const difficulty = elements.difficultyFilter.value;
  const search = elements.searchInput.value.trim().toLowerCase();

  state.filtered = state.questions.filter((q) => {
    const sectionMatch = section === "all" || q.section === section;
    const difficultyMatch = difficulty === "all" || q.difficulty === difficulty;
    const text = `${q.question} ${q.topic}`.toLowerCase();
    const searchMatch = !search || text.includes(search);
    return sectionMatch && difficultyMatch && searchMatch;
  });

  state.currentIndex = 0;
  renderQuestion();
}

function renderQuestion() {
  if (!state.filtered.length) {
    elements.questionTitle.textContent = "Eşleşen soru bulunamadı.";
    elements.questionMeta.textContent = "Filtreleri değiştirin";
    elements.choices.innerHTML = "";
    hideFeedback();
    return;
  }

  const question = state.filtered[state.currentIndex];
  elements.questionTitle.textContent = question.question;
  elements.questionMeta.innerHTML = `${question.section} • <small>${question.topic}</small>`;

  elements.choices.innerHTML = "";
  question.choices.forEach((choice, idx) => {
    const li = document.createElement("li");
    li.className = "choice";
    li.textContent = choice;
    li.onclick = () => selectChoice(idx);
    if (idx === state.selectedChoice) li.classList.add("selected");
    elements.choices.appendChild(li);
  });

  hideFeedback();
}

function selectChoice(idx) {
  state.selectedChoice = idx;
  Array.from(elements.choices.children).forEach((child, i) => {
    child.classList.toggle("selected", i === idx);
  });
}

function revealAnswer() {
  if (!state.filtered.length) return;
  const question = state.filtered[state.currentIndex];
  const isCorrect = state.selectedChoice === question.answer;
  const message = isCorrect
    ? `Doğru! ${question.explanation}`
    : `Doğru seçenek ${(question.answer + 1).toString()}. şık. ${question.explanation}`;

  showFeedback(message, !isCorrect);
}

function nextQuestion() {
  if (!state.filtered.length) return;
  state.currentIndex = (state.currentIndex + 1) % state.filtered.length;
  state.selectedChoice = null;
  renderQuestion();
}

function showFeedback(message, isError = false) {
  elements.feedback.textContent = message;
  elements.feedback.hidden = false;
  elements.feedback.classList.toggle("error", isError);
}

function hideFeedback() {
  elements.feedback.hidden = true;
  elements.feedback.textContent = "";
  elements.feedback.classList.remove("error");
}

function bindEvents() {
  elements.sectionFilter.addEventListener("change", applyFilters);
  elements.difficultyFilter.addEventListener("change", applyFilters);
  elements.searchInput.addEventListener("input", applyFilters);
  elements.revealBtn.addEventListener("click", revealAnswer);
  elements.nextBtn.addEventListener("click", nextQuestion);
  elements.reloadBtn.addEventListener("click", loadQuestions);
}

bindEvents();
loadQuestions();
