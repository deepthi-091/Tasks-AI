const container = document.getElementById('tags-input');
const hidden = document.getElementById('hidden-tags');
let tags = [];

function renderTags() {
  container.innerHTML='';
  tags.forEach(tag=>{
    const t = document.createElement('span');
    t.className='tag';
    t.textContent=tag;
    const remove=document.createElement('span');
    remove.className='remove'; remove.textContent='x';
    remove.addEventListener('click',()=>{tags=tags.filter(x=>x!==tag); updateHidden(); renderTags();});
    t.appendChild(remove);
    container.appendChild(t);
  });
  const input = document.createElement('input'); input.type='text';
  input.addEventListener('keydown', e=>{
    if(e.key==='Enter'){ e.preventDefault(); addTag(input.value); input.value=''; }
    if(e.key==='Backspace' && input.value===''){ tags.pop(); updateHidden(); renderTags(); }
  });
  container.appendChild(input);
  input.focus();
}

function addTag(value){
  const val=value.trim();
  if(val && !tags.includes(val)){ tags.push(val); updateHidden(); renderTags(); }
}

function updateHidden(){ hidden.value=tags.join(','); }

renderTags();