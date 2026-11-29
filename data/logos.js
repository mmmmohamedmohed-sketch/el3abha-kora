// قاموس شعارات الأندية الرسمية
const clubLogos = {
    "ريال مدريد": "https://wikimedia.org",
    "برشلونة": "https://wikimedia.org",
    "ليفربول": "https://wikimedia.org",
    "مانشستر سيتي": "https://wikimedia.org",
    "مانشستر يونايتد": "https://wikimedia.org",
    "أرسنال": "https://wikimedia.org",
    "تشيلسي": "https://wikimedia.org",
    "توتنهام": "https://wikimedia.org",
    "بايرن ميونخ": "https://wikimedia.org",
    "بوروسيا دورتموند": "https://wikimedia.org",
    "باريس سان جيرمان": "https://wikimedia.org",
    "يوفنتوس": "https://wikimedia.org",
    "إنتر ميلان": "https://wikimedia.org",
    "ميلان": "https://wikimedia.org",
    "روما": "https://wikimedia.org",
    "نابولي": "https://wikimedia.org",
    "أتلتيكو مدريد": "https://wikimedia.org",
    "الأهلي": "https://wikimedia.org",
    "الزمالك": "https://wikimedia.org",
    "النصر": "https://wikimedia.org",
    "الهلال": "https://wikimedia.org",
    "إنتر ميامي": "https://wikimedia.org",
    "أياكس": "https://wikimedia.org",
    "بنفيكا": "https://wikimedia.org",
    "بورتو": "https://wikimedia.org",
    "سبورتينغ لشبونة": "https://wikimedia.org",
    "بازل": "https://wikimedia.org",
    "فيورنتينا": "https://wikimedia.org",
    "المقاولون العرب": "https://wikimedia.org",
    "سانتوس": "https://wikimedia.org",
    "موناكو": "https://wikimedia.org"
};

// دالة تجيب اللوجو أو تحط أيقونة درع لو النادي مش في القائمة
function getClubLogoHTML(clubName) {
    const cleanName = clubName.trim();
    const logoUrl = clubLogos[cleanName];
    if (logoUrl) {
        return `<img src="${logoUrl}" alt="${cleanName}" style="width:36px; height:36px; object-fit:contain; display:block; margin:0 auto 5px auto; background:#fff; padding:3px; border-radius:8px;">`;
    }
    return `<div style="font-size:24px; margin-bottom:4px;">🛡️</div>`;
}
