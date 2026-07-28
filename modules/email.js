/**
 * AI Email Assistant & MCP Workflow Trigger Module
 */
class EmailModule {
  constructor() {
    this.samples = {
      new_website: `From: client@acmeglobal.com
Subject: Inquiry: Website & AI Integration Quote

Hi Team,
We would like to hire you for a complete website redesign and AI Chatbot integration. Our target budget is $8,500 and we hope to kick off next week. Could you please send over a formal scope proposal quote and contract?

Best,
Sarah Jenkins`,

      invoice_question: `From: finance@techcorp.io
Subject: Question regarding Overdue Invoice #INV-2026-002

Hi,
We received your payment reminder for Invoice #INV-2026-002 ($4,882.50). Could you confirm wire transfer details or resend the Stripe payment link so we can process it today?

Thanks,
David Miller`,

      contract_review: `From: dyson@cyberdyne.net
Subject: Contract NDA Clause Clarification

Hello,
We are reviewing the draft NDA. Please confirm if 100% of IP is transferred upon initial milestone or final invoice completion.

Regards,
Dr. Dyson`
    };
  }

  loadSample(key) {
    const input = document.getElementById('email-body-input');
    if (input && this.samples[key]) {
      input.value = this.samples[key];
    }
  }

  async processEmail() {
    const content = document.getElementById('email-body-input')?.value || '';
    if (!content) return;

    app.showToast('Routing email through LangGraph Agents & MCP Server...', 'primary');

    // Simulate graph node progression
    mcpLangGraphModule.simulateNodeRun();

    const responseText = await openAIService.generateCompletion(
      `Draft a professional, automated email response to this inbound email: "${content}". Automatically offer relevant next steps (e.g. sending quote, contract link, or payment wire details).`,
      'You are an executive AI Business Email Assistant.'
    );

    const box = document.getElementById('email-draft-response-box');
    if (box) {
      box.innerHTML = `
        <div style="background:rgba(255,255,255,0.03); border:1px solid var(--border-glass-light); padding:1rem; border-radius:8px;">
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-glass); padding-bottom:0.5rem; margin-bottom:0.75rem;">
            <span class="badge badge-emerald"><i class="fa-solid fa-robot"></i> AI Draft Ready</span>
            <span style="font-size:0.8rem; color:#94a3b8;">Tone: Professional Executive</span>
          </div>
          <div style="white-space: pre-wrap; font-size:0.9rem; color:#e2e8f0; line-height:1.6;">
${responseText}
          </div>
          <div style="display:flex; gap:0.5rem; margin-top:1rem;">
            <button class="btn btn-sm btn-gradient" onclick="app.showToast('Email sent via Gmail MCP Tool!', 'emerald')">
              <i class="fa-solid fa-paper-plane"></i> Send via Gmail MCP
            </button>
            <button class="btn btn-sm btn-outline" onclick="quotationModule.generateFromPrompt('${content.replace(/'/g, "\\'")}', 'Acme Global Corp')">
              <i class="fa-solid fa-file-signature"></i> Auto-Generate Proposal Quote
            </button>
          </div>
        </div>
      `;
    }
  }
}

window.emailModule = new EmailModule();
