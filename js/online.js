<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تجربة الأونلاين | العبها كورة</title>
    <style>
        body { background: #0b111e; color: #fff; font-family: sans-serif; text-align: center; padding: 20px; }
        .box { background: #121a2b; border: 1px solid #334155; border-radius: 16px; padding: 20px; margin-bottom: 15px; }
        input { width: 90%; padding: 12px; border-radius: 10px; border: 1px solid #475569; background: #0b111e; color: #fff; font-size: 16px; text-align: center; margin-bottom: 10px; }
        button { width: 95%; padding: 14px; border-radius: 12px; border: none; font-size: 16px; font-weight: bold; cursor: pointer; color: #fff; }
        .btn-green { background: #059669; }
        .btn-orange { background: #d97706; }
        #log { background: #000; color: #34d399; padding: 12px; border-radius: 10px; font-size: 13px; text-align: right; direction: ltr; margin-top: 15px; word-break: break-all; }
    </style>
</head>
<body>

    <h2>🧪 اختبار غرفة الأونلاين السريع</h2>

    <div class="box">
        <h3>1️⃣ إنشاء غرفة</h3>
        <button class="btn-green" onclick="testCreate()">اعمل غرفة دلوقتي</button>
        <h1 id="code-show" style="color: #34d399; letter-spacing: 5px;">----</h1>
    </div>

    <div class="box">
        <h3>2️⃣ دخول غرفة</h3>
        <input type="number" id="room-input" placeholder="اكتب الكود اللي طلع فوق">
        <button class="btn-orange" onclick="testJoin()">ادخل الغرفة</button>
    </div>

    <div id="log">حالة الاتصال: جاهز للتجربة...</div>

    <script>
        const URL = "https://supabase.co";
        const KEY = "sb_publishable_-XkIFiR2B_LiO8j8qGAkEw_Oh7LPGiV";

        function log(msg) {
            document.getElementById('log').innerText = msg;
        }

        async function testCreate() {
            const code = Math.floor(1000 + Math.random() * 9000);
            log("جاري إنشاء غرفة رقم " + code + " ...");

            try {
                const response = await fetch(URL, {
                    method: "POST",
                    headers: {
                        "apikey": KEY,
                        "Authorization": "Bearer " + KEY,
                        "Content-Type": "application/json",
                        "Prefer": "return=representation"
                    },
                    body: JSON.stringify({
                        id: code,
                        data: { status: "waiting", player1: "محمد" }
                    })
                });

                const text = await response.text();
                if (response.ok) {
                    document.getElementById('code-show').innerText = code;
                    document.getElementById('room-input').value = code;
                    log("✅ نجح الإنشاء! رد السيرفر: " + text);
                } else {
                    log("❌ السيرفر رفض الإنشاء (" + response.status + "): " + text);
                }
            } catch (error) {
                log("❌ خطأ شبكة: " + error.message);
            }
        }

        async function testJoin() {
            const code = document.getElementById('room-input').value;
            if (!code) return alert("اكتب الكود الأول!");
            log("جاري البحث عن غرفة " + code + " ...");

            try {
                const response = await fetch(URL + "?id=eq." + code, {
                    method: "GET",
                    headers: {
                        "apikey": KEY,
                        "Authorization": "Bearer " + KEY
                    }
                });

                const text = await response.text();
                if (response.ok) {
                    log("✅ نجح الدخول! بيانات الغرفة: " + text);
                } else {
                    log("❌ فشل الدخول (" + response.status + "): " + text);
                }
            } catch (error) {
                log("❌ خطأ شبكة أثناء الدخول: " + error.message);
            }
        }
    </script>

</body>
</html>
              
