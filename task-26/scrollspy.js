const links=document.querySelectorAll('.toc a');
const sections=document.querySelectorAll('main section');
function updateActive(){
  let index=sections.length-1;
  sections.forEach((sec,i)=>{
    if(window.scrollY >= sec.offsetTop-100) index=i;
  });
  links.forEach(a=>a.classList.remove('active'));
  links[index].classList.add('active');
}
window.addEventListener('scroll',updateActive);
links.forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
}));
updateActive();