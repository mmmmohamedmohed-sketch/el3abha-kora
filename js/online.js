// ربط بسيرفر Firebase الخاص بك
const firebaseConfig = {
    databaseURL: "https://firebaseio.com"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.database();

let roomCode = "";
let myRole = "";
let myName = "";
let currentQ = 0;
let myScore = 0;
let matchQuestions = [];
let canAnswer = true;
const totalQuestions = 7;

// قراءة الكود لو جاي من رابط مباشر
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('room')) {
        document.getElementById('join-code').value = params.get('room');
    }
});

function createRoom() {
    myName = document.getElementById('player-name').value.trim() || "لاعب 1";
    roomCode = Math.floor(1000 + Math.random() * 9000).toString();
    myRole = "p1";

    // التحقق من وجود ملف الأسئلة
    if (typeof speed30Questions === 'undefined') {
        alert("خطأ: ملف الأسئلة مش محمل! تأكد من وجود data/speed30-data.js");
        return;
    }

    matchQuestions = [...speed30Questions].sort(() => Math.random() - 0.5).slice(0, totalQuestions);

    // إظهار شاشة الانتظار فوراً
    document.getElementById('lobby-screen').classList.add('hidden');
    document.getElementById('wait-screen').classList.remove('hidden');
    document.getElementById('display-code').innerText = "جاري الإنشاء...";

    db.ref('rooms/' + roomCode).set({
        p1: { name: myName, score: 0, done: false },
        p2: null,
        questions: matchQuestions,
        status: "waiting"
    }).then(() => {
        document.getElementById('display-code').innerText = roomCode;
        listenToRoom();
    }).catch((error) => {
        alert("مشكلة في الاتصال بالسيرفر: " + error.message);
        document.getElementById('wait-screen').classList.add('hidden');
        document.getElementById('lobby-screen').classList.remove('hidden');
    });
}

function joinRoom() {
    myName = document.getElementById('player-name').value.trim() || "لاعب 2";
    roomCode = document.getElementById('join-code').value.trim();

    if (roomCode.length !== 4) {
        alert("من فضلك اكتب كود الغرفة المكون من 4 أرقام!");
        return;
    }

    db.ref('rooms/' + roomCode).once('value').then((snapshot) => {
        const data = snapshot.val();
        if (!data) {
            alert("الغرفة غير موجودة! تأكد من الكود.");
            return;
        }
        if (data.p2) {
            alert("الغرفة مكتملة بالفعل!");
            return;
        }

        myRole = "p2";
        matchQuestions = data.questions;

        db.ref('rooms/' + roomCode).update({
            p2: { name: myName, score: 0, done: false },
            status: "playing"
        }).then(() => {
            listenToRoom();
        });
    }).catch((error) => {
        alert("خطأ أثناء الدخول: " + error.message);
    });
}

function listenToRoom() {
    db.ref('rooms/' + roomCode).on('value', (snapshot) => {
        const data = snapshot.val();
        if (!data) return;

        if (data.status === "playing") {
            document.getElementById('wait-screen').classList.add('hidden');
            document.getElementById('lobby-screen').classList.add('hidden');
            
            if (document.getElementById('match-screen').classList.contains('hidden') && 
                document.getElementById('result-screen').classList.contains('hidden')) {
                startMatch(data);
            }
        }

        if (data.p1 && data.p2) {
            document.getElementById('p1-name').innerText = data.p1.name;
            document.getElementById('p1-score').innerText = data.p1.score;
            document.getElementById('p2-name').innerText = data.p2.name;
            document.getElementById('p2-score').innerText = data.p2.score;

            if (data.p1.done && data.p2.done) {
                showFinalResult(data);
            }
        }
    });
}

function startMatch(data) {
    document.getElementById('match-screen').classList.remove('hidden');
    currentQ = 0;
    myScore = 0;
    loadQuestion();
}

function loadQuestion() {
    if (currentQ >= totalQuestions) {
        db.ref(`rooms/${roomCode}/${myRole}/done`).set(true);
        document.getElementById('question').innerText = "⏳ خلصت أسئلتك! في انتظار منافسك يخلص...";
        document.getElementById('options').innerHTML = "";
        return;
    }

    canAnswer = true;
    document.getElementById('q-num').innerText = currentQ + 1;
    const qObj = matchQuestions[currentQ];
    document.getElementById('question').innerText = qObj.q;

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    qObj.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => submitAnswer(idx, btn);
        optionsDiv.appendChild(btn);
    });
}

function submitAnswer(selectedIdx, btn) {
    if (!canAnswer) return;
    canAnswer = false;

    const correctIdx = matchQuestions[currentQ].answer;
    const allBtns = document.querySelectorAll('.opt-btn');

    if (selectedIdx === correctIdx) {
        btn.classList.add('correct');
        myScore++;
        db.ref(`rooms/${roomCode}/${myRole}/score`).set(myScore);
    } else {
        btn.classList.add('wrong');
        allBtns[correctIdx].classList.add('correct');
    }

    setTimeout(() => {
        currentQ++;
        loadQuestion();
    }, 600);
}

function showFinalResult(data) {
    document.getElementById('match-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    const s1 = data.p1.score;
    const s2 = data.p2.score;
    document.getElementById('final-summary').innerText = `${data.p1.name} (${s1})  🆚  (${s2}) ${data.p2.name}`;

    if (s1 === s2) {
        document.getElementById('winner-emoji').innerText = "🤝";
        document.getElementById('winner-text').innerText = "تعادل مثير!";
    } else if ((myRole === "p1" && s1 > s2) || (myRole === "p2" && s2 > s1)) {
        document.getElementById('winner-emoji').innerText = "👑";
        document.getElementById('winner-text').innerText = "مبروك يا بطل! كسبت التحدي 🔥";
    } else {
        document.getElementById('winner-emoji').innerText = "😅";
        document.getElementById('winner-text').innerText = "هاردلك! صاحبك كسب الماتش ده";
    }
}

function shareRoom() {
    const link = `${window.location.origin}/games/online-1v1.html?room=${roomCode}`;
    const text = `⚔️ بتحداك في ماتش كورة لايف (1 ضد 1) على موقع (العبها كورة)!\nكود الغرفة: ${roomCode}\nادخل من اللينك ده فوراً: ${link}`;
    if (navigator.share) {
        navigator.share({ title: 'تحدي العبها كورة', text: text });
    } else {
        navigator.clipboard.writeText(text);
        alert('تم نسخ رابط الغرفة والكود! ابعته لصاحبك على واتساب دلوقتي 🔥');
    }
        }
