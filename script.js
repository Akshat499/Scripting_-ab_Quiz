const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Language", "None"],
    answer: 0
  },
  {
    question: "Which language is used for styling?",
    options: ["HTML", "CSS", "Python"],
    answer: 1
  },
  {
    question: "JavaScript is used for?",
    options: ["Styling", "Logic", "Structure"],
    answer: 1
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[current];
  document.getElementById("question").innerText = q.question;
  document.getElementById("qNum").innerText = current + 1;
  document.getElementById("total").innerText = quizData.length;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerText = opt;
    div.onclick = () => selectAnswer(div, index);
    optionsDiv.appendChild(div);
  });
}

function selectAnswer(element, index) {
  const correct = quizData[current].answer;
  const options = document.querySelectorAll(".option");

  options.forEach(opt => opt.onclick = null);

  if(index === correct) {
    element.classList.add("correct");
    score++;
  } else {
    element.classList.add("wrong");
    options[correct].classList.add("correct");
  }

  document.getElementById("score").innerText = "Score: " + score;
}

function nextQuestion() {
  current++;
  if(current < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML = `<h2>Quiz Finished 🎉</h2><p>Your Score: ${score}/${quizData.length}</p>`;
  }
}

loadQuestion();