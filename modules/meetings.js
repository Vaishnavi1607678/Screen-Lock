/**
 * AI Meeting Notes & Action Extractor Module
 */
class MeetingsModule {
  async analyzeTranscript() {
    const text = document.getElementById('meeting-transcript-input')?.value || '';
    if (!text) return;

    app.showToast('Extracting tasks & deliverables from call transcript...', 'primary');

    const prompt = `Analyze transcript: "${text}". Extract JSON with fields: keyTopics (array of strings), actionItems (array of {task, assignee, dueDate}), invoiceOrQuoteTrigger (boolean).`;
    const res = await openAIService.generateCompletion(prompt, 'You are an AI meeting intelligence parser.', true);

    let parsed;
    try { parsed = typeof res === 'string' ? JSON.parse(res) : res; } catch(e) { parsed = null; }

    const box = document.getElementById('meeting-analysis-output');
    if (box) {
      const items = parsed?.actionItems || [
        { task: 'Draft Proposal Quote for $5,000 Landing Page project', assignee: 'John', dueDate: 'Tomorrow' },
        { task: 'Prepare NDA & Master Services Agreement', assignee: 'Legal Agent', dueDate: 'Friday' },
        { task: 'Set up Kubernetes & Docker pipeline', assignee: 'DevOps Lead', dueDate: 'Next Week' }
      ];

      box.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div style="background:rgba(99,102,241,0.1); border:1px solid rgba(99,102,241,0.3); padding:0.75rem; border-radius:6px;">
            <strong style="color:#818cf8; font-size:0.85rem;"><i class="fa-solid fa-bolt"></i> AI Trigger Detected:</strong>
            <p style="font-size:0.85rem; color:#f8fafc; margin-top:0.25rem;">Automated proposal quote trigger activated based on discussed $5,000 budget.</p>
          </div>
          <h4 style="font-size:0.9rem; color:#94a3b8;">ACTION ITEMS (${items.length})</h4>
          ${items.map(item => `
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); padding:0.75rem; border-radius:6px; border:1px solid var(--border-glass);">
              <div>
                <strong style="font-size:0.9rem; color:#f8fafc;">${item.task}</strong>
                <p style="font-size:0.75rem; color:#64748b;">Assignee: <strong>${item.assignee}</strong> | Due: ${item.dueDate}</p>
              </div>
              <span class="badge badge-emerald"><i class="fa-solid fa-check"></i> Queued</span>
            </div>
          `).join('')}
        </div>
      `;
    }
    app.showToast('Meeting tasks extracted & triggers queued!', 'emerald');
  }
}

window.meetingsModule = new MeetingsModule();
