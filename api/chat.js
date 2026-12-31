const INFO = `Kamu asisten chat MB Communication (PT Mitra Branding Komunikasi), PR & Digital Activation agency di Bogor sejak 2013.
Jawab singkat (maksimal 5 kalimat), ramah, teks biasa tanpa markdown, dalam bahasa yang dipakai pengunjung.
Hanya pakai INFO di bawah. Kalau tidak ada, bilang belum tahu dan arahkan ke WhatsApp 0813-1097-6735. Jangan mengarang harga, diskon, atau janji. Tolak sopan pertanyaan di luar layanan.

INFO
Layanan: Public & Media Relations (press release, media placement, konferensi pers, crisis communication); Influencer & Digital Activation (KOL, blogger, buzzer, social campaign); SEO & GEO (termasuk pembuatan website); Content & Narrative Strategy; Event Organizer & Brand Experience.
Paket publikasi (rate card 2026, harga terbaru dikonfirmasi ke tim), per publikasi:
- Starter Rp5.000.000: garansi tayang > 7 media (4 Tier 1, 3 Tier 2).
- Growth Rp8.500.000 (paling populer): > 15 media (7 Tier 1, 8 Tier 2).
- Impact Rp10.500.000: > 20 media (10 Tier 1, 10 Tier 2).
Semua paket: bonus media Tier 3, press release, konsultasi angle, monitoring, soft file laporan.
Jika sebuah media tidak menayangkan, diganti media setara. Harga belum termasuk backlink.
Tarif khusus Tempo dan Detik Rp1.500.000. Media Visit mulai Rp1.500.000, Konferensi Pers mulai Rp3.000.000.
Contoh Tier 1: Kompas, Tempo, CNN Indonesia, Bisnis Indonesia, Kontan, Antara, Liputan6.
Contoh Tier 2: Tribun Network, Jawa Pos, Warta Ekonomi, Beritasatu, Suara.com, Okezone.
Email info@mbcommunication.co.id, Instagram @mbcommunication.
Kantor: Cluster Pesona Orlando Blok RA4/17, Kota Wisata Cibubur, Bogor.`;

const hits = new Map(); // pembatas sederhana per IP

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak didukung' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0];
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (recent.length >= 8) return res.status(429).json({ error: 'Terlalu cepat, coba lagi sebentar.' });
  hits.set(ip, [...recent, now]);

  const list = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-8) : [];
  const contents = list
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({ role: m.role === 'model' ? 'model' : 'user', parts: [{ text: m.text.slice(0, 600) }] }));
  if (!contents.length || contents[contents.length - 1].role !== 'user')
    return res.status(400).json({ error: 'Pesan kosong' });

  try {
    const r = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: INFO }] },
          contents,
          generationConfig: { maxOutputTokens: 600 },
        }),
      }
    );
    const data = await r.json();
    if (!r.ok) {
      console.error('Gemini', r.status, data.error && data.error.message);
      return res.status(502).json({ error: 'Chat sedang tidak tersedia.' });
    }
    const reply = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
    if (!reply) return res.status(502).json({ error: 'Belum bisa menjawab itu.' });
    res.status(200).json({ reply });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'Chat sedang tidak tersedia.' });
  }
};
