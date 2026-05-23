const quizData = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },

  {
    question: "2. Which tag is used for paragraph?",
    options: ["<p>", "<h1>", "<div>", "<span>"],
    answer: "<p>"
  },

  {
    question: "3. Which tag inserts an image?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    answer: "<img>"
  },

  {
    question: "4. Which CSS property changes text color?",
    options: ["font-size", "color", "background", "border"],
    answer: "color"
  },

  {
    question: "5. Which CSS property changes background color?",
    options: [
      "bgcolor",
      "background-color",
      "color",
      "background-image"
    ],
    answer: "background-color"
  },

  {
    question: "6. Which symbol is used for ID selector?",
    options: [".", "#", "*", "$"],
    answer: "#"
  },

  {
    question: "7. Which symbol is used for class selector?",
    options: ["#", ".", "*", "&"],
    answer: "."
  },

  {
    question: "8. Which keyword declares variable in JavaScript?",
    options: ["int", "string", "let", "define"],
    answer: "let"
  },

  {
    question: "9. Which method prints in console?",
    options: [
      "print()",
      "console.log()",
      "write()",
      "display()"
    ],
    answer: "console.log()"
  },

  {
    question: "10. Which company developed JavaScript?",
    options: ["Google", "Netscape", "Apple", "Microsoft"],
    answer: "Netscape"
  },

  {
    question: "11. Which tag creates hyperlink?",
    options: ["<a>", "<link>", "<url>", "<href>"],
    answer: "<a>"
  },

  {
    question: "12. Which CSS property makes text bold?",
    options: [
      "font-style",
      "font-weight",
      "text-bold",
      "bold"
    ],
    answer: "font-weight"
  },

  {
    question: "13. Which function shows alert box?",
    options: ["msg()", "popup()", "alert()", "show()"],
    answer: "alert()"
  },

  {
    question: "14. Which HTML tag gives line break?",
    options: ["<break>", "<br>", "<lb>", "<newline>"],
    answer: "<br>"
  },

  {
    question: "15. Which event occurs on button click?",
    options: ["onhover", "onclick", "onmouse", "onchange"],
    answer: "onclick"
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("result");

function loadQuestion() {

  const currentQuiz = quizData[currentQuestion];

  questionElement.innerText = currentQuiz.question;

  optionsElement.innerHTML = "";

  currentQuiz.options.forEach(option => {

    const div = document.createElement("div");

    div.classList.add("option");

    div.innerText = option;

    div.addEventListener("click", () => {

      selectedAnswer = option;

      document.querySelectorAll(".option").forEach(opt => {
        opt.classList.remove("selected");
      });

      div.classList.add("selected");
    });

    optionsElement.appendChild(div);
  });
}

function nextQuestion() {

  if (selectedAnswer === "") {
    alert("Please select an answer!");
    return;
  }

  if (selectedAnswer === quizData[currentQuestion].answer) {
    score++;
  }

  selectedAnswer = "";

  currentQuestion++;

  if (currentQuestion < quizData.length) {

    loadQuestion();

  } else {

    showResult();
  }
}

function showResult() {

  document.getElementById("quiz").innerHTML = `
    <h2>Quiz Completed!</h2>
    <h3>Your Score: ${score} / ${quizData.length}</h3>
  `;
}

loadQuestion();