let currentExam = 'APLUS';
let questions = [];
let currentIndex = 0;
let score = 0;

const examSelect = document.getElementById('examSelect');
const startBtn = document.getElementById('startBtn');
const quizArea = document.getElementById('quizArea');
const questionText = document.getElementById('questionText');
const choicesList = document.getElementById('choicesList');
const questionCounter = document.getElementById('questionCounter');
const scoreDisplay = document.getElementById('scoreDisplay');
const feedbackText = document.getElementById('feedbackText');
const explanationText = document.getElementById('explanationText');
const nextBtn = document.getElementById('nextBtn');
const resultsSection = document.getElementById('resultsSection');
const resultsSummary = document.getElementById('resultsSummary');
const restartBtn = document.getElementById('restartBtn');

examSelect.addEventListener('change', (e) => {
  currentExam = e.target.value;
});

startBtn.addEventListener('click', () => {
  startQuiz();
});

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
});

restartBtn.addEventListener('click', () => {
  resultsSection.classList.add('hidden');
  score = 0;
  currentIndex = 0;
  quizArea.classList.add('hidden');
});

function startQuiz() {
  questions = [...QUESTION_BANK[currentExam]];
  currentIndex = 0;
  score = 0;
  quizArea.classList.remove('hidden');
  resultsSection.classList.add('hidden');
  renderQuestion();
  updateStatus();
}

function renderQuestion() {
  const q = questions[currentIndex];
  questionText.textContent = q.question;
  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  feedbackText.textContent = '';
  explanationText.textContent = '';
  choicesList.innerHTML = '';

  q.choices.forEach((choice, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.addEventListener('click', () => handleAnswer(idx));
    li.appendChild(btn);
    choicesList.appendChild(li);
  });
}

function handleAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const isCorrect = selectedIndex === q.answerIndex;

  if (isCorrect) {
    score++;
    feedbackText.textContent = 'Correct!';
  } else {
    feedbackText.textContent = 'Incorrect';
  }

  explanationText.textContent = q.explanation || '';
  updateStatus();
}

function updateStatus() {
  scoreDisplay.textContent = `Score: ${score}/${questions.length}`;
}

function finishQuiz() {
  quizArea.classList.add('hidden');
  resultsSection.classList.remove('hidden');
  const percent = Math.round((score / questions.length) * 100);
  resultsSummary.textContent = `You scored ${score} out of ${questions.length} (${percent}%).`;
}
