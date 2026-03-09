const tooltip=document.getElementById('tooltip');
document.body.addEventListener('mouseover',e=>{
  const t=e.target.closest('[data-tooltip]');
  if(t){
    tooltip.textContent=t.dataset.tooltip;
    const rect=t.getBoundingClientRect();
    tooltip.style.top=`${rect.top-30+window.scrollY}px`;
    tooltip.style.left=`${rect.left+rect.width/2-tooltip.offsetWidth/2+window.scrollX}px`;
    tooltip.style.opacity=1;
  }
});
document.body.addEventListener('mouseout',e=>{
  if(e.target.closest('[data-tooltip]')) tooltip.style.opacity=0;
});