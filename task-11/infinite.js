const feed = document.getElementById('feed');
const loading = document.getElementById('loading');
let count = 0;

function addCards(n=5) {
  for(let i=0;i<n;i++){
    count++;
    const div = document.createElement('div');
    div.className='card';
    div.textContent=`Card #${count}`;
    feed.appendChild(div);
  }
}

const sentinel = document.getElementById('sentinel');

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      loading.style.display='block';
      setTimeout(()=>{
        addCards();
        loading.style.display='none';
      },800);
    }
  });
});

observer.observe(sentinel);
addCards();