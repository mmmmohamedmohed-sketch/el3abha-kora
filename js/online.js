<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>اختبار الأونلاين | العبها كورة</title>
    <style>
        body { background: #0b111e; color: #fff; font-family: sans-serif; text-align: center; padding: 20px; }
        .box { background: #121a2b; border: 1px solid #334155; border-radius: 16px; padding: 20px; margin-bottom: 15px; }
        input { width: 90%; padding: 12px; border-radius: 10px; border: 1px solid #475569; background: #0b111e; color: #fff; font-size: 16px; text-align: center; margin-bottom: 10px; }
        button { width: 95%; padding: 14px; border-radius: 12px; border: none; font-size: 16px; font-weight: bold; cursor: pointer; color: #fff; }
        .btn-green { background: #059669; }
        .btn-orange { background: #d97706; }
        #status-box { background: #000; color: #34d399; padding: 15px; border-radius: 10px; font-size: 14px; margin-top: 15px; border: 1px solid #334155; word-break: break-all; }
    </style>
</head>
<body>

    <h2>⚡ اختبار الغرف المباشر</h2>

    <div class="box">
        <button class="btn-green" id="btn-create">1️⃣ إنشاء غرفة جديدة</button>
        <h1 id="code-show" style="color: #34d399; letter-spacing: 5px; margin: 10px 0;">----</h1>
    </div>

    <div class="box">
        <input type="number" id="room-input" placeholder="اكتب كود الغرفة هنا">
        <button class="btn-orange" id="btn-join">2️⃣ دخول الغرفة</button>
    </div>

    <div id="status-box">الحالة: في انتظار ضغطتك...</div>

    <script>
        const API_LINK = "https://supabase.co";
        const API_KEY = "sb_publishable_-XkIFiR2B_LiO8j8qGAkEw_Oh7LPGiV";

        document.getElementById("btn-create").addEventListener("click", async function() {
            const box = document.getElementById("status-box");
            const code = Math.floor(1000 + Math.random() * 9000);
            box.innerText = "⏳ جاري الاتصال لإنشاء غرفة " + code + "...";

            try {
                const res = await fetch(API_LINK, {
                    method: "POST",
                    headers: {
                        "apikey": API_KEY,
                        "Authorization": "Bearer " + API_KEY,
                        "Content-Type": "application/json",
                        "Prefer": "return=representation"
                    },
                    body: JSON.stringify({
                        id: code,
                        data: { status: "waiting", player1: "محمد" }
                    })
                });

                const result = await res.text();
                if (res.ok) {
                    document.getElementById("code-show").innerText = code;
                    document.getElementById("room-input").value = code;
                    box.innerText = "✅ تم إنشاء الغرفة بنجاح! الكود: " + code;
                } else {
                    box.innerText = "❌ خطأ من السيرفر (" + res.status + "): " + result;
                }
            } catch (e) {
                box.innerText = "❌ فشل الاتصال بالإنترنت: " + e.message;
            }
        });

        document.getElementById("btn-join").addEventListener("click", async function() {
            const box = document.getElementById("status-box");
            const code = document.getElementById("room-input").value;
            if (!code) {
                box.innerText = "⚠️ اكتب كود الغرفة الأول!";
                return;
            }
            box.innerText = "⏳ جاري البحث عن غرفة " + code + "...";

            try {
                const res = await fetch(API_LINK + "?id=eq." + code, {
                    method: "GET",
                    headers: {
                        "apikey": API_KEY,
                        "Authorization": "Bearer " + API_KEY
                    }
                });

                const result = await res.text();
                if (res.ok) {
                    box.innerText = "✅ تم الدخول للغرفة! البيانات: " + result;
                } else {
                    box.innerText = "❌ خطأ في الدخول (" + res.status + "): " + result;
                }
            } catch (e) {
                box.innerText = "❌ فشل الاتصال: " + e.message;
            }
        });
    </script>

</body>
</html>
               
