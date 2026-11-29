const DB_URL = "https://firebaseio.com";

let roomCode = "";
let myRole = "";
let myName = "";
let currentQ = 0;
let myScore = 0;
let matchQuestions = [];
let canAnswer = true;
let pollInterval = null;
const totalQuestions = 7;

// قراءة الكود لو جاي من رابط مباشر
window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('room')) {
        document.getElementById('join-code').value = params.get('room');
    }
};

// أمر إنشاء غرفة جديدة
async function createRoom() {
    myName = document.getElementById('create-name').value.trim() || "لاعب 1";
    roomCode = Math.floor(1000 + Math.random() * 9000).toString();
    myRole = "p1";

    matchQuestions = [...speed30Questions].sort(() => Math.random() - 0.5).slice(0, totalQuestions);

    document.getElementById('lobby-screen').classList.add('hidden');
    document.getElementById('wait-screen').classList.remove('hidden');
    document.getElementById('display-code').innerText = "...";

    const roomData = {
        p1: { name: myName, score: 0, done: false },
        p2: null,
        questions: matchQuestions,
        status: "waiting"
    };

    try {
        const res = await fetch(`${DB_URL}/${roomCode}.json`, {
            method: 'PUT',
            body: JSON.stringify(roomData)
        });
        if (!res.ok) throw new Error("تأكد من إعدادات Firebase");

        document.getElementById('display-code').innerText = roomCode;
        startListening();
    } catch (err) {
        alert("حصلت مشكلة في الاتصال: " + err.message);
        document.getElementById('wait-screen').classList.add('hidden');
        document.getElementById('lobby-screen').classList.remove('hidden');
    }
}

// أمر الانضمام لغرفة موجودة
async function joinRoom() {
    myName = document.getElementById('join-name').value.trim() || "لاعب 2";
    roomCode = document.getElementById('join-code').value.trim();

    if (roomCode.length !== 4) {
        alert("اكتب كود الغرفة المكون من 4 أرقام الأول!");
        return;
    }

    try {
        const res = await fetch(`${DB_URL}/${roomCode}.json`);
        const data = await res.json();

        if (!data) {
            alert("مفيش غرفة بالكود ده! تأكد من الرقم.");
            return;
        }
        if (data.p2) {
            alert("الغرفة دي فيها اتنين بيلعبوا بالفعل!");
            return;
        }

        myRole = "p2";
        matchQuestions = data.questions;

        await fetch(`${DB_URL}/${roomCode}.json`, {
            method: 'PATCH',
            body: JSON.stringify({
                p2: { name: myName, score: 0, done: false },
                status: "playing"
            })
        });

        startListening();
    } catch (err) {
        alert("خطأ أثناء الدخول: " + err.message);
    }
}

// متابعة حالة الغرفة لايف كل ثانية
function startListening() {
    if (pollInterval) clearInterval(pollInterval);
    
    pollInterval = setInterval(async () => {
        try {
            const res = await fetch(`${DB_URL}/${roomCode}.json`);
            const data = await res.json();
            if (!data) return;

            if (data.status === "playing") {
                document.getElementById('wait-screen').classList.add('hidden');
                document.getElementById('lobby-screen').classList.add('hidden');

                if (document.getElementById('match-screen').classList.contains('hidden') &&
                    document.getElementById('result-screen').classList.contains('hidden')) {
                    document.getElementById('match-screen').classList.remove('hidden');
                    currentQ = 0;
                    myScore = 0;
                    loadQuestion();
                }
            }

            if (data.p1 && data.p2) {
                document.getElementById('p1-name').innerText = data.p1.name;
                document.getElementById('p1-score').innerText = data.p1.score;
                document.getElementById('p2-name').innerText = data.p2.name;
                document.getElementById('p2-score').innerText = data.p2.score;

                if (data.p1.done && data.p2.done) {
                    clearInterval(pollInterval);
                    showFinalResult(data);
                }
            }
        } catch (e) {}
    }, 1000);
}

function loadQuestion() {
    if (currentQ >= totalQuestions) {
        fetch(`${DB_URL}/${roomCode}/${myRole}.json`, {
            method: 'PATCH',
            body: JSON.stringify({ done: true })
        });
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
        fetch(`${DB_URL}/${roomCode}/${myRole}.json`, {
            method: 'PATCH',
            body: JSON.stringify({ score: myScore })
        });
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
                                                
