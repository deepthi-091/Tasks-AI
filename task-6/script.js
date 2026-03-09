const searchInput = document.getElementById('search-input');
const items = document.querySelectorAll('#item-list li');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();

  items.forEach(item => {
    const text = item.textContent;
    if(query === '') {
      item.innerHTML = text;
      item.style.display = 'block';
      return;
    }

    const index = text.toLowerCase().indexOf(query);
    if(index !== -1) {
      // Highlight matching substring
      const before = text.slice(0, index);
      const match = text.slice(index, index + query.length);
      const after = text.slice(index + query.length);
      item.innerHTML = `${before}<span class="highlight">${match}</span>${after}`;
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
});