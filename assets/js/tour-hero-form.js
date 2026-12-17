/* Форма заявки в первом экране страниц туров (Карелия, Югра).
   Имя, телефон с выбором страны, кнопка, согласие. Ставится под текст шапки,
   ссылки «Краткий маршрут / Подробная программа» переезжают под форму.
   Отправку делает общий обработчик заявок в коде сайта (amoCRM и Телеграм):
   он сам ловит отправку любой формы с полями name, phone, agree. */
(function () {
  var CSS =
    '#allrecords .thf{width:780px;max-width:100%;margin:28px auto 0;text-align:left;animation:heroIn 1s cubic-bezier(.2,.7,.2,1) .5s both}' +
    '#allrecords .thf__row{display:flex;align-items:center;padding:6px;background:#fff;border-radius:999px;box-shadow:0 10px 30px rgba(19,19,19,.18)}' +
    '#allrecords .thf__row input[type=text],#allrecords .thf__row input[type=tel]{flex:1 1 0;min-width:0;width:100%;height:48px;padding:0 22px;border:0;background:transparent;font:400 16px/22px "Aviapolis",Arial,sans-serif;color:#141C2E;outline:none;border-radius:0;box-shadow:none}' +
    '#allrecords .thf__row input::placeholder{color:#7D8698;opacity:1}' +
    '#allrecords .thf__row .pcc{flex:1 1 0;border-left:1px solid #E3E7EE}' +
    '#allrecords .thf__btn{flex:none;height:48px;padding:0 30px;border:0;border-radius:999px;background:#0039A2;color:#fff;font:700 14px/1 "Aviapolis",Arial,sans-serif;text-transform:uppercase;white-space:nowrap;cursor:pointer;transition:background .2s}' +
    '#allrecords .thf__btn:hover{background:#0043BF}' +
    '#allrecords .thf__hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '#allrecords .thf__agree{display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 0;font-size:14px;line-height:20px;color:#fff;text-shadow:0 1px 8px rgba(19,19,19,.35);cursor:pointer}' +
    '#allrecords .thf__agree input{flex:none;width:16px;height:16px;margin:0;accent-color:#0039A2}' +
    '#allrecords .thf__err{margin:8px 0 0;text-align:center;font-size:14px;line-height:20px;color:#fff;font-weight:700;text-shadow:0 1px 8px rgba(19,19,19,.5)}' +
    '#allrecords .thf__err:empty{display:none}' +
    '#allrecords .thf__ok{width:640px;max-width:100%;margin:28px auto 0;padding:18px 24px;background:#fff;border-radius:20px;font-size:17px;line-height:1.4;color:#0039A2;text-align:center}' +
    '#allrecords .hero .hero-links.thf-links{position:static;margin-top:26px}' +
    '@media (max-width:960px){' +
      '#allrecords .thf{margin-top:22px}' +
      '#allrecords .thf__row{flex-direction:column;align-items:stretch;gap:8px;padding:0;background:none;box-shadow:none;border-radius:0}' +
      '#allrecords .thf__row input[type=text],#allrecords .thf__row input[type=tel]{flex:none;height:50px;padding:0 20px;background:#fff;border-radius:999px}' +
      '#allrecords .thf__row .pcc{flex:none!important;border-left:0}' +
      '#allrecords .thf__btn{height:50px}' +
      '#allrecords .thf__agree{justify-content:flex-start;align-items:flex-start;font-size:13px;text-align:left}' +
      '#allrecords .thf__agree input{margin-top:2px}' +
    '}' +
    '@media (max-width:760px){' +
      '#allrecords .hero{padding-bottom:90px}' +
      '#allrecords .hero .hero-links.thf-links{position:static;margin-top:22px;color:#fff;text-shadow:0 1px 8px rgba(19,19,19,.35)}' +
    '}';

  var BUY_CSS =
    '#allrecords .top-r .pill,#allrecords .top-r .thf-buy{width:160px;justify-content:center;box-sizing:border-box}' +
    '#allrecords a.thf-buy{background:transparent!important;color:#fff!important;box-shadow:inset 0 0 0 1.5px #fff;text-decoration:none}' +
    '#allrecords a.thf-buy:hover{background:#fff!important;color:#0039A2!important}' +
    '#allrecords .mnav-btns{display:flex;gap:10px}' +
    '#allrecords .mnav-btns .pill{flex:1 1 0;width:auto;margin:0;justify-content:center}';

  function addBuy(key) {
    var url = key === 'yugra' ? 'https://aviapolis-tour.ru/booking?tour=yugra' : '/booking?tour=karelia';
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

  var BTN = { 'karelia': 'Хочу поехать', 'yugra': 'Хочу поехать' };

  function build() {
    var hero = document.querySelector('#allrecords header.hero');
    var inner = hero && hero.querySelector('.hero-in');
    if (!inner || hero.querySelector('.thf')) return;
    var key = /yugra/.test(location.hostname) ? 'yugra' : 'karelia';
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
      f.hidden = true; ok.hidden = false;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
