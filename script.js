// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const finalFacultySpan = document.getElementById("final-faculty");
const finalHouseDescription = document.getElementById("final-house-description");
const finalHouseImage = document.getElementById("final-house-image");

// Your questions (unchanged, using `prof`)
const quizQuestions = [
  {
    question: "Pick a DELTARUNE character:",
    answers: [
      { image: "images/kris.jpeg", prof: "Rhiati" },
      { image: "images/ralsei.jpeg", prof: "Jawad" },
      { image: "images/spamton.jpeg", prof: "Chraibi" },
      { image: "images/susie.jpeg", prof: "Soufiane" },
    ],
  },
  {
    question: "pick a SIMS 4 aspiration :",
    answers: [
      { text: "Mischief", prof: "Soufiane"},
      { text: "Knowledge", prof: "Jawad" },
      { text: "Family", prof: "Rhiati" },
      { text: "Fortune", prof: "Chraibi"},
    ],
  },
  {
    question: "Choose a song :",
    answers: [
      { text: "I want to hold your hand- The Beatles", prof: "Chraibi" },
      { text: "Jump- Kris Kross", prof: "Rhiati" },
      { text: "Pretty little baby- Connie Francis", prof: "Jawad" },
      { text: "Teenagers- MCR", prof: "Soufiane"},
    ],
  },
  {
    question: "Choose an aesthetic :",
    answers: [
      { image: "images/darkacademia.jpeg", prof: "Rhiati" },
      { image: "images/fall.jpeg", prof: "Jawad" },
      { image: "images/heel.jpeg", prof: "Chraibi" },
      { image: "images/guitar.jpeg", prof: "Soufiane" },
    ],
  },
  {
    question: "Pick a game :",
    answers: [
      { text: "Sonic", prof: "Chraibi" },
      { text: "Pokemon", prof: "Jawad" },
      { text: "Street Fighter", prof: "Rhiati"},
      { text: "Red dead redemption", prof: "Soufiane" },
    ],
  },
];

// --- STATE ---
let currentQuestionIndex = 0;
let answersDisabled = false;

let profScores = {
  Rhiati: 0,
  Chraibi: 0,
  Jawad: 0,
  Soufiane: 0
};

// Safe-guard if the span exists
if (totalQuestionsSpan) {
  totalQuestionsSpan.textContent = quizQuestions.length;
}

// --- EVENTS ---
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

// --- FLOW ---
function startQuiz() {
  currentQuestionIndex = 0;
  answersDisabled = false;
  profScores = { Rhiati: 0, Chraibi: 0, Jawad: 0, Soufiane: 0 };

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  const q = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = q.question;
  answersContainer.innerHTML = "";

  q.answers.forEach((answer) => {
    let element;

    if (answer.image) {
      element = document.createElement("img");
      element.src = answer.image;
      element.alt = answer.prof || "option";
      element.style.width = "150px";
      element.style.cursor = "pointer";
      element.style.borderRadius = "8px";
    } else {
      element = document.createElement("button");
      element.textContent = answer.text || "Choose";
      element.classList.add("answer-btn");
    }

    element.addEventListener("click", () => {
      if (answersDisabled) return;
      answersDisabled = true;

      if (answer.prof && profScores.hasOwnProperty(answer.prof)) {
        profScores[answer.prof]++;
      }

      setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
          showQuestion();
        } else {
          showResults();
        }
      }, 300);
    });

    answersContainer.appendChild(element);
  });
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  const scores = Object.entries(profScores);
  const maxScore = Math.max(...scores.map(([, s]) => s));
  const top = scores.filter(([, s]) => s === maxScore).map(([p]) => p);
  const winner = top[Math.floor(Math.random() * top.length)];

  finalFacultySpan.textContent = winner;

  const houseInfo = {
    Rhiati: {
      description: "You masochist bitch, if you don't get your daddy issues checked, on my mama- ",
      image: "images/rhiati.jpg"
    },
    Jawad: {
      description: "You like dorky cutie patooties, me likey.",
      image: "images/jawad.jpg"
    },
    Soufiane: {
      description: "I know it's you Hajar lol, who else would get him ;;",
      image: "images/soufiane.png"
    },
    Chraibi: {
      description: "Bit of daddy issues, got a thing for rich men lol? you go material gworl",
      image: "images/chraibi.jpeg"
    }
  };

  finalHouseDescription.textContent = houseInfo[winner]?.description || "";
  finalHouseImage.src = houseInfo[winner]?.image || "";
  finalHouseImage.alt = winner;
  finalHouseImage.style.display = houseInfo[winner]?.image ? "block" : "none";
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
