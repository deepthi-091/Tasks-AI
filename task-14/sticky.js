const header=document.getElementById('header');
const hero=document.querySelector('.hero');
const observer=new IntersectionObserver(([entry])=>{
  header.classList.toggle('shadow',!entry.isIntersecting);
},{threshold:0});
observer.observe(hero);