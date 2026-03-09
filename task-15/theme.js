const btn=document.getElementById('theme-toggle');
const root=document.body;
const storedTheme=localStorage.getItem('theme');
const prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;

if(storedTheme){root.className=storedTheme;}
else{root.className=prefersDark?'dark':'light';}

btn.addEventListener('click',()=>{
  const newTheme=root.className==='light'?'dark':'light';
  root.className=newTheme;
  localStorage.setItem('theme',newTheme);
});