/**
 * AI Payment Tracker & Automated Reminders Module
 */
class PaymentsModule {
  renderPaymentsList(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    const invoices = invoiceModule.invoices;
    tbody.innerHTML = invoices.map(inv => {
      let strategy = 'Friendly Email Cadence';
      if (inv.status === 'Overdue') strategy = 'Firm Escalation + Legal Notice';
      if (inv.status === 'Paid') strategy = 'Payment Settled - Receipt Sent';

      return `
        <tr>
          <td><strong>${inv.id}</strong></td>
          <td>${inv.clientName}</td>
          <td>$${inv.totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td>${inv.dueDate}</td>
          <td><span class="badge ${inv.status === 'Paid' ? 'badge-emerald' : (inv.status === 'Overdue' ? 'badge-rose' : 'badge-amber')}">${inv.status}</span></td>
          <td>${inv.status === 'Overdue' ? '14 Days Overdue' : '0 Days'}</td>
          <td><span class="badge badge-secondary">${strategy}</span></td>
          <td>
            ${inv.status !== 'Paid' ? `
              <button class="btn btn-xs btn-primary" onclick="paymentsModule.sendReminder('${inv.id}')">
                <i class="fa-solid fa-paper-plane"></i> Send AI Reminder
              </button>
            ` : '<span style="color:#10b981; font-size:0.8rem;"><i class="fa-solid fa-circle-check"></i> Complete</span>'}
          </td>
        </tr>
      `;
    }).join('');
  }

  sendReminder(invId) {
    const inv = invoiceModule.invoices.find(i => i.id === invId);
    if (!inv) return;

    app.showToast(`Sending automated AI payment reminder to ${inv.clientName}...`, 'primary');
    setTimeout(() => {
      app.showToast(`Reminder sent for Invoice ${invId} via Email MCP!`, 'emerald');
    }, 500);
  }
}

window.paymentsModule = new PaymentsModule();
