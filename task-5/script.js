// Select table
const table = document.getElementById('sortable-table');
const headers = table.querySelectorAll('th');
const tbody = table.querySelector('tbody');

headers.forEach((header, index) => {
  header.addEventListener('click', () => {
    const type = header.getAttribute('data-type');
    const currentDir = header.classList.contains('asc') ? 'asc' :
                       header.classList.contains('desc') ? 'desc' : null;
    const newDir = currentDir === 'asc' ? 'desc' : 'asc';

    // Remove classes from all headers
    headers.forEach(h => h.classList.remove('asc','desc'));
    header.classList.add(newDir);

    const rows = Array.from(tbody.querySelectorAll('tr'));

    // Sort rows
    rows.sort((a,b) => {
      let aText = a.children[index].textContent.trim();
      let bText = b.children[index].textContent.trim();

      if(type === 'number') {
        aText = parseFloat(aText);
        bText = parseFloat(bText);
      } else {
        aText = aText.toLowerCase();
        bText = bText.toLowerCase();
      }

      if(aText < bText) return newDir === 'asc' ? -1 : 1;
      if(aText > bText) return newDir === 'asc' ? 1 : -1;
      return 0; // stable sort
    });

    // Append sorted rows
    rows.forEach(row => tbody.appendChild(row));
  });
});