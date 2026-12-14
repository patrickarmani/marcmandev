const form = document.querySelector('#briefing');
const statusEl = document.querySelector('#form-status');
const send = form.querySelector('button');
const wa = document.querySelector('#continue-wa');
const params = new URLSearchParams(location.search);
for (const key of ['servico','plano']) {
  const field = form.elements[key];
  const value = params.get(key);
  if ([...field.options].some(o => o.value === value)) field.value = value;
}
const ready = MARCMAN.privacyReady && /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(MARCMAN.endpoint);
if (ready) send.disabled = false;
else statusEl.textContent = 'O envio por formulário ainda não está disponível. Utilize o WhatsApp direto abaixo.';
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!ready || !form.reportValidity()) return;
  send.disabled = true;
  wa.hidden = true;
  statusEl.textContent = 'Enviando briefing…';
  const data = new FormData(form);
  data.set('servico', form.elements.servico.selectedOptions[0].textContent);
  data.set('_subject', 'Novo briefing — Marcman');
  try {
    const response = await fetch(MARCMAN.endpoint, {method:'POST',body:data,headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('Falha no envio');
    const message = 'Olá, Patrick! Enviei para seu e-mail um briefing introdutório e gostaria de conversar sobre um projeto. Me retorne, por gentileza.';
    wa.href = `https://wa.me/${MARCMAN.whatsapp}?text=${encodeURIComponent(message)}`;
    wa.hidden = false;
    statusEl.textContent = 'Briefing aceito pelo serviço de envio. Confirme a mensagem no WhatsApp. Se ele não abrir, use o botão abaixo.';
    form.reset();
    location.assign(wa.href);
  } catch {
    statusEl.textContent = 'Não foi possível confirmar o envio. Confira sua conexão e tente novamente.';
  } finally { send.disabled = false; }
});
