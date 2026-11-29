const clubLogos = {
    "ريال مدريد": "https://espncdn.com",
    "برشلونة": "https://espncdn.com",
    "أتلتيكو مدريد": "https://espncdn.com",
    "إشبيلية": "https://espncdn.com",
    "فالنسيا": "https://espncdn.com",
    "ليفربول": "https://espncdn.com",
    "مانشستر سيتي": "https://espncdn.com",
    "مانشستر يونايتد": "https://espncdn.com",
    "أرسنال": "https://espncdn.com",
    "تشيلسي": "https://espncdn.com",
    "توتنهام": "https://espncdn.com",
    "بايرن ميونخ": "https://espncdn.com",
    "بوروسيا دورتموند": "https://espncdn.com",
    "باريس سان جيرمان": "https://espncdn.com",
    "موناكو": "https://espncdn.com",
    "ليون": "https://espncdn.com",
    "يوفنتوس": "https://espncdn.com",
    "إنتر ميلان": "https://espncdn.com",
    "ميلان": "https://espncdn.com",
    "روما": "https://espncdn.com",
    "نابولي": "https://espncdn.com",
    "فيورنتينا": "https://espncdn.com",
    "الأهلي": "https://espncdn.com",
    "الزمالك": "https://espncdn.com",
    "النصر": "https://espncdn.com",
    "الهلال": "https://espncdn.com",
    "الاتحاد": "https://espncdn.com",
    "إنتر ميامي": "https://espncdn.com",
    "أياكس": "https://espncdn.com",
    "بنفيكا": "https://espncdn.com",
    "بورتو": "https://espncdn.com",
    "سبورتينغ لشبونة": "https://espncdn.com",
    "بازل": "https://espncdn.com",
    "سانتوس": "https://espncdn.com"
};

function getClubLogoHTML(clubName) {
    const cleanName = clubName.trim();
    const logoUrl = clubLogos[cleanName];
    if (logoUrl) {
        return `<img src="${logoUrl}" alt="${cleanName}" onerror="this.outerHTML='<div style=font-size:24px;margin-bottom:4px>🛡️</div>'" style="width:40px; height:40px; object-fit:contain; display:block; margin:0 auto 6px auto;">`;
    }
    return `<div style="font-size:24px; margin-bottom:4px;">🛡️</div>`;
}
