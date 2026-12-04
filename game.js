
// =====================================
// Cyber Smart - Cyber Detective Game
// =====================================

// 1. Game Questions

const gameQuestions = [
    {
        scenario: "📩 وصلتك رسالة تدّعي أنها من البنك وتطلب منك تحديث بيانات حسابك من خلال رابط.",
        question: "ما التصرف الأكثر أمانًا؟",
        answers: [
            "الضغط على الرابط وإدخال البيانات",
            "إعادة إرسال الرسالة للأصدقاء",
            "التواصل مع البنك من خلال قنواته الرسمية",
            "الرد على الرسالة وطلب التوضيح"
        ],
        correct: 2,
        explanation: "يجب التحقق من الرسائل البنكية من خلال الموقع أو التطبيق الرسمي، وعدم استخدام الروابط المجهولة."
    },

    {
        scenario: "🔐 اكتشفت أن كلمة المرور الخاصة بك هي نفسها المستخدمة في عدة حسابات.",
        question: "ما أفضل إجراء لحماية حساباتك؟",
        answers: [
            "الاحتفاظ بها كما هي",
            "استخدام كلمة مرور فريدة لكل حساب",
            "مشاركتها مع صديق موثوق",
            "كتابة كلمة المرور في منشور"
        ],
        correct: 1,
        explanation: "استخدام كلمة مرور مختلفة لكل حساب يقلل من تأثير تسريب كلمة مرور واحدة."
    },

    {
        scenario: "📱 تطبيق جديد يطلب الوصول إلى جهات الاتصال والموقع والرسائل دون حاجة واضحة.",
        question: "ماذا يجب أن تفعل؟",
        answers: [
            "الموافقة على جميع الصلاحيات",
            "منح التطبيق كل الصلاحيات لتشغيله",
            "مراجعة الصلاحيات ورفض غير الضروري منها",
            "مشاركة بياناتك مع التطبيق"
        ],
        correct: 2,
        explanation: "يجب مراجعة صلاحيات التطبيقات والتأكد من أنها مناسبة لوظيفتها وتحافظ على خصوصيتك."
    },

    {
        scenario: "💻 لاحظت أن جهازك يعرض تنبيهًا بوجود تحديث أمني جديد.",
        question: "ما القرار الصحيح؟",
        answers: [
            "تجاهل التحديث دائمًا",
            "تعطيل الحماية",
            "تثبيت التحديث من المصدر الرسمي",
            "حذف جميع الملفات"
        ],
        correct: 2,
        explanation: "التحديثات الأمنية تساعد على إصلاح الثغرات وتحسين حماية الجهاز."
    },

    {
        scenario: "👨‍💻 لاحظت تسجيل دخول إلى حسابك من جهاز لا تعرفه.",
        question: "ما التصرف المناسب؟",
        answers: [
            "تجاهل التنبيه",
            "مراجعة جلسات الدخول وتأمين الحساب",
            "مشاركة رمز التحقق",
            "إرسال كلمة المرور إلى شخص آخر"
        ],
        correct: 1,
        explanation: "مراجعة نشاط الحساب وتغيير كلمة المرور من جهاز موثوق وتفعيل التحقق بخطوتين خطوات مهمة لحمايته."
    }
];


// =====================================
// 2. Game Variables
// =====================================

let gameCurrentQuestion = 0;
let gameScore = 0;
let gameAnswered = false;


// =====================================
// 3. HTML Elements
// =====================================

const gameStartBtn = document.getElementById("game-start-btn");
const gameStartScreen = document.getElementById("game-start-screen");
const gamePlayScreen = document.getElementById("game-play-screen");
const gameResultScreen = document.getElementById("game-result-screen");

const gameScenario = document.getElementById("game-scenario");
const gameQuestion = document.getElementById("game-question");
const gameAnswers = document.getElementById("game-answers");
const gameFeedback = document.getElementById("game-feedback");

