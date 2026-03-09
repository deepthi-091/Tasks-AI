const durationInput=document.getElementById('duration');
const startBtn=document.getElementById('start');
const pauseBtn=document.getElementById('pause');
const resetBtn=document.getElementById('reset');
const display=document.getElementById('display');
const progress=document.getElementById('progress');

let total=0,elapsed=0,interval=null;

function updateDisplay(){
  const remaining=Math.max(total-elapsed,0);
  const mins=Math.floor(remaining/60); const secs=remaining%60;
  display.textContent=`${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  progress.style.width=`${(elapsed/total)*100}%`;
  if(remaining===0){ clearInterval(interval); interval=null; }
}

startBtn.addEventListener('click',()=>{
  if(interval||durationInput.value<=0) return;
  total=parseInt(durationInput.value); elapsed=0;
  interval=setInterval(()=>{ elapsed+=0.1; updateDisplay(); },100);
});

pauseBtn.addEventListener('click',()=>{
  if(interval){ clearInterval(interval); interval=null; }
});

resetBtn.addEventListener('click',()=>{
  clearInterval(interval); interval=null; elapsed=0; updateDisplay();
});