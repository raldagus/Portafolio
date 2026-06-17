/* ═══════════════════════════════════════
   PORTAFOLIO — AGUSTINA LEIVA DAZA
   modals.js · Lógica de ventanas emergentes
   ═══════════════════════════════════════ */

const overlay = document.getElementById('overlay');

/**
 * Abre una ventana emergente por id.
 * @param {string} id  — 'about' | 'skills' | 'projects' | 'contact'
 */
function openModal(id) {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));

  const modal = document.getElementById('modal-' + id);
  if (!modal) return;

  modal.classList.add('active');
  overlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

/** Cierra todas las ventanas emergentes. */
function closeModal() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  overlay.classList.remove('visible');
  document.body.style.overflow = '';
}

/** Cierra si el click fue sobre el fondo (no dentro del modal). */
function closeOnOverlay(e) {
  if (e.target === overlay) closeModal();
}

/** Cierra con la tecla Escape. */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
