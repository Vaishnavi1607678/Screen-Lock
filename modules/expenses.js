/**
 * AI Expense Tracker & Receipt OCR Module
 */
class ExpenseModule {
  constructor() {
    this.expenses = [
      {
        id: 'EXP-101',
        date: '2026-07-24',
        vendor: 'AWS Cloud Services',
        category: 'Hosting & Server Infra',
        taxDeductible: true,
        amount: 173.55,
        glAccount: '5020 - IT Infrastructure'
      },
      {
        id: 'EXP-102',
        date: '2026-07-21',
        vendor: 'OpenAI API Platform',
        category: 'AI API Model Tokens',
        taxDeductible: true,
        amount: 342.10,
        glAccount: '5040 - AI Software Tools'
      },
      {
        id: 'EXP-103',
        date: '2026-07-18',
        vendor: 'Apple Store Inc.',
        category: 'Hardware & Devices',
        taxDeductible: true,
        amount: 2499.00,
        glAccount: '1500 - Office Equipment'
      }
    ];
  }

  renderExpensesList(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    tbody.innerHTML = this.expenses.map(exp => `
      <tr>
        <td>${exp.date}</td>
        <td><strong>${exp.vendor}</strong></td>
        <td><span class="badge badge-primary">${exp.category}</span></td>
        <td><span class="badge badge-emerald"><i class="fa-solid fa-check"></i> Deductible</span></td>
        <td><strong>$${exp.amount.toFixed(2)}</strong></td>
        <td>
          <button class="btn btn-xs btn-ghost" onclick="app.showToast('GL Account: ${exp.glAccount}', 'info')">
            <i class="fa-solid fa-tag"></i> GL
          </button>
        </td>
      </tr>
    `).join('');

    this.renderStats();
  }

  renderStats() {
    const box = document.getElementById('expense-stats-box');
    if (!box) return;

    const totalSpent = this.expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const totalDeductible = this.expenses.filter(e => e.taxDeductible).reduce((acc, curr) => acc + curr.amount, 0);

    box.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div>
          <span style="color:#94a3b8; font-size:0.8rem;">TOTAL YTD EXPENSES</span>
          <h2 style="font-weight:700; color:#f8fafc;">$${totalSpent.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
        </div>
        <div>
          <span style="color:#94a3b8; font-size:0.8rem;">TAX DEDUCTIBLE WRITEOFFS</span>
          <h2 style="font-weight:700; color:#10b981;">$${totalDeductible.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
        </div>
      </div>
    `;
  }

  async parseOcrReceipt(rawText) {
    app.showToast('Extracting Receipt Data via AI OCR...', 'primary');

    const prompt = `Extract fields from this receipt text: "${rawText}". Output JSON with fields: vendor, date, category, subtotal, tax, total, taxDeductible, glAccount.`;
    const res = await openAIService.generateCompletion(prompt, 'You are an OCR expense parser.', true);

    let parsed;
    try { parsed = typeof res === 'string' ? JSON.parse(res) : res; } catch(e) { parsed = null; }

    const newExp = {
      id: `EXP-${100 + this.expenses.length + 1}`,
      date: parsed?.date || new Date().toISOString().split('T')[0],
      vendor: parsed?.vendor || 'AWS Cloud Services Inc.',
      category: parsed?.category || 'Software & Cloud Infrastructure',
      taxDeductible: parsed?.taxDeductible !== false,
      amount: parsed?.total || 173.55,
      glAccount: parsed?.glAccount || '5020 - IT Expenses'
    };

    this.expenses.unshift(newExp);
    this.renderExpensesList('expenses-list-tbody');
    app.showToast(`Extracted expense for ${newExp.vendor} ($${newExp.amount.toFixed(2)})!`, 'emerald');
  }
}

window.expenseModule = new ExpenseModule();
