import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_LEADS, INITIAL_TEMPLATES, INITIAL_NOTIFICATIONS } from './src/data/mockData.js';
import { Lead } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Persistent Data Storage Path
const STORAGE_FILE = path.join(process.cwd(), 'leads_store.json');

// Initialize data store from file if exists, otherwise fallback to INITIAL_LEADS
let leads: Lead[] = [];
let templates = [...INITIAL_TEMPLATES];
let notifications = [...INITIAL_NOTIFICATIONS];

function loadStoredData() {
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      const raw = fs.readFileSync(STORAGE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.leads) && parsed.leads.length > 0) {
        leads = parsed.leads;
      } else {
        leads = [...INITIAL_LEADS];
      }
    } else {
      leads = [...INITIAL_LEADS];
      saveDataToDisk();
    }
  } catch (err) {
    console.warn('Erro ao ler leads_store.json, utilizando base inicial:', err);
    leads = [...INITIAL_LEADS];
  }
}

function saveDataToDisk() {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify({ leads, templates, notifications }, null, 2), 'utf-8');
  } catch (err) {
    console.error('Erro ao salvar dados no disco:', err);
  }
}

// Initial Data Load
loadStoredData();

// Initialize Gemini AI client lazily
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

// --- API ROUTES ---

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    totalLeads: leads.length,
    region: 'Ceará/CE',
    agency: 'Landify',
    timestamp: new Date().toISOString(),
  });
});

// GET Leads with optional query filters (search, status, neighborhood, niche)
app.get('/api/leads', (req, res) => {
  const { search, status, neighborhood, niche, source } = req.query;

  let filtered = [...leads];

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        (l.neighborhood && l.neighborhood.toLowerCase().includes(q)) ||
        (l.niche && l.niche.toLowerCase().includes(q))
    );
  }

  if (status && typeof status === 'string' && status !== 'all') {
    filtered = filtered.filter((l) => l.status === status);
  }

  if (neighborhood && typeof neighborhood === 'string' && neighborhood !== 'all') {
    filtered = filtered.filter((l) => l.neighborhood === neighborhood);
  }

  if (niche && typeof niche === 'string' && niche !== 'all') {
    filtered = filtered.filter((l) => l.niche === niche);
  }

  if (source && typeof source === 'string' && source !== 'all') {
    filtered = filtered.filter((l) => l.source === source);
  }

  res.json({
    leads: filtered,
    total: filtered.length,
    grandTotal: leads.length,
  });
});

// GET Stats & Metrics Summary
app.get('/api/stats', (req, res) => {
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === 'novo').length;
  const inNegotiation = leads.filter((l) => l.status === 'em_atendimento' || l.status === 'proposta_enviada').length;
  const wonDeals = leads.filter((l) => l.status === 'ganho').length;
  const lostDeals = leads.filter((l) => l.status === 'perdido').length;

  const totalPipelineValue = leads.reduce((acc, l) => acc + (l.value || 0), 0);
  const wonPipelineValue = leads
    .filter((l) => l.status === 'ganho')
    .reduce((acc, l) => acc + (l.value || 0), 0);

  // Group by Fortaleza neighborhood
  const neighborhoodCounts: Record<string, number> = {};
  leads.forEach((l) => {
    const b = l.neighborhood || 'Outros';
    neighborhoodCounts[b] = (neighborhoodCounts[b] || 0) + 1;
  });

  res.json({
    totalLeads,
    newLeads,
    inNegotiation,
    wonDeals,
    lostDeals,
    conversionRate: totalLeads > 0 ? Number(((wonDeals / totalLeads) * 100).toFixed(1)) : 0,
    totalPipelineValue,
    wonPipelineValue,
    neighborhoodCounts,
  });
});

