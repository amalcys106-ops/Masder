// بيانات الأسئلة والإجابات
const questions = [
    {
        question: "أين تقع مدينة مصدر؟",
        answers: [
            "دبي، الإمارات العربية المتحدة",
            "أبو ظبي، الإمارات العربية المتحدة",
            "الرياض، المملكة العربية السعودية",
            "الدوحة، قطر"
        ],
        correctAnswer: 1,
        explanation: "مدينة مصدر تقع في أبو ظبي، الإمارات العربية المتحدة، وهي أول مدينة خالية من التلوث والنفايات."
    },
    {
        question: "ما هو مصدر الطاقة الرئيسي في مدينة مصدر؟",
        answers: [
            "الطاقة النووية",
            "الطاقة الشمسية",
            "الطاقة الكهرومائية",
            "الغاز الطبيعي"
        ],
        correctAnswer: 1,
        explanation: "تعتمد مدينة مصدر بشكل أساسي على الطاقة الشمسية النظيفة والمستدامة."
    },
    {
        question: "ما نوع السيارات المستخدمة في مدينة مصدر؟",
        answers: [
            "سيارات تعمل بالبنزين",
            "سيارات تعمل بالديزل",
            "سيارات كهربائية",
            "سيارات تعمل بالغاز الطبيعي"
        ],
        correctAnswer: 2,
        explanation: "تستخدم مدينة مصدر السيارات الكهربائية الصديقة للبيئة للحفاظ على نظافة الهواء."
    },
    {
        question: "ما هي الكلمة التي تصف مدينة مصدر من حيث المخلفات والتلوث؟",
        answers: [
            "مدينة عادية",
            "مدينة ملوثة",
            "مدينة خالية من التلوث والنفايات",
            "مدينة صناعية"
        ],
        correctAnswer: 2,
        explanation: "مدينة مصدر هي أول مدينة خالية من التلوث والنفايات، وتعتمد على مبادئ التنمية المستدامة."
    },
    {
        question: "ما هي القيمة التي تعكسها مدينة مصدر من فكر الشيخ زايد؟",
        answers: [
            "الاهتمام بالتجارة فقط",
            "الاهتمام بالبيئة وتوفير الحياة الكريمة للأجيال القادمة",
            "الاهتمام بالعمارة القديمة",
            "الاهتمام بالسياحة الجماعية"
        ],
        correctAnswer: 1,
        explanation: "تعكس مدينة مصدر قيم الشيخ زايد في الاهتمام بالبيئة والحفاظ عليها للأجيال القادمة."
    }
];

// متغيرات اللعبة
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let gameStarted = false;

// عناصر DOM
const welcomeScreen = document.getElementById('welcomeScreen');
const gameScreen = document.getElementById('gameScreen');
const resultsScreen = document.getElementById('resultsScreen');
const loadingScreen = document.getElementById('loadingScreen');

// دالة بدء اللعبة
function startGame() {
    gameStarted = true;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    // إخفاء شاشة الترحيب وإظهار شاشة اللعبة
    welcomeScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    // تحميل السؤال الأول
    loadQuestion();
}

// دالة تحميل السؤال
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    // تحديث السؤال
    document.getElementById('questionText').textContent = question.question;
    
    // تحديث عداد السؤال
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    
    // تحديث شريط التقدم
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // تحديث الإجابات
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        
        // إذا كان المستخدم قد أجاب على هذا السؤال من قبل
        if (userAnswers[currentQuestionIndex] !== undefined) {
            if (userAnswers[currentQuestionIndex] === index) {
                button.classList.add('selected');
            }
        }
        
        answersContainer.appendChild(button);
    });
    
    // تحديث أزرار التنقل
    updateNavigationButtons();
}

