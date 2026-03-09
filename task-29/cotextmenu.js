const menu=document.getElementById('context-menu');
document.addEventListener('contextmenu',e=>{
  e.preventDefault();
  menu.style.top=e.pageY+'px';
  menu.style.left=e.pageX+'px';
  menu.style.display='block';
});
document.addEventListener('click',()=>{ menu.style.display='none'; });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') menu.style.display='none'; });