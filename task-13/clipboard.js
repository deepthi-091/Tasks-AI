const btn=document.getElementById('copy-btn');
const text=document.getElementById('text');
const tooltip=document.getElementById('tooltip');

btn.addEventListener('click',()=>{
  navigator.clipboard.writeText(text.textContent);
  tooltip.classList.add('show');
  setTimeout(()=>{tooltip.classList.remove('show');},2000);
});