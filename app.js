// Science Quiz Application State
let quizState = {
    subject: null,
    difficulty: null,
    questionCount: 10,
    currentQuestionIndex: 0,
    questions: [],
    userAnswers: [],
    correctAnswers: 0,
    wrongAnswers: 0,
    startTime: null,
    endTime: null,
    timerInterval: null,
    subjectStats: {
        Physics: { correct: 0, total: 0 },
        Chemistry: { correct: 0, total: 0 },
        Biology: { correct: 0, total: 0 }
    }
};

// DOM Elements
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const subjectButtons = document.querySelectorAll('.subject-btn');
const difficultyButtons = document.querySelectorAll('.difficulty-btn');
const questionCountSelect = document.getElementById('questionCount');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const homeBtn = document.getElementById('homeBtn');

// Initialize App
function init() {
    setupEventListeners();
    loadQuestions();
}

// Setup Event Listeners
function setupEventListeners() {
    subjectButtons.forEach(btn => {
        btn.addEventListener('click', selectSubject);
    });

    difficultyButtons.forEach(btn => {
        btn.addEventListener('click', selectDifficulty);
    });

    questionCountSelect.addEventListener('change', (e) => {
        quizState.questionCount = parseInt(e.target.value);
    });

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    homeBtn.addEventListener('click', goHome);
}

// Select Subject
function selectSubject(e) {
    const button = e.currentTarget;
    const subject = button.dataset.subject;

    // Remove selected class from all buttons
    subjectButtons.forEach(btn => btn.classList.remove('selected'));

    // Add selected class to clicked button
    button.classList.add('selected');

    // Set subject
    quizState.subject = subject;

    // Enable start button if both subject and difficulty are selected
    updateStartButton();
}

// Select Difficulty
function selectDifficulty(e) {
    const button = e.currentTarget;
    const difficulty = button.dataset.difficulty;

    // Remove selected class from all buttons
    difficultyButtons.forEach(btn => btn.classList.remove('selected'));

    // Add selected class to clicked button
    button.classList.add('selected');

    // Set difficulty
    quizState.difficulty = difficulty;

    // Enable start button if both subject and difficulty are selected
    updateStartButton();
}

// Update Start Button State
function updateStartButton() {
    if (quizState.subject && quizState.difficulty) {
        startBtn.disabled = false;
    } else {
        startBtn.disabled = true;
    }
}

// Start Quiz
function startQuiz() {
    if (!quizState.subject || !quizState.difficulty) return;

    // Reset state
    quizState.currentQuestionIndex = 0;
    quizState.userAnswers = [];
    quizState.correctAnswers = 0;
    quizState.wrongAnswers = 0;
    quizState.startTime = Date.now();
    quizState.subjectStats = {
        Physics: { correct: 0, total: 0 },
        Chemistry: { correct: 0, total: 0 },
        Biology: { correct: 0, total: 0 }
    };

    // Filter questions by subject and difficulty
    const allQuestions = window.scienceQuestions || [];
    let filteredQuestions;

    if (quizState.subject === 'All') {
        filteredQuestions = allQuestions.filter(q => q.difficulty === quizState.difficulty);
    } else {
        filteredQuestions = allQuestions.filter(q =>
            q.subject === quizState.subject && q.difficulty === quizState.difficulty
        );
    }

    // Shuffle and select required number of questions
    quizState.questions = shuffleArray(filteredQuestions).slice(0, quizState.questionCount);

    if (quizState.questions.length === 0) {
        alert('No questions available for this combination. Please try another selection.');
        return;
    }

    // Show quiz screen
    switchScreen('quiz');

    // Display badges
    const subjectBadge = document.getElementById('currentSubject');
    subjectBadge.textContent = quizState.subject;
    subjectBadge.className = `subject-badge ${quizState.subject}`;

    const difficultyBadge = document.getElementById('currentDifficulty');
    difficultyBadge.textContent = quizState.difficulty;
    difficultyBadge.className = `difficulty-badge ${quizState.difficulty}`;

    // Start timer
    startTimer();

    // Load first question
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = quizState.questions[quizState.currentQuestionIndex];

    // Update question counter
    document.getElementById('questionCounter').textContent =
        `Question ${quizState.currentQuestionIndex + 1} of ${quizState.questions.length}`;

    // Update progress bar
    const progress = ((quizState.currentQuestionIndex) / quizState.questions.length) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;

    // Display topic badge
    document.getElementById('topicBadge').textContent = `${question.subject} - ${question.topic}`;

    // Display question
    document.getElementById('questionText').textContent = question.question;

    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.dataset.option = String.fromCharCode(65 + index); // A, B, C, D
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionBtn);
    });

    // Disable next button
    nextBtn.disabled = true;
}

// Select Option
function selectOption(selectedIndex) {
    const question = quizState.questions[quizState.currentQuestionIndex];
    const optionButtons = document.querySelectorAll('.option-btn');

    // Disable all options
    optionButtons.forEach(btn => btn.classList.add('disabled'));

    // Mark correct and wrong answers
    optionButtons.forEach((btn, index) => {
        if (index === question.correctAnswer) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && selectedIndex !== question.correctAnswer) {
            btn.classList.add('wrong');
        }
    });

    // Record answer
    const isCorrect = selectedIndex === question.correctAnswer;
    quizState.userAnswers.push({
        questionIndex: quizState.currentQuestionIndex,
        userAnswer: selectedIndex,
        correctAnswer: question.correctAnswer,
        isCorrect: isCorrect
    });

    // Update stats
    if (isCorrect) {
        quizState.correctAnswers++;
        quizState.subjectStats[question.subject].correct++;
    } else {
        quizState.wrongAnswers++;
    }
    quizState.subjectStats[question.subject].total++;

    // Enable next button
    nextBtn.disabled = false;
    nextBtn.textContent = quizState.currentQuestionIndex === quizState.questions.length - 1
        ? 'View Results'
        : 'Next Question';
}

