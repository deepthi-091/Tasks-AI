const openBtn = document.getElementById('open-modal');
const closeBtn = document.getElementById('close-modal');
const overlay = document.getElementById('modal-overlay');
let lastFocused;

function trapFocus(modal) {
  const focusable = modal.querySelectorAll('button, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  modal.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      if(e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if(!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
    if(e.key === 'Escape') closeModal();
  });
}

function openModal() {
  lastFocused = document.activeElement;
  overlay.classList.add('active');
  trapFocus(overlay);
  overlay.querySelector('button').focus();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('active');
  lastFocused.focus();
  document.body.style.overflow = '';
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => {
  if(e.target === overlay) closeModal();
});