/**
 * AI Quotation & Proposal Generator Module
 */
class QuotationModule {
  constructor() {
    this.quotations = [
      {
        id: 'QT-2026-001',
        clientName: 'Acme Global Corp',
        projectTitle: 'E-commerce AI Recommendation & Chat Integration',
        estimatedTotal: 8500.00,
        validUntil: '2026-08-30',
        status: 'Approved',
        milestones: [
          { phase: 'Discovery & Dataset Ingestion', amount: 2500 },
          { phase: 'AI Chat RAG System Build', amount: 4000 },
          { phase: 'Testing & Launch', amount: 2000 }
        ]
      },
      {
        id: 'QT-2026-002',
        clientName: 'Cyberdyne Systems',
        projectTitle: 'Automated Fine-Tuning OCR Receipt Pipeline',
        estimatedTotal: 14000.00,
        validUntil: '2026-08-25',
        status: 'Sent',
        milestones: [
          { phase: 'Data Labeling & JSONL Preparation', amount: 5000 },
          { phase: 'Model Fine-tuning & Evaluation', amount: 9000 }
        ]
      }
    ];
  }

  renderQuotationsList(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    tbody.innerHTML = this.quotations.map(qt => `
      <tr>
        <td><strong>${qt.id}</strong></td>
        <td>${qt.clientName}</td>
        <td>${qt.projectTitle}</td>
        <td><strong>$${qt.estimatedTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</strong></td>
        <td>${qt.validUntil}</td>
        <td><span class="badge ${qt.status === 'Approved' ? 'badge-emerald' : 'badge-amber'}">${qt.status}</span></td>
        <td>
          <button class="btn btn-xs btn-primary" onclick="quotationModule.convertToInvoice('${qt.id}')">
            <i class="fa-solid fa-bolt"></i> 1-Click Convert to Invoice
          </button>
        </td>
      </tr>
    `).join('');
  }

  async generateFromPrompt(promptText, clientName) {
    app.showToast('Drafting AI Proposal Quote...', 'primary');

    const raw = await openAIService.generateCompletion(
      promptText,
      'Extract quotation scope and milestones in JSON with fields: quoteNumber, projectTitle, estimatedTotal, deliverables, milestones (array of {phase, amount}).',
      true
    );

    let parsed;
    try { parsed = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch(e) { parsed = null; }

    const newQuote = {
      id: `QT-2026-00${this.quotations.length + 1}`,
      clientName: clientName || 'Acme Global Corp',
      projectTitle: parsed?.projectTitle || 'Custom AI Software Development',
      estimatedTotal: parsed?.estimatedTotal || 8000,
      validUntil: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
      status: 'Sent',
      milestones: parsed?.milestones || [
        { phase: 'Phase 1: Setup & RAG Vector Store', amount: 3500 },
        { phase: 'Phase 2: UI & Production Handover', amount: 4500 }
      ]
    };

    this.quotations.unshift(newQuote);
    this.renderQuotationsList('quotations-list-tbody');
    this.renderPreviewCard('quote-preview-box', newQuote);
    app.showToast(`Quotation ${newQuote.id} created!`, 'emerald');
  }

  renderPreviewCard(containerId, qt) {
    const box = document.getElementById(containerId);
    if (!box) return;

    box.innerHTML = `
      <div class="printable-sheet">
        <h2 style="color:#a855f7; border-bottom: 2px solid #a855f7; padding-bottom: 0.5rem; margin-bottom: 1rem;">PROPOSAL QUOTATION</h2>
        <p><strong>Quote ID:</strong> ${qt.id}</p>
        <p><strong>Prepared For:</strong> ${qt.clientName}</p>
        <p><strong>Project:</strong> ${qt.projectTitle}</p>
        
        <h4 style="margin-top:1.5rem; color:#475569;">Milestone Estimate Breakdown</h4>
        <table>
          <thead>
            <tr>
              <th>Deliverable Milestone</th>
              <th style="text-align:right;">Estimate</th>
            </tr>
          </thead>
          <tbody>
            ${qt.milestones.map(m => `
              <tr>
                <td>${m.phase}</td>
                <td style="text-align:right;">$${m.amount.toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div style="text-align:right; margin-top: 1rem;">
          <h3 style="color:#6366f1;">Total Project Estimate: $${qt.estimatedTotal.toLocaleString()}</h3>
        </div>
      </div>
    `;
  }

  convertToInvoice(quoteId) {
    const qt = this.quotations.find(q => q.id === quoteId);
    if (!qt) return;

    invoiceModule.invoices.unshift({
      id: `INV-2026-00${invoiceModule.invoices.length + 1}`,
      clientName: qt.clientName,
      description: `Converted from Quotation ${qt.id}: ${qt.projectTitle}`,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
      subtotal: qt.estimatedTotal,
      taxAmount: qt.estimatedTotal * 0.085,
      totalAmount: qt.estimatedTotal * 1.085,
      status: 'Pending',
      lineItems: qt.milestones.map(m => ({ description: m.phase, quantity: 1, rate: m.amount, total: m.amount }))
    });

    qt.status = 'Approved';
    this.renderQuotationsList('quotations-list-tbody');
    invoiceModule.renderInvoicesList('invoices-list-tbody');
    invoiceModule.renderInvoicesList('dash-invoices-tbody');
    
    app.showToast(`Quote ${quoteId} converted to Invoice!`, 'emerald');
    app.switchView('invoices');
  }
}

window.quotationModule = new QuotationModule();
