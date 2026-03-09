const master=document.getElementById('master');
const items=document.querySelectorAll('#list input[type=checkbox]');
master.addEventListener('change',()=>{ items.forEach(i=>i.checked=master.checked); master.indeterminate=false; });
items.forEach(item=>item.addEventListener('change',()=>{
  const checked=[...items].filter(i=>i.checked).length;
  if(checked===0){ master.checked=false; master.indeterminate=false; }
  else if(checked===items.length){ master.checked=true; master.indeterminate=false; }
  else{ master.checked=false; master.indeterminate=true; }
}));