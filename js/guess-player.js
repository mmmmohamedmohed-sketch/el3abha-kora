let shuffledPlayers = [...guessPlayersData].sort(() => Math.random() - 0.5).slice(0, 10);
let currentIdx = 0;
let score = 0;
let canClick = true;

function loadPlayer() {
    if (currentIdx >= shuffledPlayers.length) {
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.remove('hidden');
        document.getElementById('final-score').innerText = score;
        return;
    }

    canClick = true;
    const player = shuffledPlayers.at(currentIdx);
    document.getElementById('q-index').innerText = currentIdx + 1;
    
    // إخفاء التلميح للسؤال الجديد
    document.getElementById('hint-text').classList.add('hidden');
    document.getElementById('hint-btn').classList.remove('hidden');

    // رسم الأندية باللوجو والأسهم
    const chainDiv = document.getElementById('clubs-chain');
    chainDiv.innerHTML = '';
    player.clubs.forEach((club, i) => {
        const pill = document.createElement('div');
        pill.className = 'club-pill';
        const logoHTML = (typeof getClubLogoHTML === 'function') ? getClubLogoHTML(club) : '';
        pill.innerHTML = `${logoHTML}<div>${club}</div>`;
        chainDiv.appendChild(pill);

        if (i < player.clubs.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'arrow';
            arrow.innerText = '⬅️';
            chainDiv.appendChild(arrow);
        }
    });

    // رسم الاختيارات
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    player.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn, player.answer);
        optionsDiv.appendChild(btn);
    });
}

function showHint() {
    const player = shuffledPlayers.at(currentIdx);
    const hintBox = document.getElementById('hint-text');
    hintBox.innerText = "💡 تلميح: " + player.hint;
    hintBox.classList.remove('hidden');
    document.getElementById('hint-btn').classList.add('hidden');
}

function checkAnswer(selected, btn, correct) {
    if (!canClick) return;
    canClick = false;

    const allBtns = document.querySelectorAll('.opt-btn');
    if (selected === correct) {
        btn.classList.add('correct');
        score++;
        document.getElementById('score').innerText = score;
    } else {
        btn.classList.add('wrong');
        allBtns.item(correct).classList.add('correct');
    }

    setTimeout(() => {
        currentIdx++;
        loadPlayer();
    }, 800);
}

loadPlayer();
