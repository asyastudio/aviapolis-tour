/* Выбор страны у поля телефона во всех формах Авиаполис-Тура.
   Слева от номера флаг со стрелкой, по нажатию список стран.
   В самом поле остаётся полный номер с кодом (+7 (912) 345-67-89, +374 77 123456),
   поэтому все обработчики заявок получают номер как раньше. */
(function () {
  var C = [
    ['ru', 'Россия', '7'], ['kz', 'Казахстан', '7'], ['by', 'Беларусь', '375'], ['am', 'Армения', '374'],
    ['az', 'Азербайджан', '994'], ['ge', 'Грузия', '995'], ['kg', 'Киргизия', '996'], ['uz', 'Узбекистан', '998'],
    ['tj', 'Таджикистан', '992'], ['tm', 'Туркменистан', '993'], ['md', 'Молдова', '373'], ['ae', 'ОАЭ', '971'],
    ['tr', 'Турция', '90'], ['cn', 'Китай', '86'], ['il', 'Израиль', '972'], ['rs', 'Сербия', '381'],
    ['cy', 'Кипр', '357'], ['th', 'Таиланд', '66'], ['vn', 'Вьетнам', '84'], ['in', 'Индия', '91'],
    ['mn', 'Монголия', '976'], ['de', 'Германия', '49'], ['fi', 'Финляндия', '358'], ['ee', 'Эстония', '372'],
    ['lv', 'Латвия', '371'], ['lt', 'Литва', '370'], ['fr', 'Франция', '33'], ['it', 'Италия', '39'],
    ['es', 'Испания', '34'], ['gb', 'Великобритания', '44'], ['us', 'США и Канада', '1']
  ];
  var FLAG = 'https://flagcdn.com/w40/';
  var CSS = '.pcc{position:relative;display:block;min-width:0}' +
    '.pcc>input{width:100%!important;box-sizing:border-box!important;margin:0!important}' +
    '.pcc-cc{position:absolute;top:0;bottom:0;display:flex;align-items:center;gap:6px;pointer-events:none;z-index:1}' +
    '.pcc-cc img{display:block;width:22px;height:16px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px rgba(0,0,0,.08)}' +
    '.pcc-cc svg{width:9px;height:6px;opacity:.55}' +
    '.pcc-sel{position:absolute;top:0;bottom:0;left:0;opacity:0;cursor:pointer;z-index:2;font-size:16px;border:0;padding:0;margin:0;-webkit-appearance:none;appearance:none}';

  function byCode(v) {
    var d = v.replace(/\D/g, ''), best = null;
    C.forEach(function (c) { if (d.indexOf(c[2]) === 0 && (!best || c[2].length > best[2].length)) best = c; });
    return best;
  }
  function fmtRu(d) {
    var s = '+7 (' + d.slice(0, 3);
    if (d.length >= 3) s += ') ' + d.slice(3, 6);
    if (d.length >= 6) s += '-' + d.slice(6, 8);
    if (d.length >= 8) s += '-' + d.slice(8, 10);
    return s;
  }
  function fmtIntl(code, d) {
    d = d.slice(0, 15 - code.length);
    return '+' + code + (d ? ' ' + d.replace(/(\d{3})(?=\d)/g, '$1 ') : ' ');
  }

  function enhance(old) {
    if (old.closest('.pcc') || old.hasAttribute('data-phonemask-id') || old.closest('.t706, .t-form')) return;
    var cs = getComputedStyle(old);
    var i = old.cloneNode(true);           /* копия без старых масок +7 */
    old.parentNode.replaceChild(i, old);
    var w = document.createElement('span');
    w.className = 'pcc';
    w.style.flex = cs.flex; w.style.alignSelf = cs.alignSelf;
    w.style.margin = cs.margin; w.style.gridColumn = cs.gridColumn;
    if (cs.display.indexOf('inline') === 0 && cs.flex === '0 1 auto') w.style.display = 'inline-block';
    i.parentNode.insertBefore(w, i); w.appendChild(i);

    var pad = parseFloat(cs.paddingLeft) || 12;
    var lab = document.createElement('span');
    lab.className = 'pcc-cc'; lab.style.left = pad + 'px';
    lab.innerHTML = '<img alt=""><svg viewBox="0 0 9 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l3.5 3.5L8 1"/></svg>';
    lab.style.color = cs.color;
    var img = lab.querySelector('img');
    var sel = document.createElement('select');
    sel.className = 'pcc-sel'; sel.setAttribute('aria-label', 'Код страны');
    sel.style.width = (pad + 40) + 'px';
    C.forEach(function (c, k) { var o = document.createElement('option'); o.value = k; o.textContent = c[1] + ' +' + c[2]; sel.appendChild(o); });
    var o2 = document.createElement('option'); o2.value = 'x'; o2.textContent = 'Другая страна'; sel.appendChild(o2);
    w.appendChild(lab); w.appendChild(sel);
    i.style.setProperty('padding-left', (pad + 44) + 'px', 'important');
    i.setAttribute('inputmode', 'tel');

    var cur = C[0];
    function show(c) {
      cur = c;
      if (c) { img.src = FLAG + c[0] + '.png'; img.style.visibility = ''; sel.value = C.indexOf(c); }
      else { img.style.visibility = 'hidden'; sel.value = 'x'; }
      i.placeholder = !c ? '+ код страны и номер' : c[2] === '7' ? '+7 (___) ___-__-__' : '+' + c[2] + ' ___ ___ ___';
    }
    function format() {
      var v = i.value, j = v.lastIndexOf('+');
      if (j > 0) v = v.slice(j);
      if (!v.trim()) { i.value = ''; return; }
      var d = v.replace(/\D/g, '');
      if (/^\s*\+/.test(v)) {
        var c = byCode(v);
        if (c && (!cur || c[2] !== cur[2])) show(c);
        if (!c) { show(null); i.value = '+' + d.slice(0, 15); return; }
      }
      if (!cur) { i.value = '+' + d.slice(0, 15); return; }
      if (cur[2] === '7') {
        if (/^\s*\+7/.test(v)) d = d.slice(1); else if (d.length > 10 && /^[78]/.test(d)) d = d.slice(1);
        i.value = fmtRu(d.slice(0, 10));
      } else {
        if (/^\s*\+/.test(v) && d.indexOf(cur[2]) === 0) d = d.slice(cur[2].length);
        i.value = fmtIntl(cur[2], d);
      }
    }
    function national() {
      var d = i.value.replace(/\D/g, '');
      if (cur && d.indexOf(cur[2]) === 0) d = d.slice(cur[2].length);
      return d;
    }
    sel.addEventListener('change', function () {
      var d = national();
      if (sel.value === 'x') { show(null); i.value = '+'; }
      else { show(C[+sel.value]); i.value = cur[2] === '7' ? fmtRu(d.slice(0, 10)) : fmtIntl(cur[2], d); }
      i.focus();
      var n = i.value.length; try { i.setSelectionRange(n, n); } catch (e) {}
    });
    i.addEventListener('input', format);
    i.addEventListener('focus', function () { if (!i.value) i.value = !cur ? '+' : cur[2] === '7' ? '+7 (' : '+' + cur[2] + ' '; });
    i.addEventListener('blur', function () { if (!national()) i.value = ''; });
    i.addEventListener('keydown', function (e) {
      if (e.key !== 'Backspace' || i.selectionStart !== i.selectionEnd || i.selectionStart !== i.value.length) return;
      var ch = i.value.slice(-1); if (/\d/.test(ch)) return;
      e.preventDefault();
      var d = national().slice(0, -1);
      i.value = !d ? '' : cur && cur[2] === '7' ? fmtRu(d) : cur ? fmtIntl(cur[2], d) : '+' + d;
    });
    show(cur);
  }

  function run() {
    if (!document.getElementById('pcc-css')) {
      var st = document.createElement('style'); st.id = 'pcc-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    document.querySelectorAll('input[type=tel]').forEach(enhance);
    /* поля, которые скрипты добавляют позже (например, форма в шапке тура) */
    if (!run.mo && 'MutationObserver' in window && document.body) {
      run.mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          m.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1 || (n.closest && n.closest('.pcc'))) return;
            if (n.matches && n.matches('input[type=tel]')) enhance(n);
            else if (n.querySelectorAll) n.querySelectorAll('input[type=tel]').forEach(enhance);
          });
        });
      });
      run.mo.observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 0); });
  else setTimeout(run, 0);
})();
