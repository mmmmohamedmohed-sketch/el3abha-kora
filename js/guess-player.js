let lives = 3;
let score = 0;
let currentIdx = 0;
let playersList = [];
let canClick = true;

function initGame() {
    lives = 3;
    score = 0;
    currentIdx = 0;
    canClick = true;
    playersList = [...guessPlayersData].sort(() => Math.random() - 0.5);

    updateStats();
    document.getElementById('end-screen').classList.add('hidden');
    document.getElementById('play-screen').classList.remove('hidden');
    loadPlayer();
}

function updateStats() {
    document.getElementById('lives').innerText = "❤️".repeat(lives) || "💔";
    document.getElementById('score').innerText = score;
}

function loadPlayer() {
    if (currentIdx >= playersList.length) {
        finishGame(true);
        return;
    }

    canClick = true;
    const player = playersList[currentIdx];

    // إخفاء التلميح القديم وإظهار زرار التلميح
    document.getElementById('hint-box').classList.add('hidden');
    document.getElementById('hint-btn').classList.remove('hidden');
    document.getElementById('hint-box').innerText = "💡 " + player.hint;

    // عرض الأندية بالترتيب
    const clubsDiv = document.getElementById('clubs-flow');
    clubsDiv.innerHTML = '';
    player.clubs.forEach((club, index) => {
        const tag = document.createElement('span');
        tag.className = 'club-tag';
        tag.innerText = club;
        clubsDiv.appendChild(tag);

        if (index < player.clubs.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'arrow';
            arrow.innerText = '⬅️';
            clubsDiv.appendChild(arrow);
        }
    });

    // عرض الاختيارات
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    player.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => checkGuess(index, btn);
        optionsDiv.appendChild(btn);
    });
}

function showHint() {
    document.getElementById('hint-btn').classList.add('hidden');
    document.getElementById('hint-box').classList.remove('hidden');
}

function checkGuess(selectedIdx, btn) {
    if (!canClick) return;
    canClick = false;

    const correctIdx = playersList[currentIdx].answer;
    const allBtns = document.querySelectorAll('.opt-btn');

    if (selectedIdx === correctIdx) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        allBtns[correctIdx].classList.add('correct');
        lives--;
    }

    updateStats();

    setTimeout(() => {
        if (lives <= 0) {
            finishGame(false);
        } else {
            currentIdx++;
            loadPlayer();
        }
    }, 800);
}

function finishGame(wonAll) {
    document.getElementById('play-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = score;

    if (wonAll) {
        document.getElementById('end-emoji').innerText = "👑";
        document.getElementById('end-title').innerText = "عاش يا عالمي! خلصت كل اللعيبة";
    } else {
        document.getElementById('end-emoji').innerText = "💥";
        document.getElementById('end-title').innerText = "خلصت محاولاتك!";
    }
}

function shareGuessScore() {
    const text = `🕵️‍♂️ خمنت ${score} لاعبين من مسيرة أنديتهم على موقع (العبها كورة)! تقدر تعرفهم؟ 🔥\nالعب من هنا: ${window.location.origin}`;
    if (navigator.share) {
        navigator.share({ title: 'العبها كورة', text: text });
    } else {
        navigator.clipboard.writeText(text);
        alert('تم نسخ النتيجة! ابعتها لصاحبك واتحداه 🔥');
    }
}

// تشغيل اللعبة أول ما الصفحة تفتح
initGame();
                           
