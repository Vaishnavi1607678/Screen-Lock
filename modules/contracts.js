/**
 * AI Contract & Legal Generator Module
 */
class ContractModule {
  async generateFromPrompt(contractType, termsText, clientName) {
    app.showToast('Drafting Legal Agreement via AI...', 'primary');

    const prompt = `Draft a legal ${contractType} for client "${clientName}". Specific clauses: ${termsText}`;
    const text = await openAIService.generateCompletion(
      prompt,
      'You are a legal AI contract drafter. Produce formal, professional, binding contract text.'
    );

    const box = document.getElementById('contract-preview-box');
    if (box) {
      box.innerHTML = `
        <div class="printable-sheet">
          <div style="text-align:center; border-bottom: 2px solid #0f172a; padding-bottom: 1rem; margin-bottom: 1.5rem;">
            <h2 style="letter-spacing:1px; text-transform:uppercase;">${contractType.toUpperCase()}</h2>
            <p style="color:#64748b; font-size:0.85rem;">Generated on ${new Date().toLocaleDateString()}</p>
          </div>
          <div style="white-space: pre-wrap; font-size: 0.9rem; line-height: 1.6; color: #334155;">
${text}
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:3rem; padding-top: 1rem; border-top:1px dashed #cbd5e1;">
            <div>
              <p>___________________________</p>
              <p><strong>Service Provider</strong></p>
              <p style="font-size:0.75rem; color:#64748b;">AI Business OS Inc.</p>
            </div>
            <div>
              <p>___________________________</p>
              <p><strong>Client Representative</strong></p>
              <p style="font-size:0.75rem; color:#64748b;">${clientName}</p>
            </div>
          </div>
        </div>
      `;
    }
    app.showToast('Contract generated successfully!', 'emerald');
  }
}

window.contractModule = new ContractModule();
