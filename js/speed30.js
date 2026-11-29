let timeLeft = 30;
let score = 0;
let timerInterval;
let shuffledQuestions = [];
let currentIndex = 0;
let canAnswer = true;

function startGame() {
    timeLeft = 30;
    score = 0;
    currentIndex = 0;
    canAnswer = true;

    // خلط الأسئلة عشوائياً في كل مرة
    shuffledQuestions = [...speed30Questions].sort(() => Math.random() - 0.5);

    document.getElementById('timer').innerText = timeLeft;
    document.getElementById('score').innerText = score;

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.add('hidden');
    document.getElementById('play-screen').classList.remove('hidden');

    showQuestion();

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function showQuestion() {
    if (currentIndex >= shuffledQuestions.length) {
        shuffledQuestions = [...speed30Questions].sort(() => Math.random() - 0.5);
        currentIndex = 0;
    }

    canAnswer = true;
    const qObj = shuffledQuestions[currentIndex];
    document.getElementById('question').innerText = qObj.q;

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    qObj.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    if (!canAnswer) return;
    canAnswer = false;

    const correctIndex = shuffledQuestions[currentIndex].answer;
    const allBtns = document.querySelectorAll('.opt-btn');

    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score++;
        document.getElementById('score').innerText = score;
    } else {
        btnElement.classList.add('wrong');
        allBtns[correctIndex].classList.add('correct');
    }

    setTimeout(() => {
        currentIndex++;
        showQuestion();
    }, 450);
}

function endGame() {
    clearInterval(timerInterval);
    document.getElementById('play-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = score;

    let rank = "";
    if (score >= 10) rank = "🔥 عالمي! أنت موسوعة كروية متحركة";
    else if (score >= 6) rank = "⚽ حريف! مستواك ممتاز جداً";
    else rank = "🏃‍♂️ محتاج تسخين أكتر، جرب تاني!";

    document.getElementById('rank-text').innerText = rank;
}

function shareScore() {
    const text = `⚽ عملت ${score} نقطة في تحدي الـ 30 ثانية على موقع (العبها كورة)! تقدر تكسر رقمي؟ 🔥\nالعب من هنا: ${window.location.origin}`;
    if (navigator.share) {
        navigator.share({ title: 'العبها كورة', text: text });
    } else {
        navigator.clipboard.writeText(text);
        alert('تم نسخ النتيجة والرابط! ابعتها لصاحبك على واتساب دلوقتي 🔥');
    }
}
  
