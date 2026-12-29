/* 仕上げだけ税理士のお申込みフォーム（/shiage/apply/）。送信先（data-endpoint）が空の確認用では、入力の点検だけをして何も送らない。 */
(function () {
  'use strict';
  var d = document, f = d.getElementById('kf');
  if (!f) return;
  var EP = f.getAttribute('data-endpoint'), MAIL = f.getAttribute('data-mail'), THANKS = f.getAttribute('data-thanks');
  var LAB = JSON.parse(d.getElementById('k-lab').textContent), KEYS = Object.keys(LAB);
  var btn = f.querySelector('button[type=submit]'), st = d.getElementById('k-st'), sum = d.getElementById('k-sum'), out = d.getElementById('k-out');
  var t0 = Date.now(), touched = false;
  btn.disabled = false;
  function box(k) { return f.querySelector('[data-k="' + k + '"]'); }
  function ins(k) { return [].slice.call(f.querySelectorAll('[name="' + k + '"]')); }
  function val(k) {
    var a = ins(k);
    if (a[0].type === 'radio' || a[0].type === 'checkbox') return a.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }).join('／');
    var v = a[0].value.trim();
    return k === 'email' && v.normalize ? v.normalize('NFKC').replace(/\s/g, '') : v;
  }
  function must(k) { return k === 'consent' || !!box(k).querySelector('.req'); }
  function check(k) {
    var v = val(k), t = ins(k)[0].type;
    if (!v) return !must(k) ? '' : k === 'consent' ? '内容を確かめて、印を付けてください。' : t === 'radio' || t === 'checkbox' ? '選んでください。' : LAB[k] + 'を入れてください。';
    if (k === 'email' && !/^[^\s@<>]+@[^\s@<>.]+(\.[^\s@<>.]+)+$/.test(v)) return 'メールアドレスの形を確かめてください（例：name@example.com）。';
    if (k === 'message' && v.length > 2000) return '2,000文字以内で入れてください。';
    return '';
  }
  function show(k, m) {
    var p = d.getElementById('k-' + k + '-e');
    p.textContent = m; p.hidden = !m; box(k).classList.toggle('err', !!m);
    ins(k).forEach(function (x) { if (m) x.setAttribute('aria-invalid', 'true'); else x.removeAttribute('aria-invalid'); });
  }
  function summary(errs) {
    sum.textContent = '';
    var ks = Object.keys(errs);
    sum.hidden = !ks.length;
    if (!ks.length) return;
    sum.appendChild(d.createTextNode('次の項目を確かめてください：'));
    ks.forEach(function (k, i) {
      var a = d.createElement('a'); a.href = '#'; a.textContent = LAB[k] || k;
      a.addEventListener('click', function (e) { e.preventDefault(); if (LAB[k]) ins(k)[0].focus(); });
      if (i) sum.appendChild(d.createTextNode('、')); sum.appendChild(a);
    });
    sum.focus();
  }
  f.addEventListener('change', function (e) {
    out.hidden = !f.querySelector('[data-out]:checked');
    var k = e.target.name; if (touched && LAB[k]) show(k, check(k));
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); touched = true; st.textContent = '';
    var errs = {};
    KEYS.forEach(function (k) { var m = check(k); show(k, m); if (m) errs[k] = m; });
    summary(errs);
    if (Object.keys(errs).length) return;
    if (!EP) { st.textContent = '入力の点検は通りました。確認用のページのため、送信していません。'; return; }
    var b = new URLSearchParams();
    KEYS.forEach(function (k) { b.append(k, val(k)); });
    b.append('cf_hp', f.elements.cf_hp.value); b.append('el', String(Math.round((Date.now() - t0) / 1000))); b.append('via', 'js');
    b.append('page', (location.origin + location.pathname).slice(0, 300)); b.append('ref', d.referrer.slice(0, 300));
    btn.disabled = true; st.textContent = '送信しています。';
    fetch(EP, { method: 'POST', body: b }).then(function (r) { return r.json(); }).then(function (r) {
      if (r.ok) { location.href = THANKS; return; }
      btn.disabled = false; st.textContent = r.message || '送信できませんでした。';
      if (r.errors) { Object.keys(r.errors).forEach(function (k) { if (LAB[k]) show(k, r.errors[k]); }); summary(r.errors); }
    }).catch(function () {
      btn.disabled = false; st.textContent = '通信が途切れ、送信できたか確かめられませんでした。確認のメールが届かないときは、もう一度送るか、' + MAIL + ' へご連絡ください。';
    });
  });
})();
