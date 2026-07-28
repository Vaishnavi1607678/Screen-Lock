/**
 * AI Tax Assistant & Write-off Scanner Module
 */
class TaxModule {
  constructor() {
    this.suggestions = [
      {
        title: 'Home Office & Dedicated Workspace Deduction',
        amount: 3200,
        category: 'Workspace',
        description: 'Simplified $5/sq ft home office calculation across 640 sq ft dedicated tech studio space.'
      },
      {
        title: 'Cloud Infrastructure & OpenAI API Models',
        amount: 4850,
        category: 'Software & Hardware',
        description: '100% write-off for server hosting, GPU compute, and LLM token usage under Section 179.'
      },
      {
        title: 'Professional Development & Conference Travel',
        amount: 2100,
        category: 'Education & Travel',
        description: 'AI Developers Conference flight, lodging, and 50% business meal expenses.'
      }
    ];
  }

  renderTaxInsights() {
    const box = document.getElementById('tax-insights-box');
    if (!box) return;

    box.innerHTML = this.suggestions.map(s => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid var(--border-glass); padding:1rem; border-radius:8px; margin-bottom:0.75rem;">
        <div>
          <span class="badge badge-primary" style="margin-bottom:0.3rem;">${s.category}</span>
          <h4 style="font-size:0.95rem; font-weight:700; color:#f8fafc;">${s.title}</h4>
          <p style="font-size:0.8rem; color:#94a3b8;">${s.description}</p>
        </div>
        <div style="text-align:right;">
          <span style="font-size:0.75rem; color:#10b981;">POTENTIAL SAVINGS</span>
          <h3 style="color:#10b981; font-weight:700;">+$${s.amount.toLocaleString()}</h3>
        </div>
      </div>
    `).join('');
  }

  scanWriteoffs() {
    app.showToast('Scanning expenses & receipts for tax write-offs...', 'primary');
    setTimeout(() => {
      this.suggestions.push({
        title: 'Hardware Equipment Deprecation (Section 179)',
        amount: 2499,
        category: 'Hardware',
        description: 'Immediate 100% deduction for primary developer workstation purchased in Q2.'
      });
      this.renderTaxInsights();
      app.showToast('Identified +$2,499 in additional tax savings!', 'emerald');
    }, 600);
  }
}

window.taxModule = new TaxModule();
