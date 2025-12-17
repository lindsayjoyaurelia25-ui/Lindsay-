const questions = [
  { question: "1. What does HTML stand for?", options: ["A. Hyper Text Markup Language","B. Home Tool Markup Language","C. Hyperlinks Text Making Language","D. Hyper Text Making Layout"], correct: 0 },
  { question: "2. Which HTML tag creates a paragraph?", options: ["A. <br>","B. <div>","C. <p>","D. <para>"], correct: 2 },
  { question: "3. Which tag displays the largest heading?", options: ["A. <h3>","B. <header>","C. <h6>","D. <h1>"], correct: 3 },
  { question: "4. Which tag is used to insert an image?", options: ["A. <img>","B. <image>","C. <pic>","D. <src>"], correct: 0 },
  { question: "5. What does the <title> tag define?", options: ["A. The page body","B. The tab title","C. The footer text","D. The header name"], correct: 1 },
  { question: "6. Which attribute gives an element a unique name?", options: ["A. class","B. id","C. style","D. unique"], correct: 1 },
  { question: "7. Where do you put JavaScript inside HTML?", options: ["A. <css>","B. <js>","C. <script>","D. <code>"], correct: 2 },
  { question: "8. Which tag creates a hyperlink?", options: ["A. <link>","B. <href>","C. <a>","D. <goto>"], correct: 2 },
  { question: "9. What tag creates a list item?", options: ["A. <item>","B. <li>","C. <ul>","D. <point>"], correct: 1 },
  { question: "10. Which element contains the website’s main content?", options: ["A. <main>","B. <center>","C. <content>","D. <section>"], correct: 0 }
];

const startBtn = document.getElementById("start-button");
const startScreen = document.getElementById("start-screen");
const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const feedbackEl = document.getElementById("feedback");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quiz.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  let q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.classList.remove('show');

  const questionSection = document.querySelector('.question-section');
  questionSection.classList.remove('show');
  setTimeout(() => questionSection.classList.add('show'), 50);

  nextBtn.classList.add("hidden");

  q.options.forEach((option, index) => {
    let button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index, button));
    optionsEl.appendChild(button);
  });
}

function checkAnswer(selectedIndex, button) {
  let correctIndex = questions[currentQuestion].correct;
  if (selectedIndex === correctIndex) {
    button.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    score++;
  } else {
    button.classList.add("wrong");
    feedbackEl.textContent = "Wrong!";
  }
  feedbackEl.classList.add('show');
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  feedbackEl.textContent = "";
  feedbackEl.classList.remove('show');
  optionsEl.innerHTML = "";
  questionEl.textContent = "";
  nextBtn.classList.add("hidden");

  finalScoreEl.classList.remove("hidden");
  finalScoreEl.textContent = `Your Score: ${score} / ${questions.length}`;

  restartBtn.classList.remove("hidden");
  setTimeout(() => restartBtn.classList.add("show"), 50);
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  finalScoreEl.classList.add("hidden");
  restartBtn.classList.remove("show");
  restartBtn.classList.add("hidden");

  loadQuestion();
});

