const target=document.getElementById('target');
const log=document.getElementById('log');
const addBtn=document.getElementById('add');
const toggleBtn=document.getElementById('toggle');
let paused=false;

const observer=new MutationObserver(mutations=>{
  if(paused) return;
  mutations.forEach(m=>{
    const type=m.type;
    const desc=type==='childList'?`Child nodes changed: ${m.addedNodes.length} added, ${m.removedNodes.length} removed`:`Attributes changed: ${m.attributeName}`;
    const p=document.createElement('p'); p.textContent=desc; log.appendChild(p); log.scrollTop=log.scrollHeight;
  });
});

observer.observe(target,{childList:true,attributes:true,subtree:true});

addBtn.addEventListener('click',()=>{
  const p=document.createElement('p'); p.textContent='New Element'; target.appendChild(p);
});
toggleBtn.addEventListener('click',()=>{ paused=!paused; });