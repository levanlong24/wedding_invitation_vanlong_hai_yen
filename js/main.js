/* =====================================================================
   LOGIC THIỆP CƯỚI — giao diện "Nhung đỏ & Nhũ vàng"
   Thường không cần sửa file này. Nội dung chỉnh ở js/config.js.
   ===================================================================== */
(() => {
  'use strict';

  const C = window.WEDDING;

  // Link lễ thành hôn (thanh-hon/ chuyển sang ?le=thanh-hon): ghi đè thông tin bằng config.sides['thanh-hon']
  const SIDE = new URLSearchParams(location.search).get('le');
  if (SIDE && C.sides && C.sides[SIDE]) Object.assign(C, C.sides[SIDE]);
  document.documentElement.dataset.side = SIDE && C.sides && C.sides[SIDE] ? SIDE : 'tiec-cuoi';
  C.giftAccount = (C.bank && C.bank[C.gift]) || (C.bank && C.bank.bride) || {};

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  // Tách '2026-12-20T12:00:00+07:00' thành các phần, giữ đúng giờ ghi trong config
  const parts = (iso) => {
    const [, y, m, d, h = '0', mi = '0'] = iso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
    const p = { y: +y, m: +m, d: +d, h: +h, mi: +mi };
    p.weekday = WEEKDAYS[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()];
    p.time = `${pad(p.h)}:${pad(p.mi)}`;
    p.dots = `${pad(p.d)} · ${pad(p.m)} · ${p.y}`;
    p.short = `${pad(p.d)}.${pad(p.m)}.${p.y}`;
    return p;
  };

  const W = parts(C.date);
  Object.assign(C, {
    dateDots: W.dots, weekday: W.weekday, day: pad(W.d), monthText: `Tháng ${W.m}`,
    year: W.y, time: W.time, dateShort: W.short,
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------------------------------------------------------------
     1. Đổ dữ liệu từ config vào các thẻ có data-cfg
     --------------------------------------------------------------- */
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
  $$('[data-cfg]').forEach((el) => {
    const v = get(el.dataset.cfg);
    if (v != null && v !== '') el.textContent = v;
    else if (v === '') el.textContent = '';
  });
  document.title = `${C.groom.short} & ${C.bride.short} · ${W.short}`;

  // Ảnh QR mừng cưới (để trống trong config thì ẩn khung QR)
  if (C.giftAccount.qr) {
    $('#giftQr').src = C.giftAccount.qr;
    $('#giftQrBox').hidden = false;
  }

  // Chọn sẵn "Bạn là khách của" theo link
  const sideSelect = $('#rsvpForm [name=side]');
  if (sideSelect && C.guestSide) [...sideSelect.options].forEach((o) => { o.defaultSelected = o.text === C.guestSide; });

  /* ---------------------------------------------------------------
     2. Tên khách mời từ link (?to=...)
     --------------------------------------------------------------- */
  const guest = (new URLSearchParams(location.search).get('to') || '').trim();
  if (guest) {
    $('#guestName').textContent = guest;
    const ig = $('#inviteGuest');
    $('strong', ig).textContent = guest;
    // Đổi cách xưng theo từ đầu tiên của tên: "Anh..." → chúng em, "Cô..." → chúng cháu, "Em..." → anh & chị, "Bạn..." → chúng mình
    const first = guest.normalize('NFC').toLowerCase()
      .replace(/^(gia đình|vợ chồng|nhà)\s+/, '')
      .split(/[\s\/,&+-]+/)[0];
    const pr = (C.guestPronouns || []).find((p) => p.words.some((w) => w === first));
    if (pr) $('[data-cfg="guestLineWe"]', ig).textContent = pr.we;
    ig.hidden = false;
    const nameInput = $('#rsvpForm [name=name]');
    nameInput.defaultValue = guest.slice(0, 80);
    $('#nameHint').hidden = false;
    nameInput.addEventListener('focus', () => {
      if (nameInput.value === nameInput.defaultValue) setTimeout(() => nameInput.select(), 0);
    });
  }

  /* ---------------------------------------------------------------
     3. Dựng phần Chuyện tình + Album từ config
     --------------------------------------------------------------- */
  $('#storyList').innerHTML = (C.story || []).map((s, i) => `
    <li class="chapter">
      <div class="chapter__media"><div class="chapter__photo"><img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy" /></div></div>
      <div class="chapter__body">
        <p class="chapter__num">${pad(i + 1)}</p>
        <p class="chapter__label">${esc(s.label)}</p>
        <h3 class="chapter__title">${esc(s.title)}</h3>
        <p class="chapter__text">${esc(s.text)}</p>
      </div>
    </li>`).join('');

  $('#gallery').innerHTML = (C.album || []).map((src, i) =>
    `<figure class="g" tabindex="0" role="button" aria-label="Xem ảnh ${i + 1}"><img src="${esc(src)}" alt="Ảnh cưới ${i + 1}" loading="lazy" /></figure>`).join('');

  // Ảnh lỗi/thiếu file thì ẩn khung đi cho gọn
  $$('#gallery img, .chapter img').forEach((img) => img.addEventListener('error', () => {
    const box = img.closest('.g, .chapter');
    if (box) box.hidden = true;
  }, { once: true }));

  /* ---------------------------------------------------------------
     4. Ảnh bìa: trình chiếu mờ dần + hiệu ứng Ken Burns trong khung vòm
     --------------------------------------------------------------- */
  const hero = (() => {
    const box = $('#heroSlides');
    const list = (C.heroSlides || []).map((s) => (typeof s === 'string' ? { src: s } : s)).filter((s) => s && s.src);
    if (!list.length) return { start() {}, fit() {} };
    const interval = Math.max(4, C.heroInterval || 5) * 1000;
    box.style.setProperty('--kb', `${(interval + 1800) / 1000}s`);
    const slides = list.map((item, i) => {
      const el = document.createElement('div');
      el.className = `hero__slide${i === 0 ? ' is-active' : ''}`;
      const pic = document.createElement('picture');
      if (item.mobile) { const so = document.createElement('source'); so.media = '(max-width: 767px)'; so.dataset.srcset = item.mobile; pic.append(so); }
      const img = document.createElement('img');
      img.alt = i === 0 ? 'Ảnh cưới của cô dâu và chú rể' : '';
      img.decoding = 'async';
      img.dataset.src = item.src;
      if (item.position) img.style.setProperty('--pos', item.position);
      if (item.positionPc) img.style.setProperty('--pos-pc', item.positionPc);
      // focus: 'x% y%' = điểm cần nằm giữa khung (tâm của người/cặp đôi trong ảnh)
      const toF = (v) => { const m = String(v || '').match(/(-?[\d.]+)%?\s+(-?[\d.]+)%?/); return m ? [m[1] / 100, m[2] / 100] : null; };
      const focus = toF(item.focus);
      const focusPc = toF(item.focusPc) || focus;
      pic.append(img);
      el.append(pic);
      box.append(el);
      const load = () => {
        if (img.src) return;
        const so = $('source', pic);
        if (so) so.srcset = so.dataset.srcset;
        img.src = img.dataset.src;
      };
      img.addEventListener('load', () => fitOne(slide));
      const slide = { el, load, img, focus, focusPc };
      return slide;
    });
    // Đặt ảnh sao cho điểm focus nằm đúng GIỮA khung: phủ kín khung như object-fit: cover,
    // phóng to thêm vừa đủ (tối đa 30%) khi cần để có chỗ dịch người vào giữa theo chiều ngang.
    let boxW = 0, boxH = 0;
    function fitOne(s) {
      const f = innerWidth >= 768 ? s.focusPc : s.focus;
      const iw = s.img.naturalWidth, ih = s.img.naturalHeight;
      if (!f || !iw || !boxW) return;
      const cover = Math.max(boxW / iw, boxH / ih);
      const needX = boxW / (2 * Math.max(0.05, Math.min(f[0], 1 - f[0])) * iw);
      const k = Math.min(cover * 1.3, Math.max(cover, needX)); // chỉ phóng thêm để căn giữa trái–phải
      const rw = iw * k, rh = ih * k;
      const left = clamp(boxW / 2 - f[0] * rw, boxW - rw, 0);
      const top = clamp(boxH / 2 - f[1] * rh, boxH - rh, 0);
      Object.assign(s.img.style, {
        position: 'absolute', maxWidth: 'none', objectFit: 'fill',
        width: `${rw}px`, height: `${rh}px`, left: `${left}px`, top: `${top}px`,
        transformOrigin: `${boxW / 2 - left}px ${boxH / 2 - top}px`, // zoom quanh tâm khung
      });
    }
    slides[0].load();
    if (slides[1]) slides[1].load();
    let cur = 0, timer = null;
    const next = () => {
      const n = (cur + 1) % slides.length;
      slides[(n + 1) % slides.length].load(); // tải trước ảnh kế tiếp
      slides[n].load();
      slides[cur].el.classList.remove('is-active');
      // khởi động lại hiệu ứng zoom cho ảnh mới
      const img = $('img', slides[n].el);
      img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
      slides[n].el.classList.add('is-active');
      cur = n;
    };
    return {
      fit(w, h) {
        if (Math.abs(w - boxW) < 0.5 && Math.abs(h - boxH) < 0.5) return;
        boxW = w; boxH = h;
        slides.forEach(fitOne);
      },
      start() {
        if (slides.length < 2 || timer) return;
        timer = setInterval(() => { if (!document.hidden) next(); }, interval);
      },
    };
  })();

  /* ---------------------------------------------------------------
     5. Khung vòm nở ra toàn màn hình khi cuộn
     --------------------------------------------------------------- */
  const heroEl = $('#home');
  const win = $('#heroWindow');
  const slidesBox = $('#heroSlides');
  const line = $('#heroLine');
  const intro = $('#heroIntro');
  const final = $('#heroFinal');
  const scrollHint = $('#heroScroll');
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  const stage = $('#heroStage');
  const updateHero = () => {
    // dùng kích thước thật của khung sân khấu (100svh), không phải cửa sổ → ảnh và viền vàng luôn đồng tâm
    const vw = stage.clientWidth || innerWidth, vh = stage.clientHeight || innerHeight;
    const r = heroEl.getBoundingClientRect();
    const total = Math.max(1, r.height - vh);
    const p = reduceMotion ? 1 : clamp(-r.top / total);
    const e = ease(clamp(p / 0.75));
    // kích thước khung vòm lúc đầu
    const w0 = Math.min(vw * 0.74, 420);
    const h0 = Math.min(vh * 0.6, w0 * 1.5);
    const w = w0 + (vw - w0) * e;
    const h = h0 + (vh - h0) * e;
    const top = (vh - h) / 2 - vh * 0.06 * (1 - e);
    const side = (vw - w) / 2;
    const bottom = vh - top - h;
    const rad = (w / 2) * (1 - e);
    win.style.clipPath = `inset(${top}px ${side}px ${bottom}px ${side}px round ${rad}px ${rad}px 0 0)`;
    // ảnh co giãn theo đúng khung vòm (không phải cả màn hình) → không bị lệch so với khung
    slidesBox.style.inset = `${top}px ${side}px ${bottom}px ${side}px`;
    hero.fit(w, h);
    win.style.setProperty('--shade', String(0.25 + 0.5 * e));
    // đường viền vàng bao quanh khung vòm
    line.style.cssText = `left:${side - 10}px;top:${top - 10}px;width:${w + 20}px;height:${h + 20}px;border-radius:${rad + 10}px ${rad + 10}px 0 0;opacity:${1 - e * 1.4}`;
    intro.style.opacity = String(clamp(1 - e * 1.8));
    intro.style.transform = `translateY(${-e * 60}px)`;
    const f = clamp((p - 0.55) / 0.3);
    final.style.opacity = String(f);
    final.style.transform = `translateY(${(1 - f) * 30}px)`;
    scrollHint.style.opacity = String(clamp(0.75 - p * 3));
  };

  /* ---------------------------------------------------------------
     6. Mở thiệp (phong bì) + nhạc nền
     --------------------------------------------------------------- */
  const opening = $('#opening');
  const audio = $('#bgm');
  const musicBtn = $('#musicBtn');
  if (C.music) audio.src = C.music;
  else musicBtn.hidden = true;
  audio.addEventListener('error', () => { musicBtn.hidden = true; });

  const musicLabel = $('.music__label', musicBtn);
  const setPlaying = (on) => {
    musicBtn.classList.toggle('is-playing', on);
    const text = on ? 'Tắt nhạc' : 'Bật nhạc';
    musicBtn.setAttribute('aria-label', text);
    musicLabel.textContent = text;
  };
  let hintTimer;
  const showMusicHint = (ms = 5000) => {
    musicBtn.classList.add('show-hint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => musicBtn.classList.remove('show-hint'), ms);
  };
  // Âm lượng: iPhone bỏ qua audio.volume nên dùng Web Audio (GainNode), kèm nhạc to dần
  const VOLUME = clamp(C.musicVolume ?? 0.3);
  const FADE_IN = Math.max(0, C.musicFadeIn ?? 5);
  let mixer = null;
  const setupMixer = () => {
    if (mixer !== null) return;
    mixer = false;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination);
      mixer = { ctx, gain };
    } catch { mixer = false; }
  };
  const fadeIn = () => {
    if (!mixer) { audio.volume = VOLUME; return; }
    mixer.ctx.resume();
    const g = mixer.gain.gain, now = mixer.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(VOLUME, now + FADE_IN);
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && mixer && !audio.paused) mixer.ctx.resume();
  });
  const playMusic = () => {
    setupMixer();
    return audio.play().then(() => { fadeIn(); setPlaying(true); }).catch(() => setPlaying(false));
  };
  musicBtn.addEventListener('click', () => {
    if (audio.paused) playMusic();
    else { audio.pause(); setPlaying(false); }
  });

  let opened = false;
  const openCard = () => {
    if (opened) return;
    opened = true;
    if (C.music) playMusic().then(() => { if (!audio.paused) setTimeout(showMusicHint, 2600); });
    const T = reduceMotion ? 0 : 1;
    opening.classList.add('is-opening');
    setTimeout(() => opening.classList.add('is-flapped'), 750 * T);
    setTimeout(() => {
      opening.classList.add('is-gone');
      document.body.classList.remove('is-locked');
      hero.start();
      sparkles.start();
    }, 2100 * T);
    setTimeout(() => opening.remove(), 3200 * T);
  };
  $('#openBtn').addEventListener('click', openCard);
  $('#env').addEventListener('click', openCard);

  /* ---------------------------------------------------------------
     7. Đếm ngược (thẻ lật số)
     --------------------------------------------------------------- */
  const target = new Date(C.date).getTime();
  const cd = $('#countdown');
  const cdEl = Object.fromEntries($$('[data-cd]', cd).map((el) => [el.dataset.cd, el]));
  let cdTimer = null;
  const setCd = (el, v) => {
    if (el.textContent === v) return;
    el.textContent = v;
    if (!reduceMotion) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
  };
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      cd.innerHTML = '<p class="countdown__done">Chúng mình đã chính thức về chung một nhà ♡</p>';
      clearInterval(cdTimer);
      return false;
    }
    const s = Math.floor(diff / 1000);
    setCd(cdEl.d, pad(Math.floor(s / 86400)));
    setCd(cdEl.h, pad(Math.floor((s % 86400) / 3600)));
    setCd(cdEl.m, pad(Math.floor((s % 3600) / 60)));
    setCd(cdEl.s, pad(s % 60));
    return true;
  };
  if (tick()) cdTimer = setInterval(tick, 1000);

  /* ---------------------------------------------------------------
     8. Lịch tháng cưới (đánh dấu ngày cưới + các ngày có sự kiện)
     --------------------------------------------------------------- */
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.4-4.5-9.5-9.1C1 8.5 3.1 4.6 6.9 4.6c2.1 0 3.6 1.1 5.1 3 1.5-1.9 3-3 5.1-3 3.8 0 5.9 3.9 4.4 7.3C19.4 16.5 12 21 12 21z"/></svg>';
  (() => {
    const marks = new Set(C.events.map((ev) => parts(ev.date)).filter((p) => p.y === W.y && p.m === W.m).map((p) => p.d));
    const offset = (new Date(Date.UTC(W.y, W.m - 1, 1)).getUTCDay() + 6) % 7; // tuần bắt đầu Thứ Hai
    const days = new Date(Date.UTC(W.y, W.m, 0)).getUTCDate();
    let html = `<div class="cal__head"><span class="cal__month">Tháng ${W.m}</span><span class="cal__year">${W.y}</span></div><div class="cal__grid">`;
    html += ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => `<span class="cal__dow">${d}</span>`).join('');
    html += '<span></span>'.repeat(offset);
    for (let d = 1; d <= days; d++) {
      const isWedding = d === W.d;
      const isSun = (offset + d - 1) % 7 === 6;
      const cls = `cal__day${isWedding ? ' is-wedding' : ''}${isSun ? ' is-sun' : ''}${!isWedding && marks.has(d) ? ' is-mark' : ''}`;
      html += `<span class="${cls}">${isWedding ? HEART : ''}${d}</span>`;
    }
    $('#calendar').innerHTML = `${html}</div>`;
  })();

  /* ---------------------------------------------------------------
     9. Vé sự kiện + bản đồ
     --------------------------------------------------------------- */
  const ICONS = {
    rings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="9" cy="15" r="5.5"/><circle cx="15" cy="15" r="5.5"/><path d="m9.5 4.5 1-1.5h3l1 1.5L12 7.5z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M12 17.5s-3-1.8-3-3.7c0-1 .8-1.8 1.7-1.8.6 0 1 .3 1.3.8.3-.5.7-.8 1.3-.8.9 0 1.7.8 1.7 1.8 0 1.9-3 3.7-3 3.7z"/></svg>',
    glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 3h5l-.3 5a2.2 2.2 0 0 1-4.4 0z"/><path d="M7.5 10.2V20M5 20.5h5"/><path d="M14 3h5l-.3 5a2.2 2.2 0 0 1-4.4 0z"/><path d="M16.5 10.2V20M14 20.5h5"/></svg>',
  };
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  const gcalDate = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const gcalLink = (ev) => {
    const start = new Date(ev.date);
    const end = new Date(start.getTime() + (ev.hours || 2) * 3600e3);
    const q = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${ev.title} · ${C.groom.short} & ${C.bride.short}`,
      dates: `${gcalDate(start)}/${gcalDate(end)}`,
      details: 'Trân trọng kính mời bạn đến chung vui cùng chúng mình!',
      location: [ev.place, ev.address].filter(Boolean).join(', '),
    });
    return `https://calendar.google.com/calendar/render?${q}`;
  };
  const mapQuery = (ev) => [ev.place, ev.address].filter(Boolean).join(', ');
  const mapLink = (ev) => ev.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(ev))}`;
  const mainIdx = C.events.findIndex((e) => e.main);

  $('#eventList').innerHTML = C.events.map((ev, i) => {
    const p = parts(ev.date);
    const main = mainIdx === -1 ? i === C.events.length - 1 : i === mainIdx;
    return `
      <li class="ticket rv${main ? ' ticket--main' : ''}" data-rv="right">
        <div class="ticket__stub">
          ${ICONS[ev.icon] || ICONS.rings}
          <span class="ticket__time">${p.time}</span>
          <span class="ticket__day">${p.weekday}</span>
          <span class="ticket__day">${p.short}</span>
        </div>
        <div class="ticket__body">
          <p class="ticket__host">${esc(ev.host)}</p>
          <h3 class="ticket__title">${esc(ev.title)}</h3>
          <p class="ticket__lunar">${esc(ev.lunar || C.lunar)}</p>
          ${ev.room ? `<p class="ticket__place">${esc(ev.room)}</p>` : ''}
          <p class="ticket__place">${esc(ev.place)}</p>
          ${ev.address ? `<p class="ticket__addr">${esc(ev.address)}</p>` : ''}
          <div class="ticket__actions">
            ${ev.directions === false ? '' : `<a class="btn" href="${esc(mapLink(ev))}" target="_blank" rel="noopener">${PIN}Chỉ đường</a>`}
            <a class="btn" href="${esc(gcalLink(ev))}" target="_blank" rel="noopener">${CAL}Lưu lịch</a>
          </div>
        </div>
      </li>`;
  }).join('');
  $$('#eventList .ticket').forEach((t, i) => { t.style.transitionDelay = `${i * 0.12}s`; });

  if (C.dressCode && C.dressCode.length) $('#swatches').innerHTML = C.dressCode.map((c) => `<i style="background:${esc(c)}" title="${esc(c)}"></i>`).join('');
  else $('#dresscode').hidden = true;

  /* ---------------------------------------------------------------
     10. Hiệu ứng xuất hiện khi cuộn
     --------------------------------------------------------------- */
  // Chữ hiện từng từ
  $$('[data-split]').forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
  });
  $$('#gallery .g').forEach((g, i) => { g.style.transitionDelay = `${(i % 3) * 0.1}s`; });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      setTimeout(() => { e.target.style.transitionDelay = ''; }, 1600);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, .g, .chapter, [data-split], .flourish').forEach((el) => io.observe(el));

  // Ảnh chân dung nghiêng 3D theo chuột / ngón tay
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 10}deg)`;
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------
     11. Cuộn trang: khung vòm, thanh tiến trình, đường chuyện tình, parallax
     --------------------------------------------------------------- */
  const progress = $('#progress');
  const storyLine = $('#storyLine');
  const storyWrap = $('.story__wrap');
  const plx = $$('[data-parallax]');
  const nav = $('#nav');
  const toTop = $('#toTop');
  let ticking = false;
  const onScroll = () => {
    const vh = innerHeight;
    updateHero();
    const max = document.documentElement.scrollHeight - vh;
    progress.style.setProperty('--p', String(clamp(scrollY / Math.max(1, max))));
    const sr = storyWrap.getBoundingClientRect();
    storyLine.style.setProperty('--p', String(clamp((vh * 0.6 - sr.top) / sr.height)));
    if (!reduceMotion) {
      plx.forEach((img) => {
        const r = img.closest('picture').parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const pr = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
        img.style.transform = `translate3d(0, ${(pr * -16).toFixed(2)}%, 0) scale(1.05)`;
      });
    }
    const past = heroEl.getBoundingClientRect().bottom < vh * 0.5;
    nav.classList.toggle('is-show', past);
    toTop.classList.toggle('is-show', past);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Đánh dấu mục đang xem trên menu
  const navList = $('.nav__links');
  const links = $$('a', navList);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => {
        const active = a.getAttribute('href') === `#${e.target.id}`;
        a.classList.toggle('is-active', active);
        if (active) navList.scrollTo({ left: a.offsetLeft - navList.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

  /* ---------------------------------------------------------------
     12. Xem ảnh album phóng to
     --------------------------------------------------------------- */
  const gItems = $$('#gallery .g');
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCount = $('#lbCount');
  let lbList = [];
  let lbIndex = 0;
  const lbShow = (i) => {
    lbIndex = (i + lbList.length) % lbList.length;
    const img = $('img', lbList[lbIndex]);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCount.textContent = `${pad(lbIndex + 1)} / ${pad(lbList.length)}`;
  };
  const lbOpen = (fig) => {
    // Thứ tự xem theo hàng ngang trên màn hình: từ trên xuống, mỗi hàng từ trái sang phải
    lbList = gItems.filter((g) => !g.hidden)
      .map((g) => ({ g, r: g.getBoundingClientRect() }))
      .sort((a, b) => (Math.abs(a.r.top - b.r.top) > 4 ? a.r.top - b.r.top : a.r.left - b.r.left))
      .map((x) => x.g);
    const i = lbList.indexOf(fig);
    if (i < 0) return;
    lbShow(i);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  };
  const lbClose = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  };
  gItems.forEach((g) => {
    g.addEventListener('click', () => lbOpen(g));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(g); } });
  });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbIndex + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------------------------------------------------------------
     13. Toast + phong bì mừng cưới + sao chép số tài khoản
     --------------------------------------------------------------- */
  const toastEl = $('#toast');
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3000);
  };

  const redEnv = $('#redEnv');
  $('#giftToggle').addEventListener('click', (e) => {
    redEnv.classList.add('is-open');
    e.currentTarget.setAttribute('aria-expanded', 'true');
    burst(e.clientX, e.clientY);
  });

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = String(get(btn.dataset.copy));
      try { await navigator.clipboard.writeText(text); } catch {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      toast(`Đã sao chép số tài khoản ${text}`);
    });
  });

  /* ---------------------------------------------------------------
     14. Xác nhận tham dự + sổ lưu bút
     --------------------------------------------------------------- */
  const STORE_KEY = 'wedding-wishes';
  const readLocal = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { return []; } };
  const saveLocal = (wish) => { try { localStorage.setItem(STORE_KEY, JSON.stringify([wish, ...readLocal()].slice(0, 50))); } catch { /* bỏ qua */ } };
  const wishList = $('#wishList');
  const wishCount = $('#wishCount');
  let wishes = [];
  const fmtTime = (t) => { const d = new Date(t); return Number.isNaN(d.getTime()) ? '' : `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const renderWishes = () => {
    wishList.textContent = '';
    if (!wishes.length) {
      wishList.innerHTML = '<li class="wishes__empty">Hãy là người đầu tiên gửi lời chúc<br />tới cô dâu chú rể nhé ♡</li>';
      wishCount.textContent = '';
      return;
    }
    wishCount.textContent = `${wishes.length} lời chúc`;
    wishes.forEach((w) => {
      const li = document.createElement('li');
      li.className = 'wish';
      li.innerHTML = '<div class="wish__head"><span class="wish__avatar"></span><span class="wish__name"></span><time class="wish__time"></time></div><p class="wish__text"></p>';
      $('.wish__avatar', li).textContent = (w.name || '?').trim().charAt(0).toUpperCase();
      $('.wish__name', li).textContent = w.name;
      $('.wish__time', li).textContent = fmtTime(w.time);
      $('.wish__text', li).textContent = w.wish;
      wishList.append(li);
    });
  };
  (async () => {
    wishes = readLocal();
    if (C.rsvpEndpoint) {
      try {
        const remote = await (await fetch(C.rsvpEndpoint)).json();
        if (Array.isArray(remote)) wishes = remote;
      } catch { /* dùng dữ liệu tạm trên máy */ }
    }
    renderWishes();
  })();

  const form = $('#rsvpForm');
  const guestsSelect = $('[name=guests]', form);
  $$('[name=attend]', form).forEach((r) => r.addEventListener('change', () => {
    guestsSelect.disabled = $('[name=attend]:checked', form).value !== 'Có';
  }));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.name = (data.name || '').trim();
    data.wish = (data.wish || '').trim();
    if (!data.name) { toast('Bạn vui lòng nhập họ tên nhé'); $('[name=name]', form).focus(); return; }
    const btn = $('[type=submit]', form);
    const label = $('span', btn);
    const old = label.textContent;
    btn.disabled = true;
    label.textContent = 'Đang gửi...';
    try {
      // no-cors: Google Apps Script vẫn nhận dữ liệu, chỉ là không đọc được phản hồi
      if (C.rsvpEndpoint) await fetch(C.rsvpEndpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
      if (data.wish) {
        const wish = { name: data.name, wish: data.wish, time: new Date().toISOString() };
        saveLocal(wish);
        wishes = [wish, ...wishes];
        renderWishes();
        wishList.scrollTop = 0;
      }
      form.reset();
      guestsSelect.disabled = false;
      const r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top);
      toast(data.attend === 'Có' ? 'Cảm ơn bạn! Hẹn gặp bạn trong ngày vui nhé ♡' : 'Cảm ơn lời chúc của bạn rất nhiều ♡');
    } catch {
      toast('Gửi chưa thành công, bạn thử lại giúp mình nhé!');
    } finally {
      btn.disabled = false;
      label.textContent = old;
    }
  });

  /* ---------------------------------------------------------------
     15. Hạt nhũ vàng lấp lánh + pháo tim khi gửi/mở phong bì
     --------------------------------------------------------------- */
  const cv = $('#sparkles');
  const ctx = cv.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let cw = 0, ch = 0;
  const resize = () => { cw = cv.width = innerWidth * dpr; ch = cv.height = innerHeight * dpr; };
  resize();
  addEventListener('resize', resize);

  // Vẽ sẵn 1 đốm sáng để dùng lại (nhẹ máy hơn vẽ bóng mờ mỗi khung hình)
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  (() => {
    const s = sprite.getContext('2d');
    const g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,246,220,1)');
    g.addColorStop(0.18, 'rgba(240,215,160,.9)');
    g.addColorStop(0.45, 'rgba(201,166,107,.25)');
    g.addColorStop(1, 'rgba(201,166,107,0)');
    s.fillStyle = g;
    s.fillRect(0, 0, 64, 64);
  })();

  const dust = [];
  const pops = [];
  const makeDust = (anywhere) => ({
    x: Math.random() * cw, y: anywhere ? Math.random() * ch : ch + 20 * dpr,
    r: (4 + Math.random() * 9) * dpr, vy: -(0.15 + Math.random() * 0.4) * dpr,
    vx: (Math.random() - 0.5) * 0.2 * dpr, tw: Math.random() * Math.PI * 2, ts: 0.01 + Math.random() * 0.03,
  });
  const drawHeart = (x, y, s, a, rot, color) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a; ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, 3);
    ctx.bezierCurveTo(-6, -2, -3, -8, 0, -4); ctx.bezierCurveTo(3, -8, 6, -2, 0, 3);
    ctx.fill(); ctx.restore();
  };
  function burst(x, y) {
    if (reduceMotion || x == null) return;
    const colors = ['#E9D3A0', '#C9A66B', '#B3283E', '#F4E3B5', '#8C1C2E'];
    for (let i = 0; i < 34; i++) {
      const a = Math.random() * Math.PI * 2, sp = (2 + Math.random() * 5) * dpr;
      pops.push({ x: x * dpr, y: y * dpr, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3 * dpr, s: (0.9 + Math.random() * 1.3) * dpr, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.2, life: 1, c: colors[i % colors.length] });
    }
    sparkles.start();
  }
  let raf = 0, running = false;
  const loop = () => {
    ctx.clearRect(0, 0, cw, ch);
    if (C.petals !== false && !reduceMotion) {
      dust.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.tw += p.ts;
        if (p.y < -20 * dpr) dust[i] = makeDust(false);
        ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.tw));
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      });
      ctx.globalAlpha = 1;
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.vy += 0.12 * dpr; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
      if (p.life <= 0) { pops.splice(i, 1); continue; }
      drawHeart(p.x, p.y, p.s, Math.min(1, p.life * 1.5), p.rot, p.c);
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(loop);
  };
  const sparkles = {
    start() {
      if (running) return;
      if (!dust.length) for (let i = 0; i < (innerWidth < 700 ? 16 : 28); i++) dust.push(makeDust(true));
      running = true;
      loop();
    },
  };
  document.addEventListener('visibilitychange', () => {
    if (!running) return;
    cancelAnimationFrame(raf);
    if (!document.hidden) loop();
  });
})();