// Handle Next Question
function handleNextQuestion() {
    quizState.currentQuestionIndex++;

    if (quizState.currentQuestionIndex < quizState.questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

// End Quiz
function endQuiz() {
    quizState.endTime = Date.now();
    stopTimer();
    showResults();
}

// Show Results
function showResults() {
    switchScreen('results');

    const totalQuestions = quizState.questions.length;
    const scorePercentage = Math.round((quizState.correctAnswers / totalQuestions) * 100);
    const timeTaken = formatTime(Math.floor((quizState.endTime - quizState.startTime) / 1000));

    // Display stats
    document.getElementById('scorePercentage').textContent = `${scorePercentage}%`;
    document.getElementById('correctCount').textContent = quizState.correctAnswers;
    document.getElementById('wrongCount').textContent = quizState.wrongAnswers;
    document.getElementById('timeTaken').textContent = timeTaken;

    // Performance message
    const performanceMessage = document.getElementById('performanceMessage');
    if (scorePercentage >= 90) {
        performanceMessage.textContent = '🌟 Outstanding! You are a Science Champion!';
    } else if (scorePercentage >= 75) {
        performanceMessage.textContent = '🎯 Excellent work! Keep up the great performance!';
    } else if (scorePercentage >= 60) {
        performanceMessage.textContent = '👍 Good job! Continue practicing for better results!';
    } else if (scorePercentage >= 40) {
        performanceMessage.textContent = '📚 Keep studying! Review the concepts and try again!';
    } else {
        performanceMessage.textContent = '💪 Don\'t give up! Go through your NCERT textbook and practice more!';
    }

    // Show subject breakdown
    displaySubjectBreakdown();

    // Show review
    displayReview();
}

// Display Subject Breakdown
function displaySubjectBreakdown() {
    const breakdownContainer = document.getElementById('subjectBreakdown');

    // Check if any subject has questions
    const hasData = Object.values(quizState.subjectStats).some(stat => stat.total > 0);

    if (!hasData) {
        breakdownContainer.style.display = 'none';
        return;
    }

    let html = '<h3>Subject-wise Performance</h3>';

    Object.keys(quizState.subjectStats).forEach(subject => {
        const stats = quizState.subjectStats[subject];
        if (stats.total > 0) {
            const percentage = Math.round((stats.correct / stats.total) * 100);
            html += `
                <div class="subject-stat ${subject}">
                    <span><strong>${subject}</strong>: ${stats.correct} / ${stats.total} correct</span>
                    <span>${percentage}%</span>
                </div>
            `;
        }
    });

    breakdownContainer.innerHTML = html;
}

// Display Review
function displayReview() {
    const reviewList = document.getElementById('reviewList');
    reviewList.innerHTML = '';

    quizState.userAnswers.forEach((answer, index) => {
        const question = quizState.questions[answer.questionIndex];
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${answer.isCorrect ? 'correct' : 'wrong'}`;

        reviewItem.innerHTML = `
            <span class="review-subject ${question.subject}">${question.subject}</span>
            <div class="review-question">${index + 1}. ${question.question}</div>
            <div class="review-answer user">Your answer: ${question.options[answer.userAnswer]}</div>
            ${!answer.isCorrect ? `<div class="review-answer correct-answer">Correct answer: ${question.options[answer.correctAnswer]}</div>` : ''}
        `;

        reviewList.appendChild(reviewItem);
    });
}

// Timer Functions
function startTimer() {
    const timerElement = document.getElementById('timer');
    let seconds = 0;

    quizState.timerInterval = setInterval(() => {
        seconds++;
        timerElement.textContent = `Time: ${formatTime(seconds)}`;
    }, 1000);
}

function stopTimer() {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
        quizState.timerInterval = null;
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Navigation Functions
function switchScreen(screen) {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');

    switch(screen) {
        case 'welcome':
            welcomeScreen.classList.add('active');
            break;
        case 'quiz':
            quizScreen.classList.add('active');
            break;
        case 'results':
            resultsScreen.classList.add('active');
            break;
    }
}

function restartQuiz() {
    switchScreen('welcome');
    subjectButtons.forEach(btn => btn.classList.remove('selected'));
    difficultyButtons.forEach(btn => btn.classList.remove('selected'));
    quizState.subject = null;
    quizState.difficulty = null;
    startBtn.disabled = true;
}

function goHome() {
    restartQuiz();
}

// Utility Functions
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Load Questions from external file
function loadQuestions() {
    // Questions will be loaded from questions.js
    if (window.scienceQuestions && window.scienceQuestions.length > 0) {
        console.log(`Loaded ${window.scienceQuestions.length} questions`);

        // Count by subject
        const counts = {
            Physics: 0,
            Chemistry: 0,
            Biology: 0
        };

        window.scienceQuestions.forEach(q => {
            counts[q.subject]++;
        });

        console.log('Physics:', counts.Physics);
        console.log('Chemistry:', counts.Chemistry);
        console.log('Biology:', counts.Biology);
    } else {
        console.error('No questions loaded. Make sure questions.js is included.');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
