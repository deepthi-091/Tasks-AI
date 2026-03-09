const steps=document.querySelectorAll('.step');
const nextBtn=document.getElementById('next');
const prevBtn=document.getElementById('prev');
const progressbar=document.getElementById('progressbar');
let current=0;

function showStep(index){
  steps.forEach((s,i)=>s.classList.toggle('active',i===index));
  progressbar.style.width=`${((index+1)/steps.length)*100}%`;
}
nextBtn.addEventListener('click',()=>{
  const input=steps[current].querySelector('input');
  if(!input.checkValidity()) return;
  if(current<steps.length-1) current++; showStep(current);
});
prevBtn.addEventListener('click',()=>{ if(current>0) current--; showStep(current); });
showStep(current);