// POST New Lead
app.post('/api/leads', (req, res) => {
  const { name, phone, email, company, value, source, notes, tags, neighborhood, niche, socials, customPitch } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Nome e telefone/WhatsApp são obrigatórios.' });
  }

  const newLead: Lead = {
    id: `lead-fortal-${Date.now()}`,
    name,
    phone,
    email: email || '',
    company: company || 'Empresa em Fortaleza',
    value: value ? Number(value) : 2800,
    status: 'novo',
    source: source || 'whatsapp_direct',
    city: 'Fortaleza',
    neighborhood: neighborhood || 'Meireles',
    niche: niche || 'Geral',
    socials: socials || {},
    customPitch: customPitch || `Olá ${name}! Vi a ${company || 'sua empresa'} em Fortaleza e gostaria de apresentar as soluções de Landing Page da Landingfy.`,
    notes: notes || '',
    tags: Array.isArray(tags) ? tags : ['Fortaleza', 'Novo Contacto'],
    createdAt: new Date().toISOString(),
    lastContactAt: new Date().toISOString(),
    assignedTo: 'Equipe Landingfy',
    autoMessageSent: true,
    history: [
      {
        id: `h-${Date.now()}-1`,
        timestamp: new Date().toISOString(),
        type: 'system',
        description: `Lead recebido e cadastrado para prospecção em Fortaleza.`,
      },
      {
        id: `h-${Date.now()}-2`,
        timestamp: new Date().toISOString(),
        type: 'whatsapp_sent',
        description: 'Mensagem inicial de prospecção gerada para WhatsApp.',
      },
    ],
  };

  leads.unshift(newLead);
  saveDataToDisk();

  // Trigger internal notification
  const newNotification = {
    id: `notif-${Date.now()}`,
    title: '🔥 Novo Lead em Fortaleza!',
    message: `${name} (${company}) cadastrado no bairro ${neighborhood || 'Fortaleza'}.`,
    timestamp: new Date().toISOString(),
    read: false,
    leadId: newLead.id,
    type: 'new_lead' as const,
  };

  notifications.unshift(newNotification);

  res.status(201).json({ lead: newLead, notification: newNotification });
});

// UPDATE Lead
app.put('/api/leads/:id', (req, res) => {
  const { id } = req.params;
  const index = leads.findIndex((l) => l.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Lead não encontrado.' });
  }

  const current = leads[index];
  const {
    status,
    notes,
    tags,
    value,
    company,
    name,
    phone,
    email,
    neighborhood,
    niche,
    socials,
    customPitch,
    historyItem,
  } = req.body;

  const updatedHistory = [...current.history];
  if (historyItem) {
    updatedHistory.push({
      id: `h-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: historyItem.type || 'system',
      description: historyItem.description,
    });
  } else if (status && status !== current.status) {
    updatedHistory.push({
      id: `h-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'status_change',
      description: `Status alterado de "${current.status}" para "${status}".`,
    });
  }

  const updatedLead: Lead = {
    ...current,
    status: status || current.status,
    notes: notes !== undefined ? notes : current.notes,
    tags: tags || current.tags,
    value: value !== undefined ? Number(value) : current.value,
    company: company !== undefined ? company : current.company,
    name: name || current.name,
    phone: phone || current.phone,
    email: email !== undefined ? email : current.email,
    neighborhood: neighborhood !== undefined ? neighborhood : current.neighborhood,
    niche: niche !== undefined ? niche : current.niche,
    socials: socials !== undefined ? socials : current.socials,
    customPitch: customPitch !== undefined ? customPitch : current.customPitch,
    lastContactAt: new Date().toISOString(),
    history: updatedHistory,
  };

  leads[index] = updatedLead;
  saveDataToDisk();

  res.json({ lead: updatedLead });
});

// DELETE Lead
app.delete('/api/leads/:id', (req, res) => {
  const { id } = req.params;
  leads = leads.filter((l) => l.id !== id);
  saveDataToDisk();
  res.json({ success: true, message: 'Lead removido com sucesso.' });
});

