/* Order via WhatsApp: review bag, collect name/location, build the message and open wa.me. */
(() => {
  const { $, t, money, total, lineTotal, sizeText, byId, onLang, onBag, subtotal, shake } = OL;
  const STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia',
    'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
    'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia',
    'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
  $('#fState').innerHTML = STATES.map(s => `<option ${s === 'Nevada' ? 'selected' : ''}>${s}</option>`).join('');

  function render() {
    const bag = OL.bag, empty = bag.length === 0;
    document.title = `${t('co.title')} · OH LALA Boutique`;
    if (!$('#coDone').hidden) return;
    $('#coGrid').hidden = empty; $('#coEmpty').hidden = !empty;
    $('#coLines').innerHTML = bag.map(l => {
      const p = byId(l.id);
      return `<li><span class="co__thumb"><img src="${p.img}" alt=""><b>${l.qty}</b></span>
        <span><strong>${p.name[OL.lang]}</strong><small>${sizeText(l.size)} · ${t('color.' + p.color)}</small></span>
        <span>${money(lineTotal(p, l.qty))}</span></li>`;
    }).join('');
    $('#coSub').textContent = total(subtotal());
    $('#coTotal').textContent = total(subtotal());
  }

  function message(f) {
    const lines = OL.bag.map((l, i) => {
      const p = byId(l.id);
      return `${i + 1}. ${p.name[OL.lang]} (${t('wa.ref')} ${p.ref}) — ${sizeText(l.size)} · ${t('color.' + p.color)} · ${t('wa.qty')} ${l.qty} · ${money(lineTotal(p, l.qty))}`;
    });
    return [
      t('wa.hello'), '', ...lines, '',
      `${t('wa.subtotal')}: ${total(subtotal())}`, '',
      `${t('wa.name')}: ${f.name}`,
      `${t('wa.location')}: ${f.city}, ${f.state}`,
      f.email ? `${t('wa.email')}: ${f.email}` : '',
      f.notes ? `${t('wa.notes')}: ${f.notes}` : '',
      '', t('wa.thanks')
    ].filter((s, i, a) => s !== '' || a[i - 1] !== '').join('\n').trim();
  }

  const form = $('#coForm');
  form.addEventListener('input', e => e.target.closest('.field')?.classList.remove('has-error'));
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['fName', 'fCity', 'fState'].forEach(id => {
      const el = $('#' + id), bad = !el.value.trim();
      el.closest('.field').classList.toggle('has-error', bad); if (bad) ok = false;
    });
    const email = $('#fEmail');
    if (email.value && !email.checkValidity()) { email.closest('.field').classList.add('has-error'); ok = false; }
    if (!ok) { shake($('#sendBtn')); form.querySelector('.has-error input, .has-error select')?.focus(); return; }

    const text = message({ name: $('#fName').value.trim(), city: $('#fCity').value.trim(), state: $('#fState').value, email: email.value.trim(), notes: $('#fNotes').value.trim() });
    const number = (OL_CONFIG.whatsapp || '').replace(/\D/g, '');
    if (!number) {
      $('#msgPreview').textContent = text; $('#pending').hidden = false;
      $('#pending').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    $('#coGrid').hidden = true; $('#coDone').hidden = false; scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('#copyBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#msgPreview').textContent); OL.toast(t('co.copied')); } catch { getSelection().selectAllChildren($('#msgPreview')); }
  });
  $('#clearBag').addEventListener('click', () => { OL.bag = []; location.href = 'shop.html'; });

  onLang(render); onBag(render);
})();
