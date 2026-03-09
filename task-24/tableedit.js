const table=document.getElementById('editable-table');
table.addEventListener('dblclick',e=>{
  const td=e.target;
  if(td.tagName!=='TD' || td.querySelector('input')) return;
  const oldValue=td.textContent;
  const input=document.createElement('input');
  input.value=oldValue;
  td.textContent='';
  td.appendChild(input);
  input.focus();
  input.addEventListener('keydown',ev=>{
    if(ev.key==='Enter'){ td.textContent=input.value; }
    if(ev.key==='Escape'){ td.textContent=oldValue; }
  });
  input.addEventListener('blur',()=>{ td.textContent=input.value; });
});