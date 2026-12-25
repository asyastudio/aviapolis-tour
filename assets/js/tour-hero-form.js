/* Форма заявки в первом экране страниц туров (Карелия, Югра, Южный Урал).
   Имя, телефон с выбором страны, кнопка, согласие. Ставится под текст шапки,
   ссылки «Краткий маршрут / Подробная программа» переезжают под форму.
   Отправку делает общий обработчик заявок в коде сайта (amoCRM и Телеграм):
   он сам ловит отправку любой формы с полями name, phone, agree. */
(function () {
  /* Старые адреса туров: если браузер показал сохранённую копию старой страницы, уводим на новую. Метки рекламы сохраняются */
  var H = location.hostname, P = location.pathname, Q = location.search, NEW = 'https://aviapolis-tour.ru';
  if (/^(www\.)?ski\.aviapolis-tour\.ru$/.test(H)) {
    if (/^\/(index\.html|v[123]\.html|polet-na-lyzhah\.html)?$/.test(P)) { location.replace(NEW + '/ural' + Q + location.hash); return; }
    if (P === '/sertifikat.html') { location.replace(NEW + '/ural' + Q + '#cert'); return; }
  }
  if (/^(www\.)?yugra\.aviapolis-tour\.ru$/.test(H) && /^\/(yugra|page398507809\.html)?$/.test(P)) { location.replace(NEW + '/yugra' + Q + location.hash); return; }
  var CSS =
    '#allrecords .thf{width:600px;max-width:100%;margin:26px auto 0;text-align:left;animation:heroIn 1s cubic-bezier(.2,.7,.2,1) .5s both}' +
    '#allrecords .thf__row{display:flex;align-items:center;padding:4px;background:rgba(19,19,19,.32);border:1px solid rgba(255,255,255,.5);border-radius:999px;box-shadow:none}' +
    '#allrecords .thf__row input[type=text],#allrecords .thf__row input[type=tel]{flex:1 1 0;min-width:0;width:100%;height:42px;padding:0 18px;border:0;background:transparent;font:400 15px/20px "Aviapolis",Arial,sans-serif;color:#fff;outline:none;border-radius:0;box-shadow:none}' +
    '#allrecords .thf__row input::placeholder{color:rgba(255,255,255,.78);opacity:1}' +
    '#allrecords .thf__row input:-webkit-autofill{-webkit-text-fill-color:#fff;transition:background-color 9999s}' +
    '#allrecords .thf__row .pcc{flex:1 1 0;border-left:1px solid rgba(255,255,255,.4)}' +
    '#allrecords .thf .pcc-cc{color:#fff}' +
    '#allrecords .thf__btn{flex:none;height:42px;padding:0 24px;border:0;border-radius:999px;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.8);color:#fff;font:700 13px/1 "Aviapolis",Arial,sans-serif;text-transform:uppercase;white-space:nowrap;cursor:pointer;transition:background .2s,color .2s}' +
    '#allrecords .thf__btn:hover{background:#fff;color:#0039A2}' +
    '#allrecords .thf__hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '#allrecords .thf__agree{display:flex;align-items:center;justify-content:flex-start;gap:8px;margin:10px 0 0;padding-left:22px;font-size:13px;line-height:18px;color:rgba(255,255,255,.9);text-shadow:0 1px 6px rgba(19,19,19,.35);cursor:pointer}' +
    '#allrecords .thf__agree input{flex:none;width:14px;height:14px;margin:0;accent-color:#0039A2}' +
    '#allrecords .thf__err{margin:8px 0 0;padding-left:22px;text-align:left;font-size:13px;line-height:18px;color:#fff;font-weight:700;text-shadow:0 1px 8px rgba(19,19,19,.5)}' +
    '#allrecords .thf__err:empty{display:none}' +
    '#allrecords .thf__ok{width:560px;max-width:100%;margin:26px auto 0;padding:14px 22px;background:rgba(19,19,19,.32);border:1px solid rgba(255,255,255,.5);border-radius:20px;font-size:16px;line-height:1.4;color:#fff;text-align:center}' +
    '#allrecords .hero .hero-links.thf-links{position:static;margin-top:40px}' +
    '@media (min-width:761px){#allrecords .hero .hero-in{transform:translateY(-70px)}}' +
    '@media (max-width:960px){' +
      '#allrecords .thf{margin-top:20px}' +
      '#allrecords .thf__row{flex-direction:column;align-items:stretch;gap:8px;padding:0;background:none;border:0;border-radius:0}' +
      '#allrecords .thf__row input[type=text],#allrecords .thf__row input[type=tel]{flex:none;height:46px;padding:0 18px;background:rgba(19,19,19,.32);border:1px solid rgba(255,255,255,.5);border-radius:999px}' +
      '#allrecords .thf__row .pcc{flex:none!important;border-left:0}' +
      '#allrecords .thf__btn{height:46px}' +
      '#allrecords .thf__agree{justify-content:flex-start;align-items:flex-start;text-align:left;padding-left:4px}#allrecords .thf__err{padding-left:4px}' +
      '#allrecords .thf__agree input{margin-top:2px}' +
    '}' +
    '@media (max-width:760px){' +
      '#allrecords .hero{padding-bottom:90px}' +
      '#allrecords .hero .hero-links.thf-links{position:static;margin-top:32px;color:#fff;text-shadow:0 1px 8px rgba(19,19,19,.35)}' +
    '}';

  var BUY_CSS =
    '#allrecords .top-r .pill,#allrecords .top-r .thf-buy{width:160px;justify-content:center;box-sizing:border-box}' +
    '#allrecords a.thf-buy{background:transparent!important;color:#fff!important;box-shadow:inset 0 0 0 1.5px #fff;text-decoration:none}' +
    '#allrecords a.thf-buy:hover{background:#fff!important;color:#0039A2!important}' +
    '#allrecords .mnav-btns{display:flex;gap:10px}' +
    '#allrecords .mnav-btns .pill{flex:1 1 0;width:auto;margin:0;justify-content:center}';

  function addBuy(key) {
    var url = key === 'yugra' ? 'https://aviapolis-tour.ru/booking?tour=yugra' : key === 'ski' || key === 'ural' ? 'https://aviapolis-tour.ru/booking?tour=ural' : '/booking?tour=karelia';
    var st = document.createElement('style'); st.textContent = BUY_CSS; document.head.appendChild(st);
    var top = document.querySelector('#allrecords .top-r .pill');
    if (top && !top.parentNode.querySelector('.thf-buy')) {
      var a = document.createElement('a'); a.className = 'pill thf-buy'; a.href = url; a.textContent = 'Купить';
      top.parentNode.insertBefore(a, top);
    }
    var mp = document.querySelector('#allrecords .mnav-in > .pill');
    if (mp && !document.querySelector('.mnav-btns')) {
      var w = document.createElement('div'); w.className = 'mnav-btns';
      var b = document.createElement('a'); b.className = 'pill thf-buy'; b.href = url; b.textContent = 'Купить тур';
      mp.parentNode.insertBefore(w, mp); w.appendChild(b); w.appendChild(mp);
    }
  }

  var BTN = { 'karelia': 'Хочу поехать', 'yugra': 'Хочу поехать', 'ski': 'Хочу поехать', 'ural': 'Хочу поехать' };
  /* Южный Урал (ski.aviapolis-tour.ru) — свой сайт, не Tilda: обёртки #allrecords нет, общего обработчика заявок тоже.
     Ставим id на body, чтобы работали те же стили, а заявку отправляем сами в amo.php этого сайта */
  var SKI = /(^|\.)ski\./.test(location.hostname);
  if (SKI && !document.getElementById('allrecords')) {
    var setId = function () { if (document.body && !document.getElementById('allrecords')) document.body.id = 'allrecords'; };
    if (document.body) setId(); else document.addEventListener('DOMContentLoaded', setId);
  }

  function build() {
    var hero = document.querySelector('#allrecords header.hero');
    var inner = hero && hero.querySelector('.hero-in');
    if (!inner || hero.querySelector('.thf')) return;
    var key = SKI ? 'ski' : /yugra/.test(location.hostname + location.pathname) ? 'yugra' : /^\/ural/.test(location.pathname) ? 'ural' : 'karelia';
    try { addBuy(key); } catch (e) {}
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var f = document.createElement('form');
    f.className = 'thf t-form-off'; f.noValidate = true;
    f.innerHTML =
      '<div class="thf__row">' +
        '<input type="text" name="name" placeholder="Имя" autocomplete="name" aria-label="Имя">' +
        '<input type="tel" name="phone" placeholder="+7 (___) ___-__-__" inputmode="tel" autocomplete="tel" aria-label="Телефон">' +
        '<button type="submit" class="thf__btn">' + BTN[key] + '</button>' +
        '<input class="thf__hp" type="text" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '</div>' +
      '<label class="thf__agree"><input type="checkbox" name="agree"><span>Даю согласие на&nbsp;обработку персональных данных</span></label>' +
      '<p class="thf__err" role="alert"></p>';
    var ok = document.createElement('p');
    ok.className = 'thf__ok'; ok.hidden = true;
    ok.innerHTML = 'Спасибо! Консьерж-служба свяжется с&nbsp;вами в&nbsp;рабочее время, ежедневно с&nbsp;9:00 до&nbsp;20:00 МСК.';
    inner.appendChild(f); inner.appendChild(ok);
    var links = hero.querySelector('.hero-links');
    if (links) { links.classList.add('thf-links'); inner.appendChild(links); }
    var err = f.querySelector('.thf__err');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = f.elements.name.value.trim(), d = f.elements.phone.value.replace(/\D/g, ''), m = '';
      if (!n) m = 'Введите имя';
      else if (d.length < 10 || d.length > 15) m = 'Проверьте номер телефона';
      else if (!f.elements.agree.checked) m = 'Отметьте согласие на обработку данных';
      err.textContent = m;
      if (m) return;
      if (key === 'ski') {
        if (f.elements.site.value) { f.hidden = true; ok.hidden = false; return; }
        var btn = f.querySelector('.thf__btn'); btn.disabled = true;
        fetch('/amo.php', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ name: n, phone: f.elements.phone.value.trim(), tour: 'Полёт на лыжах. Урал', page: location.href }) })
          .then(function (r) { if (r.ok) { f.hidden = true; ok.hidden = false; } else throw 0; })
          .catch(function () { btn.disabled = false; err.textContent = 'Не получилось отправить. Попробуйте ещё раз через минуту'; });
        return;
      }
      f.hidden = true; ok.hidden = false;
    });
  }
  /* Документы в окне сертификата, под кнопкой «Купить»: одинаково на всех турах */
  function certDocs() {
    var b = document.querySelector('#cert .yc-btn');
    if (!b || document.querySelector('#cert .yc-docs')) return;
    var L = 'style="color:#fff;text-decoration:underline;text-underline-offset:3px" target="_blank" rel="noopener"', U = 'https://aviapolis-tour.ru/';
    var p = document.createElement('p');
    p.className = 'yc-docs';
    p.style.cssText = 'margin:18px 0 0;padding:0;font-size:14px;line-height:22px;color:#fff';
    p.innerHTML = '<a ' + L + ' href="' + U + 'sertifikat-pamyatka">Памятка: срок, обмен и&nbsp;возврат</a> &nbsp;·&nbsp; <a ' + L + ' href="' + U + 'sertifikat-oferta">Оферта и&nbsp;правила</a>';
    b.insertAdjacentElement('afterend', p);
  }
  /* Единый вид блока цены, окна сертификата и примечаний на всех турах */
  var SAME_CSS =
    'html #allrecords .yp .yp-k{display:none}' +
    'html #allrecords .yp,html #allrecords .yp a.yp-btn,html #allrecords .yp a.yp-bbtn,html #cert .yc-in,html #cert .yc-t,html #cert a.yc-btn{font-family:"Aviapolis","Inter",Arial,sans-serif}' +
    'html #allrecords .hero .hero-in p.hero-date{font-weight:400}' +
    'html #allrecords .prog-note,html #allrecords .prog-note p{font-size:13px;line-height:19px;color:#6A7489}' +
    'html #cert a.yc-btn{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:51px;margin-top:22px;padding:0 38px;font-size:14px}' +
    '@media (max-width:760px){html #allrecords .yp .yp-sum{margin-top:70px}}';
  function same() {
    if (SKI) return;
    var st = document.createElement('style'); st.textContent = SAME_CSS; document.head.appendChild(st);
  }
  /* Старые адреса туров в карточках главной и страницы оплаты сразу ведут на новые страницы, без переадресации */
  function newLinks() {
    var M = { 'https://ski.aviapolis-tour.ru': '/ural', 'https://yugra.aviapolis-tour.ru': '/yugra' };
    document.querySelectorAll('a[href]').forEach(function (l) {
      var t = M[l.getAttribute('href').replace(/\/$/, '')];
      if (t) l.href = 'https://aviapolis-tour.ru' + t;
    });
  }
  /* Оферта, оферта сертификатов и памятка переехали на основной сайт. Ссылку в окне оплаты (.t706) не трогаем: страница сама ставит туда оферту тура или сертификата по имени файла, а на новый адрес её переводит .htaccess на ski */
  var DOC = /^https:\/\/ski\.aviapolis-tour\.ru\/(oferta|sertifikat-oferta|sertifikat-pamyatka)\.html/;
  function docFix(l) { if (l.closest('.t706')) return; var h = l.getAttribute('href') || ''; if (DOC.test(h)) l.href = h.replace(DOC, 'https://aviapolis-tour.ru/$1'); }
  function docLinks() {
    if (SKI) return;
    document.querySelectorAll('a[href]').forEach(docFix);
    ['mousedown', 'touchstart', 'click', 'auxclick'].forEach(function (t) {
      document.addEventListener(t, function (e) { var l = e.target.closest && e.target.closest('a[href]'); if (l) docFix(l); }, { capture: true, passive: true });
    });
  }
  /* Ссылка на тур с #cert сразу открывает окно сертификата, если страница не открыла его сама */
  function certOpen() {
    if (location.hash !== '#cert') return;
    setTimeout(function () {
      var m = document.getElementById('cert'), l = document.querySelector('a[href="#cert"]');
      if (m && m.hidden && l) l.click();
    }, 300);
  }
  function start() { newLinks(); docLinks(); same(); build(); certDocs(); certOpen(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
