
// =====================================
// 1. Questions for each level
// =====================================

const questionSets = {
    beginner: [
        {
            question: "ما المقصود بالتصيد الإلكتروني (Phishing)؟",
            answers: ["تحسين سرعة الإنترنت", "خداع المستخدم للحصول على بياناته الشخصية", "حماية الملفات", "إنشاء نسخة احتياطية"],
            correct: 1,
            explanation: "التصيد الإلكتروني هو محاولة خداع المستخدم برسائل أو مواقع مزيفة للحصول على معلوماته السرية."
        },
        {
            question: "وصلك رابط من شخص لا تعرفه ويطلب تسجيل الدخول. ماذا تفعل؟",
            answers: ["أفتحه فورًا", "أرسله لأصدقائي", "أتحقق من مصدره قبل التعامل معه", "أدخل بياناتي لاكتشاف محتواه"],
            correct: 2,
            explanation: "التحقق من مصدر الروابط يساعد على تجنب المواقع الاحتيالية وسرقة البيانات."
        },
        {
            question: "أي كلمة مرور تُعد أقوى؟",
            answers: ["12345678", "تاريخ الميلاد", "اسم المستخدم", "كلمة مرور طويلة وفريدة تجمع أنواعًا مختلفة من الرموز"],
            correct: 3,
            explanation: "كلمة المرور القوية والفريدة تجعل تخمينها أو استخدامها في حسابات أخرى أكثر صعوبة."
        },
        {
            question: "لماذا يجب عدم مشاركة كلمة المرور مع الآخرين؟",
            answers: ["لأنها تجعل الإنترنت أبطأ", "لأنها قد تسمح للآخرين بالوصول إلى حسابك", "لأنها تمنع تحديث التطبيقات", "لأنها تستهلك مساحة الهاتف"],
            correct: 1,
            explanation: "كلمة المرور وسيلة لحماية هويتك الرقمية، ومشاركتها تعرض حسابك للاستخدام غير المصرح به."
        },
        {
            question: "لماذا نستخدم برامج مكافحة الفيروسات؟",
            answers: ["لزيادة مساحة التخزين", "لتسريع جميع التطبيقات", "للمساعدة في اكتشاف البرمجيات الضارة", "لتغيير كلمات المرور تلقائيًا"],
            correct: 2,
            explanation: "برامج الحماية تساعد في اكتشاف التهديدات الرقمية وتقليل مخاطرها."
        }
    ],

    intermediate: [
        {
            question: "وصلك بريد يبدو أنه من البنك ويطلب تحديث بياناتك، لكن عنوان المرسل مختلف قليلًا. ما التصرف الأفضل؟",
            answers: ["فتح الرابط لأن شعار البنك موجود", "الرد على البريد", "الدخول إلى الموقع الرسمي للبنك أو التواصل معه عبر قناة موثوقة", "إدخال البيانات ثم تغيير كلمة المرور"],
            correct: 2,
            explanation: "وجود شعار جهة معروفة لا يثبت صحة الرسالة. يجب التحقق من خلال القنوات الرسمية المستقلة."
        },
        {
            question: "لماذا يُعد التحقق بخطوتين (2FA) مهمًا حتى مع وجود كلمة مرور قوية؟",
            answers: ["لأنه يلغي الحاجة إلى كلمة المرور", "لأنه يضيف طبقة حماية أخرى عند تسجيل الدخول", "لأنه يمنع استخدام الإنترنت", "لأنه يحذف الحسابات غير النشطة"],
            correct: 1,
            explanation: "التحقق بخطوتين يضيف وسيلة تحقق أخرى تساعد في حماية الحساب حتى لو عُرفت كلمة المرور."
        },
        {
            question: "برنامج مثبت على جهازك لم يحصل على تحديثات أمنية منذ فترة طويلة. ما القرار الأفضل؟",
            answers: ["تجاهل الأمر طالما البرنامج يعمل", "مشاركة البرنامج مع الآخرين", "التحقق من التحديثات الرسمية وتثبيتها", "تعطيل إعدادات الحماية"],
            correct: 2,
            explanation: "التحديثات الأمنية تعالج ثغرات قد يستغلها المهاجمون للوصول إلى الأجهزة أو البيانات."
        },
        {
            question: "تطبيق لتعديل الصور يطلب الوصول إلى جهات الاتصال والرسائل رغم أن وظيفته لا تحتاج إليها. ماذا تستنتج؟",
            answers: ["جميع التطبيقات تحتاج هذه الصلاحيات", "يجب الموافقة على كل الصلاحيات", "هناك صلاحيات غير ضرورية تستدعي المراجعة", "التطبيق سيصبح أسرع عند الموافقة"],
            correct: 2,
            explanation: "يجب أن تتناسب صلاحيات التطبيق مع وظيفته، لأن الصلاحيات غير الضرورية قد تعرض الخصوصية للخطر."
        },
        {
            question: "اكتشفت أن حسابك أرسل رسائل لم تقم بكتابتها. ما أول تصرف مناسب؟",
            answers: ["تجاهل الرسائل", "تغيير كلمة المرور من جهاز موثوق ومراجعة جلسات الدخول", "نشر كلمة المرور القديمة", "حذف جميع التطبيقات"],
            correct: 1,
            explanation: "النشاط غير المعتاد قد يشير إلى وصول غير مصرح به، لذلك يجب تأمين الحساب ومراجعة نشاطه."
        }
    ],

    advanced: [
        {
            question: "مؤسسة لديها 100 موظف، واكتشفت أن 30 موظفًا يستخدمون كلمة المرور نفسها في أكثر من حساب. ما الخطر الأساسي؟",
            answers: ["زيادة استهلاك الإنترنت", "احتمال امتداد تأثير تسريب كلمة مرور إلى حسابات أخرى", "انخفاض مساحة التخزين", "بطء أجهزة الموظفين"],
            correct: 1,
            explanation: "إعادة استخدام كلمات المرور تجعل الحسابات مترابطة من ناحية المخاطر، وقد يؤدي تسريب بيانات حساب إلى تعريض حسابات أخرى للخطر."
        },
        {
            question: "لاحظ مسؤول الأمن محاولات تسجيل دخول غير معتادة على عدة حسابات. ما الإجراء الأكثر منطقية؟",
            answers: ["تجاهل التنبيهات", "حذف حسابات الموظفين جميعًا", "فحص سجلات الدخول وتقييم الحسابات المتأثرة وتأمينها", "إيقاف التحديثات الأمنية"],
            correct: 2,
            explanation: "تحليل سجلات الدخول يساعد على فهم النشاط وتحديد الحسابات المتأثرة قبل اتخاذ الإجراءات المناسبة."
        },
        {
            question: "موظف استقبل ملفًا من مصدر غير معروف مرتبطًا بمهمة عمل مهمة. ما القرار الأكثر أمانًا؟",
            answers: ["فتح الملف مباشرة", "إعادة إرساله للجميع", "التحقق من هوية المرسل والاستعانة بفريق الأمن لفحصه", "تعطيل برنامج الحماية"],
            correct: 2,
            explanation: "أهمية الرسالة لا تعني أن مرفقها آمن. يجب التحقق من المصدر وفحص الملفات المشبوهة قبل استخدامها."
        },
        {
            question: "موظفو مؤسسة يستطيعون الوصول إلى بيانات لا يحتاجونها في عملهم. ما أفضل حل؟",
            answers: ["منح جميع الموظفين صلاحيات متساوية", "تطبيق مبدأ أقل صلاحية (Least Privilege)", "مشاركة قاعدة البيانات مع الجميع", "إلغاء كلمات المرور"],
            correct: 1,
            explanation: "مبدأ أقل صلاحية يعني منح كل موظف الصلاحيات الضرورية فقط لأداء مهامه، مما يقلل مخاطر إساءة استخدام البيانات."
        },
        {
            question: "زادت محاولات التصيد في مؤسسة، وبعض الموظفين لا يستطيعون التمييز بين الرسائل الحقيقية والمزيفة. أي خطة أفضل على المدى الطويل؟",
            answers: ["شراء أجهزة جديدة فقط", "منع استخدام البريد الإلكتروني نهائيًا", "تدريب الموظفين وتطبيق وسائل حماية للبريد ومتابعة الحوادث الأمنية", "تغيير أسماء حسابات الموظفين"],
            correct: 2,
            explanation: "الأمن السيبراني يحتاج إلى توعية المستخدمين والتقنيات الوقائية والمتابعة المستمرة، وليس الاعتماد على أداة واحدة."
        }
    ]
};


