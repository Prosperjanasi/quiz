const questions = [
  {
    question: 'What was the name of Jesus mother?',
    answer: [
      { text: 'Sarah', correct: false },
      { text: 'Mary', correct: true },
      { text: 'Ruth', correct: false },
      { text: 'Hanna', correct: false },
    ],
  },
  {
    question: 'What method did the Romans use to kill Jesus?',
    answer: [
      { text: 'beheading', correct: false },
      { text: 'poisoning', correct: false },
      { text: 'Crucifixion', correct: true },
      { text: 'burning at the stake', correct: false },
    ],
  },
  {
    question: 'With what food did Jesus feed 5,000 people?',
    answer: [
      { text: 'Loaves of bread and fishes ', correct: true },
      { text: 'olives and olive oil', correct: false },
      { text: 'figs', correct: false },
      { text: 'milk and honey', correct: false },
    ],
  },
  {
    question: 'What was the name of the garden where Adam and Eve lived?',
    answer: [
      { text: 'Garden of Eden', correct: true },
      { text: 'garden of God', correct: false },
      { text: 'garden of Gethsemane', correct: false },
      { text: 'garden of solomon', correct: false },
    ],
  },
  {
    question: 'What relationship was Ruth to Naomi?',
    answer: [
      { text: 'sister', correct: false },
      { text: 'aunt', correct: false },
      { text: 'mother', correct: false },
      { text: 'Daughter-in-law', correct: true },
    ],
  },
  {
    question: 'What is the first line of the Lord’s Prayer? ',
    answer: [
      { text: 'Our Father which art in heaven', correct: true },
      { text: 'it is finished', correct: false },
      { text: 'Now i lay me down to sleep, i pray the Lord my soul to keep', correct: false },
      { text: 'Hail Mary, full of grace, the Lord is with thee', correct: false },
    ],
  },
  {
    question: 'At Christ’s crucifixion what did the soldiers place on his head?',
    answer: [
      { text: 'helmet', correct: false },
      { text: 'crown of Thorns', correct: true },
      { text: 'hands', correct: false },
      { text: 'water', correct: false },
    ],
  },
  {
    question: 'Which creature tricked Eve into eating of the forbidden fruit?',
    answer: [
      { text: 'dove', correct: false },
      { text: 'lion', correct: false },
      { text: 'Serpent', correct: true },
      { text: 'rabbit', correct: false },
    ],
  },
  {
    question: 'Who, when accused of being with Jesus, lied and said that he did not know him, three times?',
    answer: [
      { text: 'Peter', correct: false },
      { text: 'John', correct: false },
      { text: 'Simon Peter', correct: true },
      { text: 'Matthew', correct: false },
    ],
  },
  
];


const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = 'Next';
  nextButton.style.display = 'none';
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answer.forEach((answer) => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener('click', selectAnswer);
    answerButtonsElement.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = 'none';
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === 'true';

  if (correct) {
    score++;
    selectedButton.style.backgroundColor = 'green';
  } else {
    selectedButton.style.backgroundColor = 'red';
  }

  Array.from(answerButtonsElement.children).forEach((button) => {
    if (button.dataset.correct === 'true') {
      button.style.backgroundColor = 'green';
    }
    button.disabled = true;
  });

  nextButton.style.display = 'block';
}

nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerText = 'Restart';
  nextButton.style.display = 'block';
  nextButton.onclick = () => {
    nextButton.innerText = 'Next';
    startQuiz();
  };
}

startQuiz();
// https://www.biblemegasite.com/images/1001-Bible-Trivia-Questions-v1_00.pdf
