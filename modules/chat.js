/**
 * AI Business RAG Chat & Knowledge Base Module
 * Vectors, Indexing & Retrieval
 */
class ChatModule {
  constructor() {
    this.knowledgeVectorStore = [
      {
        id: 'doc-inv-001',
        title: 'Invoice #INV-2026-001 Acme Corp',
        text: 'Invoice #INV-2026-001 issued to Acme Global Corp on 2026-07-15 for $13,562.50. Status: Paid. Covers LangGraph Multi-Agent Setup ($7,500) and Vector Indexing ($5,000).',
        vector: [0.12, 0.85, 0.44, 0.91, 0.22]
      },
      {
        id: 'doc-inv-002',
        title: 'Invoice #INV-2026-002 TechCorp',
        text: 'Invoice #INV-2026-002 issued to TechCorp Solutions for $4,882.50. Status: Overdue by 14 days. Covers Frontend Refactoring and Docker Containerization.',
        vector: [0.88, 0.15, 0.33, 0.12, 0.77]
      },
      {
        id: 'doc-msa-001',
        title: 'Master Services Agreement Terms',
        text: 'Standard payment terms are Net 30 days. Intellectual property rights transfer 100% to client upon full receipt of total payment. Warranty period: 30 days.',
        vector: [0.45, 0.72, 0.81, 0.19, 0.64]
      },
      {
        id: 'doc-tax-001',
        title: 'Q3 Tax Guidelines',
        text: 'Estimated Q3 tax write-offs total $24,650 across cloud hosting, OpenAI API usage, home office, and workstation hardware deprecation.',
        vector: [0.33, 0.44, 0.12, 0.98, 0.55]
      }
    ];
  }

  async sendQuery() {
    const input = document.getElementById('rag-chat-input');
    const query = input?.value || '';
    if (!query.trim()) return;

    input.value = '';
    this.appendMessage('user', query);

    app.showToast('Searching Vector Database via Hybrid Dense RAG...', 'primary');

    // Simulate query embedding vector
    const queryVec = [0.25, 0.75, 0.50, 0.60, 0.40];

    // Score documents with Cosine Similarity
    const scoredDocs = this.knowledgeVectorStore.map(doc => ({
      ...doc,
      score: openAIService.calculateCosineSimilarity(queryVec, doc.vector)
    })).sort((a, b) => b.score - a.score);

    const topContext = scoredDocs.slice(0, 2).map(d => `[Source: ${d.title} (Score: ${(d.score * 100).toFixed(1)}%)]\n${d.text}`).join('\n\n');

    const prompt = `User question: "${query}"\n\nRetrieved RAG Documents:\n${topContext}\n\nAnswer concisely based strictly on retrieved facts.`;

    const answer = await openAIService.generateCompletion(
      prompt,
      'You are an executive RAG AI Business Assistant.'
    );

    this.appendMessage('assistant', answer, scoredDocs.slice(0, 2));
  }

  appendMessage(role, text, sources = null) {
    const container = document.getElementById('rag-chat-messages');
    if (!container) return;

    const div = document.createElement('div');
    div.className = `chat-message ${role}`;

    let sourcesHtml = '';
    if (sources && sources.length > 0) {
      sourcesHtml = `
        <div style="margin-top:0.75rem; padding-top:0.5rem; border-top:1px solid var(--border-glass); font-size:0.75rem; color:#94a3b8;">
          <strong style="color:#818cf8;"><i class="fa-solid fa-database"></i> RAG Vector Sources:</strong>
          ${sources.map(s => `<div style="margin-top:0.2rem;">• <code>${s.title}</code> (Similarity: ${(s.score * 100).toFixed(1)}%)</div>`).join('')}
        </div>
      `;
    }

    div.innerHTML = `
      <div class="message-avatar"><i class="fa-solid ${role === 'user' ? 'fa-user' : 'fa-robot'}"></i></div>
      <div class="message-body">
        <p>${text.replace(/\n/g, '<br>')}</p>
        ${sourcesHtml}
      </div>
    `;

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }
}

window.chatModule = new ChatModule();