const gameNextBtn = document.getElementById("game-next-btn");
const gameNumber = document.getElementById("game-number");
const gameProgress = document.getElementById("game-progress");

const gameScoreElement = document.getElementById("game-score");
const gameFinalResult = document.getElementById("game-final-result");
const gameRestartBtn = document.getElementById("game-restart-btn");


// =====================================
// 4. Start Game
// =====================================

function startCyberGame() {

    gameCurrentQuestion = 0;
    gameScore = 0;
    gameAnswered = false;

    gameStartScreen.style.display = "none";
    gameResultScreen.style.display = "none";
    gamePlayScreen.style.display = "block";

    showGameQuestion();
}


// =====================================
// 5. Show Question
// =====================================

function showGameQuestion() {

    const question = gameQuestions[gameCurrentQuestion];

    gameAnswered = false;

    gameScenario.textContent = question.scenario;
    gameQuestion.textContent = question.question;

    gameNumber.textContent =
        `التحدي ${gameCurrentQuestion + 1} من ${gameQuestions.length}`;

    gameProgress.style.width =
        ((gameCurrentQuestion + 1) / gameQuestions.length * 100) + "%";

    gameAnswers.innerHTML = "";
    gameFeedback.textContent = "";

    gameNextBtn.style.display = "none";
    gameNextBtn.textContent = "التحدي التالي";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "game-answer-btn";

        button.addEventListener("click", () => {
            checkGameAnswer(index);
        });

        gameAnswers.appendChild(button);

    });

}


// =====================================
// 6. Check Answer
// =====================================

function checkGameAnswer(selectedIndex) {

    if (gameAnswered) return;

    gameAnswered = true;

    const question = gameQuestions[gameCurrentQuestion];

    const buttons = gameAnswers.querySelectorAll("button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("game-correct");
        }

        if (
            index === selectedIndex &&
            selectedIndex !== question.correct
        ) {
            button.classList.add("game-wrong");
        }

    });

    if (selectedIndex === question.correct) {

        gameScore += 20;

        gameFeedback.textContent =
            "إجابة صحيحة! حصلت على 20 نقطة 🎉 " +
            question.explanation;

        gameFeedback.style.color = "#00e676";

    } else {

        gameFeedback.textContent =
            "إجابة غير صحيحة. " +
            question.explanation;

        gameFeedback.style.color = "#ff7777";

    }

    gameNextBtn.style.display = "inline-block";

    if (gameCurrentQuestion === gameQuestions.length - 1) {
        gameNextBtn.textContent = "عرض النتيجة";
    }

}


// =====================================
// 7. Next Question
// =====================================

function nextGameQuestion() {

    if (!gameAnswered) return;

    gameCurrentQuestion++;

    if (gameCurrentQuestion < gameQuestions.length) {

        showGameQuestion();

    } else {

        finishCyberGame();

    }

}


// =====================================
// 8. Finish Game
// =====================================

function finishCyberGame() {

    gamePlayScreen.style.display = "none";
    gameResultScreen.style.display = "block";

    const percentage = (gameScore / 100) * 100;

    let evaluation = "";

    if (percentage === 100) {
        evaluation = "محقق سيبراني محترف! 🏆";
    } else if (percentage >= 60) {
        evaluation = "عمل رائع! لديك وعي رقمي جيد 👏";
    } else {
        evaluation = "واصل التعلم وحاول مرة أخرى 💪";
    }

    gameScoreElement.textContent =
        `مجموع نقاطك: ${gameScore} من 100`;

    gameFinalResult.textContent = evaluation;

}


// =====================================
// 9. Restart Game
// =====================================

function restartCyberGame() {

    gameResultScreen.style.display = "none";
    gameStartScreen.style.display = "block";

    gameProgress.style.width = "0%";

}


// =====================================
// 10. Event Listeners
// =====================================

gameStartBtn.addEventListener("click", startCyberGame);

gameNextBtn.addEventListener("click", nextGameQuestion);

gameRestartBtn.addEventListener("click", restartCyberGame);
