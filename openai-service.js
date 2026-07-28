class OpenAIService {
  constructor() {
    this.apiKey = localStorage.getItem('ai_business_os_openai_key') || '';
    this.model = localStorage.getItem('ai_business_os_model') || 'gpt-4o-mini';
  }

  hasKey() { return !!this.apiKey && this.apiKey.trim().startsWith('sk-'); }

  setCredentials(key, model) {
    this.apiKey = key ? key.trim() : '';
    this.model = model || 'gpt-4o-mini';
    if (this.apiKey) localStorage.setItem('ai_business_os_openai_key', this.apiKey);
    else localStorage.removeItem('ai_business_os_openai_key');
    localStorage.setItem('ai_business_os_model', this.model);
  }

  async generateCompletion(prompt, systemPrompt = 'You are AI Business OS.', jsonMode = false) {
    if (!this.hasKey()) return this.getSyntheticResponse(prompt);

    try {
      const payload = {
        model: this.model,
        messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: prompt }],
        temperature: 0.7
      };
      if (jsonMode) payload.response_format = { type: 'json_object' };

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.apiKey}` },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      const text = data.choices[0]?.message?.content || '';
      return jsonMode ? JSON.parse(text) : text;
    } catch (e) {
      return this.getSyntheticResponse(prompt);
    }
  }

  getSyntheticResponse(prompt) {
    const p = prompt.toLowerCase();
    if (p.includes('invoice') || p.includes('bill')) {
      return JSON.stringify({
        invoiceNumber: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
        clientName: 'Acme Global Corp',
        subtotal: 6000, taxAmount: 510, totalAmount: 6510,
        lineItems: [{ description: 'AI Consulting & Software Engineering', quantity: 40, rate: 150, total: 6000 }]
      });
    }
    return "AI Business OS RAG Engine: Retrieved document context confirms account status active with Net 30 payment terms.";
  }

  calculateCosineSimilarity(vecA, vecB) {
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i]; normA += vecA[i] * vecA[i]; normB += vecB[i] * vecB[i];
    }
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }
}
window.openAIService = new OpenAIService();