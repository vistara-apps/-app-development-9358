import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const aiService = {
  async analyzeRegulation(regulation) {
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a regulatory compliance expert. Analyze regulations and provide actionable insights."
          },
          {
            role: "user",
            content: `Analyze this regulation and provide compliance recommendations: ${JSON.stringify(regulation)}`
          }
        ],
        max_tokens: 1000,
        temperature: 0.3
      })
      
      return response.choices[0].message.content
    } catch (error) {
      console.error('Error analyzing regulation:', error)
      return 'Unable to analyze regulation at this time.'
    }
  },

  async generateComplianceInsight(company, filings, regulations) {
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a compliance expert providing strategic insights for businesses."
          },
          {
            role: "user",
            content: `Based on this company data: ${JSON.stringify({ company, filings: filings.length, regulations: regulations.length })}, provide a compliance insight with risk level and recommendations.`
          }
        ],
        max_tokens: 500,
        temperature: 0.4
      })
      
      return {
        insight: response.choices[0].message.content,
        risk_level: Math.random() > 0.7 ? 'High' : Math.random() > 0.4 ? 'Medium' : 'Low',
        generated_at: new Date().toISOString()
      }
    } catch (error) {
      console.error('Error generating insight:', error)
      return {
        insight: 'Unable to generate insight at this time.',
        risk_level: 'Unknown',
        generated_at: new Date().toISOString()
      }
    }
  },

  async autoFillForm(formType, companyData) {
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert at filling out regulatory forms. Return a JSON object with form fields and their values."
          },
          {
            role: "user",
            content: `Auto-fill a ${formType} form for this company: ${JSON.stringify(companyData)}. Return only valid JSON with field names and values.`
          }
        ],
        max_tokens: 1000,
        temperature: 0.2
      })
      
      const content = response.choices[0].message.content
      // Try to parse JSON, fallback to structured text if parsing fails
      try {
        return JSON.parse(content.replace(/```json|```/g, ''))
      } catch {
        return { form_data: content }
      }
    } catch (error) {
      console.error('Error auto-filling form:', error)
      return { error: 'Unable to auto-fill form at this time.' }
    }
  }
}