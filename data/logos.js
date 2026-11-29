// قاموس شعارات الأندية الرسمية (PNG سريع ومفتوح)
const clubLogos = {
    "ريال مدريد": "https://api-sports.io",
    "برشلونة": "https://api-sports.io",
    "أتلتيكو مدريد": "https://api-sports.io",
    "إشبيلية": "https://api-sports.io",
    "فالنسيا": "https://api-sports.io",
    "ليفربول": "https://api-sports.io",
    "مانشستر سيتي": "https://api-sports.io",
    "مانشستر يونايتد": "https://api-sports.io",
    "أرسنال": "https://api-sports.io",
    "تشيلسي": "https://api-sports.io",
    "توتنهام": "https://api-sports.io",
    "بايرن ميونخ": "https://api-sports.io",
    "بوروسيا دورتموند": "https://api-sports.io",
    "باريس سان جيرمان": "https://api-sports.io",
    "موناكو": "https://api-sports.io",
    "ليون": "https://api-sports.io",
    "يوفنتوس": "https://api-sports.io",
    "إنتر ميلان": "https://api-sports.io",
    "ميلان": "https://api-sports.io",
    "روما": "https://api-sports.io",
    "نابولي": "https://api-sports.io",
    "فيورنتينا": "https://api-sports.io",
    "الأهلي": "https://api-sports.io",
    "الزمالك": "https://api-sports.io",
    "المقاولون العرب": "https://api-sports.io",
    "بيراميدز": "https://api-sports.io",
    "النصر": "https://api-sports.io",
    "الهلال": "https://api-sports.io",
    "الاتحاد": "https://api-sports.io",
    "إنتر ميامي": "https://api-sports.io",
    "أياكس": "https://api-sports.io",
    "بنفيكا": "https://api-sports.io",
    "بورتو": "https://api-sports.io",
    "سبورتينغ لشبونة": "https://api-sports.io",
    "بازل": "https://api-sports.io",
    "سانتوس": "https://api-sports.io"
};

function getClubLogoHTML(clubName) {
    const cleanName = clubName.trim();
    const logoUrl = clubLogos[cleanName];
    if (logoUrl) {
        return `<img src="${logoUrl}" alt="${cleanName}" onerror="this.outerHTML='<div style=font-size:24px;margin-bottom:4px>🛡️</div>'" style="width:38px; height:38px; object-fit:contain; display:block; margin:0 auto 6px auto; background:#fff; padding:3px; border-radius:8px;">`;
    }
    return `<div style="font-size:24px; margin-bottom:4px;">🛡️</div>`;
}
