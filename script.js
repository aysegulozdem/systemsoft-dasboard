let invoices = [];

fetch('data/invoices.json')
  .then(res => res.json())
  .then(data => {
    invoices = data;
    renderInvoices(invoices);
  });

function renderInvoices(list) {
  const container = document.getElementById('invoice-list');
  container.innerHTML = '';
  list.forEach(inv => {
    const row = document.createElement('div');
    row.className = 'invoice-row';
    row.innerHTML = `
      <span>${inv.date}</span>
      <span>${inv.customer}</span>
      <span>₺${inv.amount}</span>
      <span>${inv.vat}%</span>
      <span>${inv.status}</span>
      <button onclick="sendInvoice(${inv.id})">GİB'e Gönder</button>
    `;
    container.appendChild(row);
  });
}

function sendInvoice(id) {
  alert(`Fatura ${id} GİB'e gönderildi (simülasyon).`);
}

// Filtreleme butonları
document.getElementById('all-btn').addEventListener('click', () => renderInvoices(invoices));
document.getElementById('pending-btn').addEventListener('click', () => {
  renderInvoices(invoices.filter(inv => inv.status === "Beklemede"));
});
document.getElementById('paid-btn').addEventListener('click', () => {
  renderInvoices(invoices.filter(inv => inv.status === "Ödendi"));
});
