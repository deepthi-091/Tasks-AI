const rows = document.querySelectorAll('tbody tr');
const grandTotalEl = document.getElementById('grand-total');
const checkoutBtn = document.getElementById('checkout');

function updateTotals() {
  let grandTotal = 0;
  rows.forEach(row => {
    const price = parseFloat(row.children[1].dataset.price);
    let qty = parseInt(row.querySelector('input').value);
    if(isNaN(qty) || qty < 0) qty = 0;
    row.querySelector('input').value = qty;
    const subtotal = price * qty;
    row.querySelector('.subtotal').textContent = subtotal;
    grandTotal += subtotal;
  });
  grandTotalEl.textContent = grandTotal;
  checkoutBtn.disabled = grandTotal === 0;
}

rows.forEach(row => {
  row.querySelector('input').addEventListener('input', updateTotals);
});

updateTotals();