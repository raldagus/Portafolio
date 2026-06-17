/* ═══════════════════════════════════════
   PORTAFOLIO — AGUSTINA LEIVA DAZA
   contact.js · Formulario de contacto
   ═══════════════════════════════════════ */

// Obtener access key gratuita en: https://web3forms.com/
// Ingresar raldagus98@gmail.com y reemplazar el valor de abajo.
const WEB3FORMS_KEY = '6a09ddff-9313-46c9-93c6-c633e6396dd6';

async function sendMail(e) {
  e.preventDefault();

  const f = e.target;
  const btn = f.querySelector('.btn-send');
  const originalText = btn.textContent;

  const data = {
    access_key: WEB3FORMS_KEY,
    name: f.name.value,
    email: f.email.value,
    subject: f.subject.value || 'Contacto desde portafolio',
    message: f.message.value,
  };

  btn.disabled = true;
  btn.textContent = 'Enviando…';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (json.success) {
      btn.textContent = '¡Mensaje enviado!';
      f.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    } else {
      throw new Error(json.message);
    }
  } catch {
    btn.textContent = 'Error, intentá de nuevo';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    }, 3000);
  }
}