// =====================================
// 2. Quiz Variables
// =====================================

let questions = [];
let currentQuestion = 0;
let score = 0;
let quizFinished = false;
let answerLocked = false;
let points = 0;
let pointsPerQuestion = 0;
let selectedLevel = "";
let activeStudentName = "";
let resultSaved = false;


// =====================================
// 3. Safe Storage Functions
// =====================================

function readStorageArray(key) {
    try {
        const savedData = localStorage.getItem(key);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        return Array.isArray(parsedData) ? parsedData : null;

    } catch (error) {
        console.error("Storage reading error:", error);
        return null;
    }
}


function saveStorageArray(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;

    } catch (error) {
        console.error("Storage saving error:", error);
        return false;
    }
}


// =====================================
// 4. Student Data
// =====================================

function normalizeStudentName(name) {
    return name.trim().replace(/\s+/g, " ").toLowerCase();
}


function getStudentStorageKey(type) {
    const studentKey = encodeURIComponent(
        normalizeStudentName(activeStudentName)
    );

    return `cyberSmart_${type}_${studentKey}`;
}


function loadStudentAchievements() {
    const badges = readStorageArray(
        getStudentStorageKey("badges")
    );

    const levels = readStorageArray(
        getStudentStorageKey("levels")
    );

    return {
        badges: badges || [],
        levels: levels || []
    };
}


