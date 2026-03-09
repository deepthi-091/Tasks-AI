const notifications=document.getElementById('notifications');
const undoBtn=document.getElementById('undo');
let lastDismissed=null;
notifications.addEventListener('click',e=>{
  if(e.target.classList.contains('close')){
    lastDismissed=e.target.parentElement.cloneNode(true);
    e.target.parentElement.remove();
    undoBtn.classList.add('visible');
    setTimeout(()=>undoBtn.classList.remove('visible'),5000);
  }
});
undoBtn.addEventListener('click',()=>{
  if(lastDismissed){ notifications.appendChild(lastDismissed); lastDismissed=null; undoBtn.classList.remove('visible'); }
});