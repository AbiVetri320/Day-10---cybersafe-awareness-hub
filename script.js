const threats = [
    {
        icon: "🎣",
        title: "Phishing",
        description:
            "Fraudulent messages designed to trick people into revealing personal information."
    },
    {
        icon: "🦠",
        title: "Malware",
        description:
            "Harmful software that can damage devices or access information without permission."
    },
    {
        icon: "🔐",
        title: "Password Attacks",
        description:
            "Attempts to gain unauthorized access to accounts by guessing or stealing passwords."
    },
    {
        icon: "🌐",
        title: "Identity Theft",
        description:
            "When someone misuses another person's personal information."
    },
    {
        icon: "📱",
        title: "Social Engineering",
        description:
            "Manipulating people into sharing confidential information or taking unsafe actions."
    },
    {
        icon: "📡",
        title: "Unsafe Public Wi-Fi",
        description:
            "Untrusted networks may expose your information if you do not take precautions."
    }
];

const threatContainer =
    document.getElementById("threatContainer");

threats.forEach(threat => {

    const card = document.createElement("div");

    card.className = "threat-card";

    card.innerHTML = `
        <div class="threat-icon">${threat.icon}</div>
        <h3>${threat.title}</h3>
        <p>${threat.description}</p>
    `;

    threatContainer.appendChild(card);

});

const tips = [
    {
        title: "Use Strong Passwords",
        description:
            "Create unique passwords for different accounts and keep them private."
    },
    {
        title: "Enable Two-Factor Authentication",
        description:
            "Add an extra verification step to protect your accounts."
    },
    {
        title: "Avoid Suspicious Links",
        description:
            "Check unexpected messages carefully before clicking any link."
    },
    {
        title: "Update Your Software",
        description:
            "Install updates to receive important security improvements."
    },
    {
        title: "Protect Personal Information",
        description:
            "Avoid sharing sensitive details with unknown people or websites."
    },
    {
        title: "Verify Before Downloading",
        description:
            "Download applications only from trusted official sources."
    }
];

const tipsContainer =
    document.getElementById("tipsContainer");

tips.forEach(tip => {

    const card = document.createElement("div");

    card.className = "tip-card";

    card.innerHTML = `
        <h3>✓ ${tip.title}</h3>
        <p>${tip.description}</p>
    `;

    tipsContainer.appendChild(card);

});

document.getElementById("topicsCount").textContent =
    threats.length;

document.getElementById("tipsCount").textContent =
    tips.length;

const questions = [
    {
        question: "What is phishing?",
        options: [
            "A type of computer",
            "A fraudulent attempt to steal information",
            "A software update",
            "A search engine"
        ],
        answer: 1
    },
    {
        question: "Which is a good password practice?",
        options: [
            "Use the same password everywhere",
            "Share passwords with friends",
            "Use unique and strong passwords",
            "Use your name only"
        ],
        answer: 2
    },
    {
        question: "What does 2FA mean?",
        options: [
            "Two-Factor Authentication",
            "Two File Applications",
            "Two Fast Accounts",
            "Two Firewall Access"
        ],
        answer: 0
    },
    {
        question: "What should you do with a suspicious link?",
        options: [
            "Click immediately",
            "Forward it to everyone",
            "Ignore safety warnings",
            "Verify it before taking action"
        ],
        answer: 3
    },
    {
        question: "Why are software updates important?",
        options: [
            "They remove all accounts",
            "They can fix security issues",
            "They delete the internet",
            "They share passwords"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const feedbackElement =
    document.getElementById("feedback");

const nextButton =
    document.getElementById("nextBtn");

const resultElement =
    document.getElementById("result");


function startQuiz() {

    currentQuestion = 0;
    score = 0;

    resultElement.textContent = "";

    document.getElementById("quizCount").textContent =
        questions.length;

    showQuestion();
}


function showQuestion() {

    answered = false;

    feedbackElement.textContent = "";

    const current = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${current.question}`;

    optionsElement.innerHTML = "";

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        optionsElement.appendChild(button);

    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    nextButton.disabled = true;

}


function checkAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const correctAnswer =
        questions[currentQuestion].answer;

    const buttons =
        optionsElement.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctAnswer) {

        score++;

        feedbackElement.textContent =
            "Correct! Well done.";

    } else {

        feedbackElement.textContent =
            "Incorrect. Review the question and learn the correct answer.";

    }

    nextButton.disabled = false;

}



nextButton.addEventListener("click", () => {

    if (currentQuestion === 0 && !answered) {

        startQuiz();
        return;

    }

    if (!answered) return;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

});


function showResult() {

    questionElement.textContent = "Quiz Completed!";

    optionsElement.innerHTML = "";

    feedbackElement.textContent = "";

    const percentage =
        Math.round((score / questions.length) * 100);

    resultElement.textContent =
        `Your Score: ${score}/${questions.length} (${percentage}%)`;

    const previousBest =
        Number(localStorage.getItem("bestScore")) || 0;

    if (score > previousBest) {

        localStorage.setItem("bestScore", score);

    }

    nextButton.textContent = "Try Again";

    nextButton.disabled = false;

    nextButton.onclick = () => {
        startQuiz();
        nextButton.onclick = null;
    };

}


document.getElementById("quizCount").textContent =
    questions.length;