// GET Notifications
app.get('/api/notifications', (req, res) => {
  res.json({ notifications, unreadCount: notifications.filter((n) => !n.read).length });
});

// POST Mark Notifications Read
app.post('/api/notifications/read', (req, res) => {
  notifications = notifications.map((n) => ({ ...n, read: true }));
  res.json({ success: true });
});

// GET WhatsApp Templates
app.get('/api/templates', (req, res) => {
  res.json({ templates });
});

// POST WhatsApp Template
app.post('/api/templates', (req, res) => {
  const { title, category, content, isDefaultAutoReply } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Título e conteúdo são obrigatórios.' });
  }

  if (isDefaultAutoReply) {
    templates = templates.map((t) => ({ ...t, isDefaultAutoReply: false }));
  }

  const newTemplate = {
    id: `tmpl-${Date.now()}`,
    title,
    category: category || 'boas_vindas',
    content,
    isDefaultAutoReply: !!isDefaultAutoReply,
  };

  templates.push(newTemplate);
  res.status(201).json({ template: newTemplate });
});

// AI ASSISTANT: Generate Smart Landingfy Pitch using Gemini
app.post('/api/ai/suggest-reply', async (req, res) => {
  try {
    const { leadName, company, value, status, neighborhood, niche, userPrompt, contextNotes } = req.body;

    const ai = getAIClient();
    if (!ai) {
      // High quality fallback pitch
      return res.json({
        reply: `Olá ${leadName || 'parceiro'}! Sou do time da Landingfy aqui em Fortaleza 🚀\n\nAcompanhamos a atuação da ${company || 'sua empresa'}${neighborhood ? ` no bairro ${neighborhood}` : ''} e vemos um potencial enorme para captar clientes qualificados no WhatsApp com uma Landing Page de alta velocidade e alta conversão.\n\nPodemos fazer um bate-papo de 10 min hoje?`,
      });
    }

    const systemInstruction = `Você é um Copywriter e Especialista de Vendas B2B da "Landingfy", uma agência especializada em criar Landing Pages de altíssima conversão em Fortaleza, Ceará.
Sua missão é gerar mensagens de prospecção e acompanhamento de vendas altamente persuasivas, elegantes e diretas em Português do Brasil para enviar via WhatsApp.
Sempre inclua referências amigáveis à empresa do cliente, ao setor/nicho e à cidade de Fortaleza/bairro, mantenha parágrafos curtos, use emojis com moderação e finalize com uma chamada para ação (CTA) clara.
Não coloque aspas no resultado nem explicações extras. Retorne estritamente o texto pronto para envio.`;

    const prompt = `Gere uma mensagem comercial do WhatsApp para o Lead:
- Nome do Contato: ${leadName || 'Cliente'}
- Empresa: ${company || 'Empresa local'}
- Bairro em Fortaleza: ${neighborhood || 'Fortaleza'}
- Nicho de Atuação: ${niche || 'Negócios'}
- Status no Funil: ${status || 'Em atendimento'}
- Valor da Landing Page: R$ ${value || '2.800,00'}
- Notas do Atendimento: ${contextNotes || 'Nenhuma'}
- Objetivo Específico: ${userPrompt || 'Apresentar benefícios de uma Landing Page com WhatsApp Direct e agendar conversa'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText =
      response.text?.trim() ||
      `Olá ${leadName}! Como a Landingfy pode ajudar a ${company || 'sua empresa'} a crescer mais em Fortaleza?`;

    res.json({ reply: replyText });
  } catch (error: unknown) {
    console.error('Erro na rota do Gemini AI:', error);
    res.status(500).json({
      error: 'Erro ao gerar sugestão de IA.',
      reply: 'Olá! Sou da Landingfy em Fortaleza. Como podemos te ajudar hoje com sua nova Landing Page?',
    });
  }
});

// --- VITE MIDDLEWARE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

