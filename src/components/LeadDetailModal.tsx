import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  Send, 
  Sparkles, 
  Clock, 
  Building2, 
  DollarSign, 
  Tag, 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Instagram,
  Globe,
  Facebook,
  Linkedin,
  Zap,
  ExternalLink,
  FileText
} from 'lucide-react';
import { Lead, LeadStatus, WhatsAppTemplate } from '../types';
import { formatPhoneDisplay, generateWhatsAppLink, fillMessageTemplate, playNotificationChime } from '../lib/whatsapp';

interface LeadDetailModalProps {
  lead: Lead | null;
  templates: WhatsAppTemplate[];
  onClose: () => void;
  onUpdateLead: (updatedLead: Partial<Lead> & { id: string }) => void;
}

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({
  lead,
  templates,
  onClose,
  onUpdateLead,
}) => {
  if (!lead) return null;

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templates[0]?.id || '');
  const [customMessage, setCustomMessage] = useState<string>(
    lead.customPitch || `Olá ${lead.name}! Sou especialista da Landingfy em Fortaleza. Gostaria de te apresentar um modelo exclusivo de Landing Page para a ${lead.company}. Podemos conversar?`
  );
  const [newTag, setNewTag] = useState<string>('');
  const [notes, setNotes] = useState<string>(lead.notes || '');
  const [status, setStatus] = useState<LeadStatus>(lead.status);
  const [value, setValue] = useState<number | string>(lead.value || '');
  const [company, setCompany] = useState<string>(lead.company || '');
  const [neighborhood, setNeighborhood] = useState<string>(lead.neighborhood || 'Meireles');
  const [niche, setNiche] = useState<string>(lead.niche || 'Empresa');

  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);

  // When template changes, auto populate message box with placeholders filled
  const handleTemplateChange = (tmplId: string) => {
    setSelectedTemplateId(tmplId);
    const tmpl = templates.find((t) => t.id === tmplId);
    if (tmpl) {
      const filled = fillMessageTemplate(tmpl.content, {
        nome: lead.name,
        empresa: lead.company || 'sua empresa',
        valor: lead.value || 0,
        vendedor: 'Agência Landingfy Fortaleza',
      });
      setCustomMessage(filled);
    }
  };

  // Generate Gemini AI response
  const handleGenerateAiReply = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/suggest-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadName: lead.name,
          company: lead.company,
          value: lead.value,
          status: lead.status,
          contextNotes: lead.notes,
          userPrompt: aiPrompt || `Criar um pitch irresistible para vender uma Landing Page de alta conversão para ${lead.company} localizada no bairro ${neighborhood} em Fortaleza.`,
        }),
      });

      const data = await res.json();
      if (data.reply) {
        setCustomMessage(data.reply);
      }
    } catch (err) {
      console.error('Erro ao gerar mensagem com IA:', err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Add new tag to lead
  const handleAddTag = () => {
    if (!newTag.trim()) return;
    const updatedTags = [...(lead.tags || []), newTag.trim()];
    onUpdateLead({ id: lead.id, tags: updatedTags });
    setNewTag('');
  };

  // Remove tag
  const handleRemoveTag = (tagToRemove: string) => {
    const updatedTags = (lead.tags || []).filter((t) => t !== tagToRemove);
    onUpdateLead({ id: lead.id, tags: updatedTags });
  };

  // Save general updates
  const handleSaveDetails = () => {
    onUpdateLead({
      id: lead.id,
      notes,
      status,
      value: value ? Number(value) : 0,
      company,
      neighborhood,
      niche,
      customPitch: customMessage,
    });
  };

  // Open WhatsApp with populated message text
  const handleSendWhatsApp = () => {
    const messageToSend = customMessage || lead.customPitch || templates[0]?.content || '';
    const filled = fillMessageTemplate(messageToSend, {
      nome: lead.name,
      empresa: lead.company || 'sua empresa',
      valor: lead.value || 0,
      vendedor: 'Landify Fortaleza',
    });

    const url = generateWhatsAppLink(lead.phone, filled);
    window.open(url, '_blank');

    playNotificationChime();

    // Register history entry and auto-advance status if 'novo'
    const nextStatus: LeadStatus = status === 'novo' ? 'em_atendimento' : status;
    setStatus(nextStatus);

    const newHistory = [
      ...(lead.history || []),
      {
        id: `h-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'whatsapp_sent' as const,
        description: `Disparo automático de proposta Landify via WhatsApp: "${filled.substring(0, 60)}..."`,
      },
    ];

    onUpdateLead({
      id: lead.id,
      status: nextStatus,
      history: newHistory,
      lastContactAt: new Date().toISOString(),
      customPitch: customMessage,
    });
  };

  const waDirectUrl = generateWhatsAppLink(lead.phone, customMessage);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-indigo-900/40">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-lg shadow">
              {lead.company ? lead.company.charAt(0) : lead.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-base text-white">{lead.company}</h2>
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <span>{lead.name}</span>
                <span>•</span>
                <span className="font-mono text-emerald-400">{formatPhoneDisplay(lead.phone)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSendWhatsApp}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold shadow-sm transition cursor-pointer"
              title="Disparar Proposta Landify no WhatsApp"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
              <span>Disparar 1-Clique</span>
            </button>
            <button
              id="btn-close-lead-modal"
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* Status & Deal Value & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-indigo-50/40 p-3.5 rounded-xl border border-indigo-100">
            <div>
              <label className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">
                Status no Funil
              </label>
              <select
                id="modal-select-status"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as LeadStatus);
                  onUpdateLead({ id: lead.id, status: e.target.value as LeadStatus });
                }}
                className="w-full bg-white border border-indigo-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 font-bold focus:ring-2 focus:ring-indigo-500"
              >
                <option value="novo">Novo</option>
                <option value="em_atendimento">Em Atendimento</option>
                <option value="proposta_enviada">Proposta Enviada</option>
                <option value="ganho">Ganho</option>
                <option value="perdido">Perdido</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">
                Bairro em Fortaleza
              </label>
              <input
                id="modal-input-neighborhood"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                onBlur={handleSaveDetails}
                placeholder="Ex: Meireles, Aldeota..."
                className="w-full bg-white border border-indigo-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 font-semibold focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">
                Nicho de Atuação
              </label>
              <input
                id="modal-input-niche"
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                onBlur={handleSaveDetails}
                placeholder="Ex: Gastronomia..."
                className="w-full bg-white border border-indigo-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 font-semibold focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">
                Valor LP (R$)
              </label>
              <input
                id="modal-input-value"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleSaveDetails}
                placeholder="Ex: 1500"
                className="w-full bg-white border border-indigo-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 font-extrabold text-emerald-700 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Social Links Bar */}
          {lead.socials && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <label className="text-xs font-bold text-slate-700 flex items-center mb-2">
                <Globe className="w-3.5 h-3.5 text-indigo-600 mr-1.5" />
                Redes Sociais e Presença Digital da Empresa
              </label>
              <div className="flex flex-wrap gap-2">
                {lead.socials.instagram && (
                  <a
                    href={lead.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-pink-50 hover:bg-pink-100 border border-pink-200 text-pink-700 rounded-lg text-xs font-semibold transition"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                )}
                {lead.socials.website && (
                  <a
                    href={lead.socials.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 rounded-lg text-xs font-semibold transition"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </a>
                )}
                {lead.socials.googleMapsUrl && (
                  <a
                    href={lead.socials.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded-lg text-xs font-semibold transition"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                )}
                {lead.socials.facebook && (
                  <a
                    href={lead.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 rounded-lg text-xs font-semibold transition"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Quick WhatsApp Message Generator & Gemini AI Section */}
          <div className="bg-emerald-950/5 border border-emerald-300/60 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center">
                <MessageCircle className="w-4 h-4 text-emerald-600 mr-1.5" />
                Pitch de Vendas Landingfy para WhatsApp
              </h3>
              <span className="text-[11px] text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                Envio em 1-Clique
              </span>
            </div>

            {/* Template Selector */}
            <select
              id="select-whatsapp-template"
              value={selectedTemplateId}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="w-full bg-white border border-slate-300 text-slate-800 text-xs rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              <option value="">Selecione um Modelo Landingfy...</option>
              {templates.map((tmpl) => (
                <option key={tmpl.id} value={tmpl.id}>
                  {tmpl.title}
                </option>
              ))}
            </select>

            {/* AI Assistant Trigger */}
            <div className="bg-white p-3 rounded-lg border border-indigo-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-900 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600 mr-1 animate-pulse" />
                  Gerar Pitch com Gemini AI (Copywriter Landingfy)
                </span>
              </div>
              <div className="flex space-x-2">
                <input
                  id="input-ai-prompt"
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Focar no bairro Meireles e oferecer redesenho do site..."
                  className="flex-1 text-xs border border-slate-300 rounded-md px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  id="btn-generate-ai"
                  onClick={handleGenerateAiReply}
                  disabled={isGeneratingAi}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-xs font-bold flex items-center space-x-1 disabled:opacity-50 transition shadow-sm"
                >
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  <span>{isGeneratingAi ? 'Gerando...' : 'Gerar Pitch'}</span>
                </button>
              </div>
            </div>

            {/* Editable Textarea */}
            <textarea
              id="textarea-custom-message"
              rows={4}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              onBlur={handleSaveDetails}
              placeholder="Digite ou edite o pitch personalizado para este lead..."
              className="w-full bg-white border border-slate-300 text-slate-900 text-xs p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 font-sans"
            />

            <button
              id="btn-send-whatsapp-now"
              onClick={handleSendWhatsApp}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition"
            >
              <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>Abrir Conversa Direta no WhatsApp</span>
            </button>
          </div>

          {/* Tags Manager */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center mb-2">
              <Tag className="w-3.5 h-3.5 text-slate-500 mr-1" />
              Etiquetas (Tags)
            </label>
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              {lead.tags && lead.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200"
                >
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 text-slate-400 hover:text-red-500"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex space-x-2 max-w-xs">
              <input
                id="input-new-tag"
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Nova tag..."
                className="flex-1 text-xs border border-slate-300 rounded-md px-2 py-1"
              />
              <button
                id="btn-add-tag"
                onClick={handleAddTag}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-medium"
              >
                + Tag
              </button>
            </div>
          </div>

          {/* Notes Section */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center mb-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-500 mr-1" />
              Observações & Notas de Atendimento
            </label>
            <textarea
              id="textarea-lead-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleSaveDetails}
              placeholder="Adicione observações sobre a negociação da Landing Page..."
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Interaction History Timeline */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 flex items-center mb-3">
              <Clock className="w-3.5 h-3.5 text-slate-500 mr-1" />
              Histórico de Interações
            </h4>
            <div className="border-l-2 border-slate-200 ml-2 space-y-3 pl-3 text-xs">
              {lead.history && lead.history.length > 0 ? (
                lead.history.map((h) => (
                  <div key={h.id} className="relative">
                    <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                    <p className="text-slate-800 font-medium">{h.description}</p>
                    <span className="text-[10px] text-slate-400">
                      {new Date(h.timestamp).toLocaleString('pt-BR')}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 text-xs">Sem eventos registrados.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
