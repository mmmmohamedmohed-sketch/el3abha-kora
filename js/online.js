const SUPABASE_URL = "https://supabase.co";
const SUPABASE_KEY = "sb_publishable_-XkIFiR2B_LiO8j8qGAkEw_Oh7LPGiV";

const headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "resolution=merge-duplicates,return=representation"
};

let roomCode = "";
let myRole = "";
let myName = "";
let currentQ = 0;
let myScore = 0;
let matchQuestions = [];
let canAnswer = true;
let pollInterval = null;
const totalQuestions = 7;

window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('room')) {
        document.getElementById('join-code').value = params.get('room');
    }
};

async function createRoom() {
    myName = document.getElementById('create-name').value.trim() || "لاعب 1";
    roomCode = Math.floor(1000 + Math.random() * 9000).toString();
    myRole = "p1";

    matchQuestions = speed30Questions.slice().sort(() => Math.random() - 0.5).slice(0, totalQuestions);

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
        const res = await fetch(SUPABASE_URL, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ id: Number(roomCode), data: roomData })
        });

        if (!res.ok) throw new Error("خطأ في السيرفر");

        document.getElementById('display-code').innerText = roomCode;
        startListening();
    } catch (err) {
        alert("مشكلة في الاتصال: " + err.message);
        document.getElementById('wait-screen').classList.add('hidden');
        document.getElementById('lobby-screen').classList.remove('hidden');
    }
}

async function joinRoom() {
    myName = document.getElementById('join-name').value.trim() || "لاعب 2";
    roomCode = document.getElementById('join-code').value.trim();

    if (roomCode.length !== 4) {
        alert("اكتب كود الغرفة المكون من 4 أرقام الأول!");
        return;
    }

    try {
        const res = await fetch(`${SUPABASE_URL}?id=eq.${roomCode}&select=*`, {
            method: 'GET',
            headers: headers
        });
        const rows = await res.json();

        if (!rows || rows.length === 0) {
            alert("مفيش غرفة بالكود ده! تأكد من الرقم.");
            return;
        }

        const roomData = rows.at(0).data;
        if (roomData.p2) {
            alert("الغرفة دي فيها اتنين بيلعبوا بالفعل!");
            return;
        }

        myRole = "p2";
        matchQuestions = roomData.questions;

        roomData.p2 = { name: myName, score: 0, done: false };
        roomData.status = "playing";

        const updateRes = await fetch(SUPABASE_URL, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ id: Number(roomCode), data: roomData })
        });

        if (!updateRes.ok) throw new Error("فشل الدخول للغرفة");

        startListening();
    } catch (err) {
        alert("خطأ أثناء الدخول: " + err.message);
    }
}

function startListening() {
    if (pollInterval) clearInterval(pollInterval);

    pollInterval = setInterval(async () => {
        try {
            const res = await fetch(`${SUPABASE_URL}?id=eq.${roomCode}&select=*`, {
                method: 'GET',
                headers: headers
            });
            const rows = await res.json();
            if (!rows || rows.length === 0) return;

            const data = rows.at(0).data;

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

async function updateMyState(updates) {
    const res = await fetch(`${SUPABASE_URL}?id=eq.${roomCode}&select=*`, {
        method: 'GET',
        headers: headers
    });
    const rows = await res.json();
    if (!rows || rows.length === 0) return;

    const roomData = rows.at(0).data;
    if (myRole === "p1") {
        roomData.p1 = { ...roomData.p1, ...updates };
    } else {
        roomData.p2 = { ...roomData.p2, ...updates };
    }

    await fetch(SUPABASE_URL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ id: Number(roomCode), data: roomData })
    });
}

function loadQuestion() {
    if (currentQ >= totalQuestions) {
        updateMyState({ done: true });
        document.getElementById('question').innerText = "⏳ خلصت أسئلتك! في انتظار منافسك يخلص...";
        document.getElementById('options').innerHTML = "";
        return;
    }

    canAnswer = true;
    document.getElementById('q-num').innerText = currentQ + 1;
    const qObj = matchQuestions.at(currentQ);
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

    const correctIdx = matchQuestions.at(currentQ).answer;
    const allBtns = document.querySelectorAll('.opt-btn');

    if (selectedIdx === correctIdx) {
        btn.classList.add('correct');
        myScore++;
        updateMyState({ score: myScore });
    } else {
        btn.classList.add('wrong');
        allBtns.item(correctIdx).classList.add('correct');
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
               
