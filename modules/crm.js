/**
 * AI Client CRM Module
 */
class CRMModule {
  constructor() {
    this.clients = [
      {
        id: 'CLI-001',
        name: 'Acme Global Corp',
        contact: 'Sarah Jenkins (VP Tech)',
        email: 'sarah@acmeglobal.com',
        ltv: 34500.00,
        healthScore: 94,
        stage: 'Active Account',
        lastInteraction: '2 days ago - Email sent'
      },
      {
        id: 'CLI-002',
        name: 'TechCorp Solutions',
        contact: 'David Miller (CTO)',
        email: 'david@techcorp.io',
        ltv: 14000.00,
        healthScore: 68,
        stage: 'Payment Followup',
        lastInteraction: 'Overdue invoice alert sent'
      },
      {
        id: 'CLI-003',
        name: 'Cyberdyne Systems',
        contact: 'Dr. Miles Dyson (Director)',
        email: 'dyson@cyberdyne.net',
        ltv: 22000.00,
        healthScore: 88,
        stage: 'Proposal Sent',
        lastInteraction: 'Quotation QT-2026-002 sent'
      }
    ];
  }

  renderClients(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = this.clients.map(c => `
      <div class="glass-card crm-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <h3 style="font-size:1.1rem; font-weight:700;">${c.name}</h3>
            <p style="color:#94a3b8; font-size:0.8rem;"><i class="fa-solid fa-user"></i> ${c.contact}</p>
          </div>
          <span class="badge ${c.healthScore > 80 ? 'badge-emerald' : 'badge-amber'}">AI Health ${c.healthScore}%</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:0.5rem; background:rgba(0,0,0,0.2); padding:0.6rem; border-radius:6px;">
          <div>
            <span style="font-size:0.75rem; color:#64748b;">LTV REVENUE</span>
            <p style="font-weight:700; color:#6366f1;">$${c.ltv.toLocaleString()}</p>
          </div>
          <div>
            <span style="font-size:0.75rem; color:#64748b;">STAGE</span>
            <p style="font-weight:600; color:#f8fafc;">${c.stage}</p>
          </div>
        </div>
        <p style="font-size:0.75rem; color:#94a3b8;"><i class="fa-solid fa-clock"></i> ${c.lastInteraction}</p>
        <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
          <button class="btn btn-xs btn-outline w-100" onclick="app.setPrompt('Generate an invoice for ${c.name}')">
            <i class="fa-solid fa-file-invoice"></i> Create Invoice
          </button>
          <button class="btn btn-xs btn-primary w-100" onclick="app.setPrompt('Draft contract for ${c.name}')">
            <i class="fa-solid fa-file-contract"></i> Draft Contract
          </button>
        </div>
      </div>
    `).join('');

    this.populateClientDropdowns();
  }

  populateClientDropdowns() {
    const selects = ['invoice-client-select', 'quote-client-select', 'contract-client-select'];
    selects.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.innerHTML = this.clients.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
      }
    });
  }
}

window.crmModule = new CRMModule();
