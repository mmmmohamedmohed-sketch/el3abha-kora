const axios = require('axios');
const cheerio = require('cheerio');

module.exports = async (req, res) => {
  // السماح لأي موقع أو تطبيق بقراءة البيانات من هذا الـ API
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  try {
    // يمكنك تغيير الرابط لرابط أي قسم داخل الموقع إذا أردت
    const targetUrl = 'https://cimanow.cc';
    
    const { data } = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    const $ = cheerio.load(data);
    const movies = [];

    // استخراج البيانات باستخدام الكلاسات التي استخرجناها من الموقع
    $('section .owl-body a').each((i, el) => {
      const link = $(el).attr('href');
      const imgTag = $(el).find('img');
      const title = imgTag.attr('alt');
      const image = imgTag.attr('data-src') || imgTag.attr('src');

      if (title && link) {
        movies.push({
          title: title.trim(),
          link: link,
          image: image
        });
      }
    });

    res.status(200).json({
      status: 'success',
      count: movies.length,
      data: movies
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'فشل جلب البيانات من الموقع',
      details: error.message
    });
  }
};
