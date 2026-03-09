const slides=document.querySelectorAll('.slide');
const dotsContainer=document.querySelector('.dots');
let current=0;

slides.forEach((_,i)=>{
  const dot=document.createElement('span');
  if(i===0) dot.classList.add('active');
  dot.addEventListener('click',()=>showSlide(i));
  dotsContainer.appendChild(dot);
});

function showSlide(index){
  slides.forEach((s,i)=>{ s.style.transform=`translateX(${100*(i-index)}%)`; s.setAttribute('aria-hidden',i!==index); });
  dotsContainer.querySelectorAll('span').forEach((d,i)=>d.classList.toggle('active',i===index));
  current=index;
}

document.getElementById('prev').addEventListener('click',()=>showSlide((current-1+slides.length)%slides.length));
document.getElementById('next').addEventListener('click',()=>showSlide((current+1)%slides.length));