const list = document.getElementById('drag-list');
let dragSrc = null;

list.querySelectorAll('li').forEach(item => {
  item.addEventListener('dragstart', e => {
    dragSrc = item;
    e.dataTransfer.effectAllowed = 'move';
  });
  item.addEventListener('dragover', e => { e.preventDefault(); });
  item.addEventListener('drop', e => {
    e.preventDefault();
    if(dragSrc !== item) {
      const nodes = Array.from(list.children);
      const srcIndex = nodes.indexOf(dragSrc);
      const targetIndex = nodes.indexOf(item);
      if(srcIndex < targetIndex) item.after(dragSrc);
      else item.before(dragSrc);
    }
  });
});

// Keyboard fallback
list.querySelectorAll('.up').forEach(btn => {
  btn.addEventListener('click', e => {
    const li = e.target.closest('li');
    if(li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
  });
});
list.querySelectorAll('.down').forEach(btn => {
  btn.addEventListener('click', e => {
    const li = e.target.closest('li');
    if(li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
  });
});