// دالة اختيار الإجابة
function selectAnswer(answerIndex) {
    const question = questions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // حفظ الإجابة
    userAnswers[currentQuestionIndex] = answerIndex;
    
    // تحديث الأزرار
    answerButtons.forEach((btn, index) => {
        btn.classList.remove('selected', 'correct', 'incorrect');
        
        if (index === answerIndex) {
            if (index === question.correctAnswer) {
                btn.classList.add('correct');
                // إضافة النقاط
                if (!userAnswers[currentQuestionIndex] || userAnswers[currentQuestionIndex] !== question.correctAnswer) {
                    score += 20;
                    document.getElementById('score').textContent = score;
                }
            } else {
                btn.classList.add('incorrect');
            }
        } else if (index === question.correctAnswer) {
            btn.classList.add('correct');
        }
        
        btn.disabled = true;
    });
    
    // إظهار زر التالي
    setTimeout(() => {
        updateNavigationButtons();
    }, 500);
}

// دالة تحديث أزرار التنقل
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // إظهار/إخفاء زر السابق
    if (currentQuestionIndex > 0) {
        prevBtn.style.display = 'block';
    } else {
        prevBtn.style.display = 'none';
    }
    
    // إظهار/إخفاء زر التالي أو إنهاء اللعبة
    if (currentQuestionIndex < questions.length - 1) {
        nextBtn.style.display = 'block';
        nextBtn.textContent = 'السؤال التالي';
    } else if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'block';
        nextBtn.textContent = 'إنهاء اللعبة ✓';
    }
}

// دالة الانتقال للسؤال التالي
function nextQuestion() {
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert('يرجى اختيار إجابة قبل المتابعة!');
        return;
    }
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        // انتهاء اللعبة
        endGame();
    }
}

// دالة الانتقال للسؤال السابق
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// دالة إنهاء اللعبة
function endGame() {
    gameScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    // عرض النتيجة النهائية
    document.getElementById('finalScore').textContent = score;
    
    // عرض الرسالة المناسبة
    let message = '';
    if (score === 100) {
        message = '🌟 رائع جداً! أنت عبقري! لقد أجبت على جميع الأسئلة بشكل صحيح!';
    } else if (score >= 80) {
        message = '🎉 ممتاز! أنت تعرف الكثير عن مدينة مصدر!';
    } else if (score >= 60) {
        message = '👍 جيد جداً! لديك معرفة جيدة عن مدينة مصدر!';
    } else if (score >= 40) {
        message = '📚 جيد! حاول مرة أخرى لتحسين درجتك!';
    } else {
        message = '💪 لا تستسلم! حاول مرة أخرى وتعرف أكثر على مدينة مصدر!';
    }
    
    document.getElementById('messageText').textContent = message;
    
    // عرض ملخص الإجابات
    displayAnswersReview();
}

// دالة عرض ملخص الإجابات
function displayAnswersReview() {
    const reviewContainer = document.getElementById('answersReview');
    reviewContainer.innerHTML = '';
    
    questions.forEach((question, index) => {
        const userAnswerIndex = userAnswers[index];
        const isCorrect = userAnswerIndex === question.correctAnswer;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `answer-review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionText = document.createElement('div');
        questionText.className = 'review-question';
        questionText.textContent = `${index + 1}. ${question.question}`;
        
        const answerText = document.createElement('div');
        answerText.className = 'review-answer';
        
        if (userAnswerIndex !== undefined) {
            const userAnswer = question.answers[userAnswerIndex];
            const correctAnswer = question.answers[question.correctAnswer];
            
            if (isCorrect) {
                answerText.textContent = `✓ إجابتك: ${userAnswer}`;
            } else {
                answerText.textContent = `✗ إجابتك: ${userAnswer} | الإجابة الصحيحة: ${correctAnswer}`;
            }
        } else {
            answerText.textContent = 'لم تجب على هذا السؤال';
        }
        
        reviewItem.appendChild(questionText);
        reviewItem.appendChild(answerText);
        reviewContainer.appendChild(reviewItem);
    });
}

// دالة إعادة اللعبة
function restartGame() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    resultsScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    document.getElementById('score').textContent = '0';
    loadQuestion();
}

// دالة العودة للرئيسية
function goHome() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
}

// تحميل السؤال الأول عند فتح الصفحة
window.addEventListener('load', () => {
    // يمكن إضافة أي تهيئة هنا
});
