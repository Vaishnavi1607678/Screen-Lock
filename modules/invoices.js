/**
 * AI Invoice Generator Module
 */
class InvoiceModule {
  constructor() {
    this.invoices = [
      {
        id: 'INV-2026-001',
        clientName: 'Acme Global Corp',
        description: 'AI RAG Knowledge Base & Web OS Integration',
        issueDate: '2026-07-15',
        dueDate: '2026-08-15',
        subtotal: 12500.00,
        taxAmount: 1062.50,
        totalAmount: 13562.50,
        status: 'Paid',
        lineItems: [
          { description: 'LangGraph Multi-Agent Setup', quantity: 1, rate: 7500, total: 7500 },
          { description: 'Vector Embeddings Indexing', quantity: 1, rate: 5000, total: 5000 }
        ]
      },
      {
        id: 'INV-2026-002',
        clientName: 'TechCorp Solutions',
        description: 'Full-Stack Development & Kubernetes Setup',
        issueDate: '2026-06-28',
        dueDate: '2026-07-28',
        subtotal: 4500.00,
        taxAmount: 382.50,
        totalAmount: 4882.50,
        status: 'Overdue',
        lineItems: [
          { description: 'Frontend Refactoring', quantity: 30, rate: 120, total: 3600 },
          { description: 'Docker Containerization', quantity: 1, rate: 900, total: 900 }
        ]
      },
      {
        id: 'INV-2026-003',
        clientName: 'Cyberdyne Systems',
        description: 'Fine-tuning AI Model for OCR Receipt Parsing',
        issueDate: '2026-07-20',
        dueDate: '2026-08-20',
        subtotal: 7500.00,
        taxAmount: 637.50,
        totalAmount: 8137.50,
        status: 'Pending',
        lineItems: [
          { description: 'JSONL Training Dataset Preparation', quantity: 1, rate: 3000, total: 3000 },
          { description: 'Model Training & Evaluation', quantity: 1, rate: 4500, total: 4500 }
        ]
      }
    ];
  }

  renderInvoicesList(tbodyId, filter = 'all') {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    let items = this.invoices;
    if (filter !== 'all') {
      items = items.filter(inv => inv.status.toLowerCase() === filter.toLowerCase());
    }

    tbody.innerHTML = items.map(inv => {
      let badgeClass = 'badge-primary';
      if (inv.status === 'Paid') badgeClass = 'badge-emerald';
      if (inv.status === 'Overdue') badgeClass = 'badge-rose';
      if (inv.status === 'Pending') badgeClass = 'badge-amber';

      return `
        <tr>
          <td><strong>${inv.id}</strong></td>
          <td>${inv.clientName}</td>
          <td>${inv.description}</td>
          <td>$${inv.subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td>$${inv.taxAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td><strong>$${inv.totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</strong></td>
          <td><span class="badge ${badgeClass}">${inv.status}</span></td>
          <td>
            <button class="btn btn-xs btn-outline" onclick="invoiceModule.previewInvoice('${inv.id}')">
              <i class="fa-solid fa-eye"></i> View / PDF
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  async generateFromPrompt(promptText, clientName, taxRate) {
    app.showToast('Generating AI Invoice via OpenAI...', 'primary');
    
    const systemPrompt = 'You are an AI Invoice Parsing Engine. Extract structured invoice data from prompt in JSON format with fields: invoiceNumber, clientName, description, lineItems (array of {description, quantity, rate, total}), subtotal, taxAmount, totalAmount.';
    
    let resultJson;
    const rawRes = await openAIService.generateCompletion(promptText, systemPrompt, true);
    
    if (typeof rawRes === 'string') {
      try { resultJson = JSON.parse(rawRes); } catch(e) { resultJson = null; }
    } else {
      resultJson = rawRes;
    }

    const invId = `INV-2026-00${this.invoices.length + 1}`;
    const newInv = {
      id: resultJson?.invoiceNumber || invId,
      clientName: clientName || resultJson?.clientName || 'Acme Global Corp',
      description: promptText.slice(0, 45) + '...',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
      subtotal: resultJson?.subtotal || 6000,
      taxAmount: resultJson?.taxAmount || 510,
      totalAmount: resultJson?.totalAmount || 6510,
      status: 'Pending',
      lineItems: resultJson?.lineItems || [
        { description: 'AI Consulting & Software Engineering', quantity: 40, rate: 150, total: 6000 }
      ]
    };

    this.invoices.unshift(newInv);
    this.renderInvoicesList('invoices-list-tbody');
    this.renderInvoicesList('dash-invoices-tbody');
    this.renderPreviewCard('invoice-live-preview-box', newInv);
    
    app.showToast(`Invoice ${newInv.id} created successfully!`, 'emerald');
    return newInv;
  }

  previewInvoice(id) {
    const inv = this.invoices.find(i => i.id === id);
    if (!inv) return;
    this.renderPreviewCard('invoice-live-preview-box', inv);
    this.openPdfModal(inv);
  }

  renderPreviewCard(containerId, inv) {
    const box = document.getElementById(containerId);
    if (!box) return;

    box.innerHTML = `
      <div class="printable-sheet">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1.5rem; border-bottom: 2px solid #6366f1; padding-bottom: 1rem;">
          <div>
            <h2 style="color:#6366f1; font-weight:800; font-size:1.6rem;">INVOICE</h2>
            <p style="color:#64748b; font-size:0.85rem;">Invoice #: <strong>${inv.id}</strong></p>
          </div>
          <div style="text-align:right;">
            <h3 style="font-size:1.1rem; color:#0f172a;">AI Business OS Inc.</h3>
            <p style="font-size:0.8rem; color:#64748b;">Date: ${inv.issueDate} | Due: ${inv.dueDate}</p>
          </div>
        </div>

        <div style="margin-bottom: 1.5rem; background:#f8fafc; padding: 1rem; border-radius: 6px;">
          <h4 style="font-size:0.8rem; color:#64748b; text-transform:uppercase;">Billed To:</h4>
          <strong style="font-size:1.1rem; color:#0f172a;">${inv.clientName}</strong>
        </div>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th style="text-align:center;">Qty</th>
              <th style="text-align:right;">Rate</th>
              <th style="text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${inv.lineItems.map(item => `
              <tr>
                <td>${item.description}</td>
                <td style="text-align:center;">${item.quantity}</td>
                <td style="text-align:right;">$${item.rate.toLocaleString()}</td>
                <td style="text-align:right;">$${item.total.toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div style="display:flex; justify-content:flex-end; margin-top: 1.5rem;">
          <div style="width: 240px;">
            <div style="display:flex; justify-content:space-between; padding:0.4rem 0; font-size:0.9rem;">
              <span>Subtotal:</span>
              <strong>$${inv.subtotal.toLocaleString(undefined, {minimumFractionDigits:2})}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; padding:0.4rem 0; font-size:0.9rem;">
              <span>Tax:</span>
              <span>$${inv.taxAmount.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
            </div>
            <div style="display:flex; justify-content:space-between; padding:0.6rem 0; font-size:1.1rem; border-top:2px solid #0f172a; color:#6366f1;">
              <strong>Total Due:</strong>
              <strong>$${inv.totalAmount.toLocaleString(undefined, {minimumFractionDigits:2})}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  openPdfModal(inv) {
    const content = document.getElementById('pdf-printable-content');
    if (content) {
      content.innerHTML = document.getElementById('invoice-live-preview-box').innerHTML;
    }
    const modal = document.getElementById('invoice-pdf-modal');
    if (modal) modal.classList.add('active');
  }
}

window.invoiceModule = new InvoiceModule();
