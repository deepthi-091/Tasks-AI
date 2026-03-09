// Select all tabs and panels
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

// Function to activate a tab
function activateTab(tab) {
  // Remove active class from all tabs and panels
  tabs.forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
    t.setAttribute('tabindex', '-1');
  });
  panels.forEach(p => p.classList.remove('active'));

  // Activate clicked tab
  tab.classList.add('active');
  tab.setAttribute('aria-selected', 'true');
  tab.setAttribute('tabindex', '0');
  const panelId = tab.getAttribute('aria-controls');
  document.getElementById(panelId).classList.add('active');
}

// Click event
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activateTab(tab);
    tab.focus();
  });

  // Keyboard navigation
  tab.addEventListener('keydown', e => {
    const currentIndex = Array.from(tabs).indexOf(tab);
    let newIndex;
    switch(e.key) {
      case 'ArrowRight':
        newIndex = (currentIndex + 1) % tabs.length;
        tabs[newIndex].focus();
        activateTab(tabs[newIndex]);
        break;
      case 'ArrowLeft':
        newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        tabs[newIndex].focus();
        activateTab(tabs[newIndex]);
        break;
      case 'Home':
        tabs[0].focus();
        activateTab(tabs[0]);
        break;
      case 'End':
        tabs[tabs.length - 1].focus();
        activateTab(tabs[tabs.length - 1]);
        break;
    }
  });
});