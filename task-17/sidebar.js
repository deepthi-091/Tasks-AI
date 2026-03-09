const sidebar=document.getElementById('sidebar');
sidebar.querySelectorAll('.toggle').forEach(span=>{
  span.addEventListener('click',()=>{
    const li=span.parentElement;
    li.classList.toggle('open');
    saveState();
  });
});

function saveState(){
  const openSections=[];
  sidebar.querySelectorAll('li').forEach((li,i)=>{
    if(li.classList.contains('open')) openSections.push(i);
  });
  localStorage.setItem('sidebarState',JSON.stringify(openSections));
}

function restoreState(){
  const openSections=JSON.parse(localStorage.getItem('sidebarState')||'[]');
  sidebar.querySelectorAll('li').forEach((li,i)=>{
    if(openSections.includes(i)) li.classList.add('open');
  });
}

restoreState();