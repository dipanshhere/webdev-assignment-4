// Name: Dipansh
// Roll No: 2601010245
// Assignment: JavaScript Quiz Game (runs in the browser console)

// All the questions and answers are stored in this array
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which keyword is used to declare a constant in JavaScript?", answer: "const" },
  { question: "Which HTML tag is used to create a hyperlink?", answer: "a" },
  { question: "Which method is used to print something in the browser console?", answer: "console.log" },
  { question: "What is the file extension of a JavaScript file?", answer: ".js" }
];

// This function runs the whole quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    // ask the question
    let userAnswer = prompt("Question " + (i + 1) + ": " + quizQuestions[i].question);

    // if the user presses Cancel, prompt gives null, so I handle that here
    if (userAnswer === null) {
      userAnswer = "";
    }

    // remove extra spaces and make it lowercase before comparing
    userAnswer = userAnswer.trim().toLowerCase();
    const correctAnswer = quizQuestions[i].answer.toLowerCase();

    // check the answer and give feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Wrong answer. The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // show the final score
  alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length);
  console.log("Final Score: " + score + "/" + quizQuestions.length);
}

// start the quiz
runQuiz();