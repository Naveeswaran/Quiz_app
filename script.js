
/* STEP 1: STORE QUESTIONS */

const questions = [

    {
        question: "Which language is used to create web page structure?",
        options: ["CSS", "HTML", "Java", "Python"],
        answer: "HTML"
    },

    {
        question: "Which language is used to style web pages?",
        options: ["JavaScript", "HTML", "CSS", "C++"],
        answer: "CSS"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["int", "var", "float", "string"],
        answer: "var"
    },

    {
        question: "Which method selects an element using its ID?",
        options: [
            "getElementById()",
            "getClass()",
            "queryStyle()",
            "getElement()"
        ],
        answer: "getElementById()"
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "##", "//", "**"],
        answer: "//"
    }

];


/* STEP 2: STATE VARIABLES */

let currentIndex = 0;
let score = 0;


/* STEP 3: SELECT HTML ELEMENTS */

const quiz = document.getElementById("quiz");

const progress = document.getElementById("progress");

const questionText = document.getElementById("question");

const optionsDiv = document.getElementById("options");

const nextBtn = document.getElementById("next-btn");

const result = document.getElementById("result");

const scoreText = document.getElementById("score-text");

const message = document.getElementById("message");

const restartBtn = document.getElementById("restart-btn");


/* STEP 4: LOAD QUESTION */

function loadQuestion(index) {

    const q = questions[index];

    // Display question number
    progress.textContent =
        "Question " + (index + 1) + " of " + questions.length;

    // Display question
    questionText.textContent = q.question;

    // Remove previous options
    optionsDiv.innerHTML = "";

    // Hide next button until user answers
    nextBtn.style.display = "none";


    // Create option buttons
    for (let i = 0; i < q.options.length; i++) {

        const btn = document.createElement("button");

        btn.textContent = q.options[i];

        btn.classList.add("option-btn");

        // Check answer when clicked
        btn.addEventListener("click", function () {

            checkAnswer(btn, q.answer);

        });

        optionsDiv.appendChild(btn);

    }

}


/* STEP 5: CHECK ANSWER */

function checkAnswer(btn, correctAnswer) {

    // Check whether answer is correct
    if (btn.textContent === correctAnswer) {

        btn.classList.add("correct");

        score++;

    }

    else {

        btn.classList.add("wrong");

    }


    // Highlight the correct answer
    const allOptions =
        document.querySelectorAll(".option-btn");

    allOptions.forEach(function (option) {

        if (option.textContent === correctAnswer) {

            option.classList.add("correct");

        }

        // Disable all buttons
        option.disabled = true;

    });


    // Show next button
    nextBtn.style.display = "block";

}

nextBtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex < questions.length) {

        loadQuestion(currentIndex);

    }

    else {

        showResult();

    }

});


/* STEP 7: SHOW RESULT */

function showResult() {

    quiz.style.display = "none";

    result.style.display = "block";

    scoreText.textContent =
        "You scored " + score + " / " + questions.length;


    // Display performance message
    if (score === 5) {

        message.textContent = "Excellent! Perfect Score!";

    }

    else if (score >= 3) {

        message.textContent = "Good Job! Keep it up!";

    }

    else {

        message.textContent = "Keep practising! You can do it!";

    }

}


function restartQuiz() {

    currentIndex = 0;

    score = 0;

    result.style.display = "none";

    quiz.style.display = "block";

    loadQuestion(0);

}

restartBtn.addEventListener("click", restartQuiz);

result.style.display = "none";

loadQuestion(0);