function saveAchievements() {
    const badgesSaved = saveStorageArray(
        getStudentStorageKey("badges"),
        earnedBadges
    );

    const levelsSaved = saveStorageArray(
        getStudentStorageKey("levels"),
        completedLevels
    );

    return badgesSaved && levelsSaved;
}


let earnedBadges = [];
let completedLevels = [];


// =====================================
// 5. Shuffle Questions and Answers
// =====================================

function shuffleArray(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [
            shuffled[j],
            shuffled[i]
        ];
    }

    return shuffled;
}


function createRandomQuiz(levelQuestions) {
    const randomizedQuestions = shuffleArray(levelQuestions);

    return randomizedQuestions.map(question => {

        const randomizedAnswers = shuffleArray(
            question.answers.map((answer, originalIndex) => ({
                text: answer,
                originalIndex: originalIndex
            }))
        );

        return {
            ...question,

            answers: randomizedAnswers.map(answer => answer.text),

            correct: randomizedAnswers.findIndex(
                answer => answer.originalIndex === question.correct
            )
        };
    });
}


// =====================================
// 6. Badge System
// =====================================

function addBadge(badge) {
    if (!earnedBadges.includes(badge)) {
        earnedBadges.push(badge);
        return true;
    }

    return false;
}


function getBadgeInfo(badge) {
    const badges = {
        starter: "🌱 شارة البداية",
        excellent: "🏆 شارة المتفوق",
        professional: "👑 شارة المحترف"
    };

    return badges[badge] || "";
}


// =====================================
// 7. HTML Elements
// =====================================

const levelSelection = document.getElementById("level-selection");
const questionBox = document.querySelector(".question-box");

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

const currentLevelElement = document.getElementById("current-level");
const questionNumberElement = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");
const resultBox = document.getElementById("result-box");
const studentNameInput = document.getElementById("student-name");


// =====================================
// 8. Check Required Elements
// =====================================

const requiredElements = [
    levelSelection,
    questionBox,
    questionElement,
    answersElement,
    feedbackElement,
    nextButton,
    scoreElement,
    currentLevelElement,
    questionNumberElement,
    progressBar,
    resultBox,
    studentNameInput
];

