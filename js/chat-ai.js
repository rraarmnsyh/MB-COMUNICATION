(() => {
  const css = `
  #mbai-btn{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:30;background:#0b1e3d;color:#fff;border:2px solid #f5a300;border-radius:99px;padding:12px 20px;font:600 15px 'Instrument Sans',system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px #0b1e3d44}
  #mbai{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:30;width:min(360px,calc(100vw - 32px));height:min(500px,calc(100dvh - 110px));display:flex;flex-direction:column;background:#fff;color:#0b1e3d;border:1px solid #e7e9f0;border-radius:16px;overflow:hidden;box-shadow:0 20px 50px #0b1e3d38;font:15px/1.5 'Instrument Sans',system-ui,sans-serif}
  #mbai[hidden]{display:none}
  #mbai header{background:#0b1e3d;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #f5a300}
  #mbai header a{color:#f5a300;font-size:13px}
  #mbai-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}
  #mbai-log p{margin:0;padding:9px 12px;border-radius:12px;background:#f2f3f7;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start}
  #mbai-log p.me{align-self:flex-end;background:#0b1e3d;color:#fff}
  #mbai small{color:#5b6477;padding:0 14px 6px;font-size:12px}
  #mbai form{display:flex;gap:8px;padding:10px;border-top:1px solid #e7e9f0;margin:0}
  #mbai input{flex:1;min-width:0;border:1px solid #e7e9f0;border-radius:10px;padding:10px;font:inherit;font-size:16px}
  #mbai form button{background:#f5a300;color:#0b1e3d;border:0;border-radius:10px;padding:0 16px;font:600 14px inherit;cursor:pointer}`;

  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  document.body.insertAdjacentHTML('beforeend', `
  <div id="mbai" role="dialog" aria-label="Chat MB Communication" hidden>
    <header><b>Asisten MB</b><a href="https://wa.me/6281310976735" target="_blank" rel="noopener">Chat WhatsApp</a></header>
    <div id="mbai-log" aria-live="polite"></div>
    <small>Jawaban AI bisa keliru. Jangan kirim data pribadi atau rahasia, obrolan diproses Google.</small>
    <form><input aria-label="Pertanyaan" placeholder="Tulis pertanyaan..." maxlength="600" autocomplete="off"><button>Kirim</button></form>
  </div>
  <button id="mbai-btn" type="button" aria-expanded="false">Tanya AI</button>`);

  const $ = (s) => document.querySelector(s);
  const box = $('#mbai'), btn = $('#mbai-btn'), log = $('#mbai-log'), input = $('#mbai input');
  const history = [];
  let busy = false;

  const bubble = (text, me) => {
    const p = document.createElement('p');
    p.textContent = text;
    if (me) p.className = 'me';
    log.append(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };
  const toggle = (open) => {
    box.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Tutup' : 'Tanya AI';
    if (open) input.focus();
  };

  bubble('Halo! Mau tanya soal layanan atau paket publikasi?');
  btn.onclick = () => toggle(box.hidden);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) toggle(false); });

  $('#mbai form').onsubmit = async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || busy) return;
    busy = true;
    input.value = '';
    bubble(text, true);
    history.push({ role: 'user', text });
    const wait = bubble('Sedang mengetik...');
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-8) }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      wait.textContent = data.reply;
      history.push({ role: 'model', text: data.reply });
    } catch (err) {
      history.pop();
      wait.textContent = 'Maaf, chat sedang bermasalah. Silakan hubungi WhatsApp 0813-1097-6735.';
    }
    busy = false;
    log.scrollTop = log.scrollHeight;
  };
})();
