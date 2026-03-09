const container=document.getElementById('list-container');
const totalItems=10000;
const itemHeight=40;
const visibleCount=Math.ceil(container.clientHeight/itemHeight);
let scrollTop=0;

const spacerTop=document.createElement('div');
const spacerBottom=document.createElement('div');
container.appendChild(spacerTop);
container.appendChild(spacerBottom);

function render(){
  const start=Math.floor(scrollTop/itemHeight);
  const end=Math.min(start+visibleCount+2,totalItems);
  spacerTop.style.height=(start*itemHeight)+'px';
  spacerBottom.style.height=((totalItems-end)*itemHeight)+'px';
  const fragment=document.createDocumentFragment();
  for(let i=start;i<end;i++){
    const div=document.createElement('div');
    div.className='item'; div.textContent=`Item ${i+1}`;
    fragment.appendChild(div);
  }
  container.innerHTML='';
  container.appendChild(spacerTop);
  container.appendChild(fragment);
  container.appendChild(spacerBottom);
}

container.addEventListener('scroll',()=>{ scrollTop=container.scrollTop; render(); });
render();