if (requiredElements.some(element => !element)) {
    console.error(
        "Cyber Smart Error: One or more required HTML elements are missing."
    );
} else {

    // =====================================
    // 9. Start Settings
    // =====================================

    questionBox.style.display = "none";


    // =====================================
    // 10. Start Quiz
    // =====================================

    document.querySelectorAll(".level-btn").forEach(button => {

        button.addEventListener("click", () => {

            const enteredName = studentNameInput.value.trim();

            if (!enteredName) {
                alert("من فضلك اكتبي اسمك أولًا قبل بدء الاختبار.");
                studentNameInput.focus();
                return;
            }

            activeStudentName = enteredName.replace(/\s+/g, " ");

            selectedLevel = button.dataset.level;

            if (!questionSets[selectedLevel]) {
                alert("حدث خطأ في اختيار مستوى الاختبار.");
                return;
            }

            questions = createRandomQuiz(
                questionSets[selectedLevel]
            );

            const levelNames = {
                beginner: "المستوى المبتدئ",
                intermediate: "المستوى المتوسط",
                advanced: "المستوى المتقدم"
            };

            const pointsMap = {
                beginner: 10,
                intermediate: 20,
                advanced: 30
            };

            const studentData = loadStudentAchievements();

            earnedBadges = studentData.badges;
            completedLevels = studentData.levels;

            currentLevelElement.textContent =
                levelNames[selectedLevel];

            pointsPerQuestion = pointsMap[selectedLevel];

            points = 0;
            currentQuestion = 0;
            score = 0;

            quizFinished = false;
            answerLocked = false;
            resultSaved = false;

            levelSelection.style.display = "none";
            questionBox.style.display = "block";

            scoreElement.textContent = "";
            resultBox.innerHTML = "";
            resultBox.style.display = "none";

            progressBar.style.width = "0%";

            showQuestion();

        });

    });


    // =====================================
    // 11. Show Question
    // =====================================

    function showQuestion() {

        const q = questions[currentQuestion];

        answerLocked = false;

        questionElement.textContent = q.question;

        questionNumberElement.textContent =
            `السؤال ${currentQuestion + 1} من ${questions.length}`;

        progressBar.style.width =
            ((currentQuestion + 1) / questions.length * 100) + "%";

        answersElement.innerHTML = "";

        feedbackElement.textContent = "";

        resultBox.style.display = "none";

        nextButton.style.display = "none";
        nextButton.textContent = "السؤال التالي";

        q.answers.forEach((answer, index) => {

            const button = document.createElement("button");

            button.textContent = answer;
            button.className = "answer-btn";

            button.addEventListener("click", () => {
                checkAnswer(index);
            });

            answersElement.appendChild(button);

        });

    }


    // =====================================
    // 12. Check Answer
    // =====================================

    function checkAnswer(selectedIndex) {

        if (answerLocked || quizFinished) {
            return;
        }

        answerLocked = true;

        const q = questions[currentQuestion];
        const correctIndex = q.correct;

        const buttons = answersElement.querySelectorAll("button");

        buttons.forEach((button, index) => {

            button.disabled = true;

            if (index === correctIndex) {
                button.classList.add("correct-answer");
            }

            if (
                index === selectedIndex &&
                selectedIndex !== correctIndex
            ) {
                button.classList.add("wrong-answer");
            }

        });

        if (selectedIndex === correctIndex) {

            score++;
            points += pointsPerQuestion;

            feedbackElement.style.color = "#00e676";

            feedbackElement.textContent =
                "إجابة صحيحة! أحسنت 🎉 " + q.explanation;

        } else {

            feedbackElement.style.color = "#ff7777";

            feedbackElement.textContent =
                "إجابة غير صحيحة. الإجابة الصحيحة: " +
                q.answers[correctIndex] + ". " +
                q.explanation;

        }

        nextButton.style.display = "inline-block";

        if (currentQuestion === questions.length - 1) {
            nextButton.textContent = "عرض النتيجة";
        }

    }


    // =====================================
    // 13. Save Quiz Result
    // =====================================

    function saveQuizResult(percentage) {

        if (resultSaved) {
            return true;
        }

        const results = readStorageArray("cyberSmartResults");

        if (results === null) {
            alert(
                "تعذر قراءة نتائج الاختبارات المحفوظة. لم يتم استبدال البيانات القديمة."
            );

            return false;
        }

        const result = {
            studentName: activeStudentName,
            level: selectedLevel,
            score: score,
            totalQuestions: questions.length,
            percentage: percentage,
            points: points,
            date: new Date().toLocaleString("ar-EG"),
            timestamp: Date.now()
        };

        results.push(result);

        const saved = saveStorageArray(
            "cyberSmartResults",
            results
        );

        if (saved) {
            resultSaved = true;
        } else {
            alert(
                "تعذر حفظ النتيجة على هذا الجهاز. يرجى التأكد من مساحة التخزين وإعدادات المتصفح."
            );
        }

        return saved;
    }


    // =====================================
    // 14. Finish Quiz
    // =====================================

    function finishQuiz() {

        if (quizFinished) {
            return;
        }

        quizFinished = true;

        questionElement.textContent = "انتهى الاختبار!";

        answersElement.innerHTML = "";

        feedbackElement.textContent =
            "أحسنت! لقد أكملت الاختبار بنجاح.";

        feedbackElement.style.color = "#00e5ff";

        const percentage = Math.round(
            (score / questions.length) * 100
        );

        const resultWasSaved = saveQuizResult(percentage);

        let evaluation = "";

        if (percentage >= 90) {
            evaluation = "ممتاز! أداء رائع 🌟";
        } else if (percentage >= 75) {
            evaluation = "جيد جدًا! استمر في التقدم 👏";
        } else if (percentage >= 50) {
            evaluation = "جيد! يمكنك تحسين مستواك بالمزيد من التعلم 💪";
        } else {
            evaluation = "لا تستسلم! راجع الدروس وحاول مرة أخرى 📚";
        }


        // Starter Badge

        const newBadges = [];

        if (addBadge("starter")) {
            newBadges.push("starter");
        }


        // Excellent Badge

        if (percentage >= 90 && addBadge("excellent")) {
            newBadges.push("excellent");
        }


        // Completed Levels

        if (!completedLevels.includes(selectedLevel)) {
            completedLevels.push(selectedLevel);
        }


        // Professional Badge

        if (
            completedLevels.includes("beginner") &&
            completedLevels.includes("intermediate") &&
            completedLevels.includes("advanced") &&
            addBadge("professional")
        ) {
            newBadges.push("professional");
        }


        // Save Student Achievements

        const achievementsSaved = saveAchievements();


        // Display New Badges

        const newBadgesHTML = newBadges.length > 0
            ? newBadges
                .map(badge => `<p>🎉 حصلتِ على ${getBadgeInfo(badge)}</p>`)
                .join("")
            : "<p>استمري في التعلم للحصول على إنجازات جديدة!</p>";


        // Display All Badges

        const badgesHTML = earnedBadges
            .map(badge => `<p>${getBadgeInfo(badge)}</p>`)
            .join("");


        // Display Result

        resultBox.innerHTML = `
            <h3>نتيجة الاختبار</h3>

            <p>اسم الطالب/ة: ${escapeHTML(activeStudentName)}</p>

            <p>درجتك: ${score} من ${questions.length}</p>

            <p>النسبة المئوية: ${percentage}%</p>

            <p>النقاط التي حصلتِ عليها: ${points} نقطة</p>

            <p>${evaluation}</p>

            <hr>

            <h3>الإنجازات الجديدة</h3>

            ${newBadgesHTML}

            <h3>الشارات التي حصلتِ عليها</h3>

            ${badgesHTML}

            ${
                resultWasSaved
                    ? "<p>✅ تم حفظ نتيجة الاختبار.</p>"
                    : "<p>⚠️ لم يتم حفظ نتيجة الاختبار.</p>"
            }

            ${
                achievementsSaved
                    ? ""
                    : "<p>⚠️ تعذر حفظ بعض الإنجازات على هذا الجهاز.</p>"
            }
        `;

        resultBox.style.display = "block";

        scoreElement.textContent = "";

        nextButton.textContent = "اختيار مستوى آخر";

        nextButton.style.display = "inline-block";

    }


    // =====================================
    // 15. Escape HTML
    // =====================================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => {

            const characters = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return characters[character];

        });

    }


    // =====================================
    // 16. Next Question
    // =====================================

    function nextQuestion() {

        if (!answerLocked && !quizFinished) {
            return;
        }

        if (quizFinished) {

            questionBox.style.display = "none";

            levelSelection.style.display = "block";

            scoreElement.textContent = "";

            resultBox.innerHTML = "";

            resultBox.style.display = "none";

            progressBar.style.width = "0%";

            return;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            finishQuiz();

        }

    }


    // =====================================
    // 17. Next Button Event
    // =====================================

    nextButton.addEventListener("click", nextQuestion);

}
