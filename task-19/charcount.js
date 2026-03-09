const text=document.getElementById('text');
const counter=document.getElementById('counter');
const max=text.maxLength;
text.addEventListener('input',()=>{
  const len=text.value.length;
  counter.textContent=`${len} / ${max}`;
  counter.className=len>=max*0.8?'warning':'';
});