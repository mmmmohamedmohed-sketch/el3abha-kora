// شعارات الأندية المرسومة بالكود (تعمل بسرعة البرق وبدون أي روابط خارجية)
const clubColors = {
    "ريال مدريد": { bg: "#ffffff", border: "#f59e0b", stripe: "#1d4ed8", text: "#1e293b", code: "RMA" },
    "برشلونة": { bg: "#1e3a8a", border: "#fbbf24", stripe: "#dc2626", text: "#ffffff", code: "FCB" },
    "أتلتيكو مدريد": { bg: "#dc2626", border: "#1e3a8a", stripe: "#ffffff", text: "#1e293b", code: "ATM" },
    "ليفربول": { bg: "#dc2626", border: "#fbbf24", stripe: "#b91c1c", text: "#ffffff", code: "LIV" },
    "مانشستر سيتي": { bg: "#38bdf8", border: "#ffffff", stripe: "#0284c7", text: "#0f172a", code: "MCI" },
    "مانشستر يونايتد": { bg: "#dc2626", border: "#facc15", stripe: "#000000", text: "#ffffff", code: "MUN" },
    "أرسنال": { bg: "#ef4444", border: "#fbbf24", stripe: "#ffffff", text: "#0f172a", code: "ARS" },
    "تشيلسي": { bg: "#1d4ed8", border: "#ffffff", stripe: "#1e40af", text: "#ffffff", code: "CHE" },
    "توتنهام": { bg: "#ffffff", border: "#1e293b", stripe: "#e2e8f0", text: "#0f172a", code: "TOT" },
    "بايرن ميونخ": { bg: "#dc2626", border: "#ffffff", stripe: "#2563eb", text: "#ffffff", code: "FCB" },
    "بوروسيا دورتموند": { bg: "#facc15", border: "#000000", stripe: "#000000", text: "#000000", code: "BVB" },
    "باريس سان جيرمان": { bg: "#1e3a8a", border: "#dc2626", stripe: "#dc2626", text: "#ffffff", code: "PSG" },
    "موناكو": { bg: "#dc2626", border: "#fbbf24", stripe: "#ffffff", text: "#0f172a", code: "ASM" },
    "يوفنتوس": { bg: "#000000", border: "#ffffff", stripe: "#ffffff", text: "#000000", code: "JUV" },
    "إنتر ميلان": { bg: "#1d4ed8", border: "#fbbf24", stripe: "#000000", text: "#ffffff", code: "INT" },
    "ميلان": { bg: "#dc2626", border: "#000000", stripe: "#000000", text: "#ffffff", code: "ACM" },
    "روما": { bg: "#881337", border: "#f59e0b", stripe: "#f59e0b", text: "#ffffff", code: "ASR" },
    "نابولي": { bg: "#0284c7", border: "#ffffff", stripe: "#38bdf8", text: "#ffffff", code: "NAP" },
    "فيورنتينا": { bg: "#6d28d9", border: "#ffffff", stripe: "#7c3aed", text: "#ffffff", code: "FIO" },
    "الأهلي": { bg: "#dc2626", border: "#fbbf24", stripe: "#991b1b", text: "#ffffff", code: "ASC" },
    "الزمالك": { bg: "#ffffff", border: "#dc2626", stripe: "#dc2626", text: "#0f172a", code: "ZSC" },
    "النصر": { bg: "#facc15", border: "#1d4ed8", stripe: "#1d4ed8", text: "#1e3a8a", code: "NSR" },
    "الهلال": { bg: "#1d4ed8", border: "#ffffff", stripe: "#3b82f6", text: "#ffffff", code: "HIL" },
    "إنتر ميامي": { bg: "#f472b6", border: "#000000", stripe: "#000000", text: "#ffffff", code: "MIA" },
    "أياكس": { bg: "#ffffff", border: "#dc2626", stripe: "#dc2626", text: "#0f172a", code: "AJX" },
    "بنفيكا": { bg: "#dc2626", border: "#fbbf24", stripe: "#ffffff", text: "#0f172a", code: "SLB" },
    "بورتو": { bg: "#1d4ed8", border: "#fbbf24", stripe: "#ffffff", text: "#0f172a", code: "FCP" },
    "سبورتينغ لشبونة": { bg: "#059669", border: "#fbbf24", stripe: "#ffffff", text: "#064e3b", code: "SCP" },
    "بازل": { bg: "#dc2626", border: "#fbbf24", stripe: "#1d4ed8", text: "#ffffff", code: "FCB" },
    "سانتوس": { bg: "#ffffff", border: "#000000", stripe: "#000000", text: "#0f172a", code: "SAN" }
};

function getClubLogoHTML(clubName) {
    const c = clubColors[clubName.trim()] || { bg: "#334155", border: "#94a3b8", stripe: "#475569", text: "#ffffff", code: "⚽" };
    return `
    <svg width="42" height="46" viewBox="0 0 100 110" style="display:block; margin:0 auto 5px auto; filter: drop-shadow(0 3px 5px rgba(0,0,0,0.4));">
        <path d="M50 5 L92 20 L92 58 C92 85 50 105 50 105 C50 105 8 85 8 58 L8 20 Z" fill="${c.bg}" stroke="${c.border}" stroke-width="6"/>
        <rect x="36" y="12" width="28" height="86" fill="${c.stripe}" opacity="0.85"/>
        <rect x="18" y="42" width="64" height="26" rx="6" fill="${c.bg}" stroke="${c.border}" stroke-width="3"/>
        <text x="50" y="60" font-family="sans-serif" font-size="18" font-weight="900" fill="${c.text}" text-anchor="middle">${c.code}</text>
    </svg>`;
    }
        
