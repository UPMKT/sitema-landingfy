import React from 'react';
import { 
  MessageCircle, 
  Clock, 
  Building2, 
  ChevronRight, 
  ChevronLeft, 
  MapPin,
  Zap,
  Instagram,
  Globe
} from 'lucide-react';
import { Lead, LeadStatus } from '../types';
import { formatPhoneDisplay, generateWhatsAppLink } from '../lib/whatsapp';

interface LeadKanbanProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onUpdateStatus: (leadId: string, newStatus: LeadStatus) => void;
  onQuickWhatsApp: (lead: Lead) => void;
}

const STAGES: { id: LeadStatus; label: string; color: string; badge: string; border: string }[] = [
  { 
    id: 'novo', 
    label: 'Novos Contatos', 
    color: 'bg-sky-500', 
    badge: 'bg-sky-100 text-sky-800 border-sky-200', 
    border: 'border-t-sky-500' 
  },
  { 
    id: 'em_atendimento', 
    label: 'Em Atendimento', 
    color: 'bg-indigo-500', 
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200', 
    border: 'border-t-indigo-500' 
  },
  { 
    id: 'proposta_enviada', 
    label: 'Proposta Enviada', 
    color: 'bg-amber-500', 
    badge: 'bg-amber-100 text-amber-800 border-amber-200', 
    border: 'border-t-amber-500' 
  },
  { 
    id: 'ganho', 
    label: 'Vendas Ganhas', 
    color: 'bg-emerald-500', 
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', 
    border: 'border-t-emerald-500' 
  },
  { 
    id: 'perdido', 
    label: 'Perdidos', 
    color: 'bg-slate-400', 
    badge: 'bg-slate-100 text-slate-700 border-slate-200', 
    border: 'border-t-slate-400' 
  },
];

export const LeadKanban: React.FC<LeadKanbanProps> = ({
  leads,
  onSelectLead,
  onUpdateStatus,
  onQuickWhatsApp,
}) => {
  return (
    <div id="kanban-board-container" className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {STAGES.map((stage) => {
        const stageLeads = leads.filter((l) => l.status === stage.id);
        const stageValue = stageLeads.reduce((sum, l) => sum + (l.value || 0), 0);

        return (
          <div
            key={stage.id}
            id={`kanban-col-${stage.id}`}
            className={`bg-slate-100/80 rounded-xl border border-slate-200 p-3 flex flex-col h-[calc(100vh-280px)] min-h-[500px] border-t-4 ${stage.border}`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className={`w-2.5 h-2.5 rounded-full ${stage.color}`} />
                <h3 className="font-bold text-slate-800 text-sm">{stage.label}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${stage.badge}`}>
                  {stageLeads.length}
                </span>
              </div>
            </div>

            {/* Total Stage Value */}
            <div className="text-xs font-semibold text-slate-500 mb-3 flex items-center justify-between px-1">
              <span>Valor na etapa:</span>
              <span className="text-slate-800 font-bold">
                R$ {stageValue.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
              </span>
            </div>

            {/* Cards List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {stageLeads.length === 0 ? (
                <div className="text-center py-8 px-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-400 text-xs">
                  Nenhum lead nesta etapa
                </div>
              ) : (
                stageLeads.map((lead) => {
                  const pitchText = lead.customPitch || `Olá ${lead.name}! Sou da Landingfy em Fortaleza. Gostaria de te enviar uma proposta de Landing Page para a ${lead.company}.`;
                  const waUrl = generateWhatsAppLink(lead.phone, pitchText);

                  return (
                    <div
                      key={lead.id}
                      id={`kanban-card-${lead.id}`}
                      className="bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all group relative border-l-4 border-l-indigo-600"
                    >
                      {/* Top Bar inside Card */}
                      <div className="flex items-start justify-between">
                        <div>
                          <button
                            onClick={() => onSelectLead(lead)}
                            className="font-extrabold text-slate-900 text-sm hover:text-indigo-600 transition text-left line-clamp-1 block"
                          >
                            {lead.company || lead.name}
                          </button>
                          <span className="text-[11px] text-slate-500 font-medium">{lead.name}</span>
                        </div>
                        
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition"
                          title="Abrir WhatsApp Direct"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Zap className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        </a>
                      </div>

                      {/* Bairro Badge & Social Icons */}
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          <MapPin className="w-2.5 h-2.5 text-indigo-500" />
                          {lead.neighborhood || 'Fortaleza'}
                        </span>

                        <div className="flex items-center space-x-1">
                          {lead.socials?.instagram && (
                            <a
                              href={lead.socials.instagram}
                              target="_blank"
                              rel="noreferrer"
                              className="text-pink-600 hover:text-pink-700 p-0.5"
                              title="Instagram"
                            >
                              <Instagram className="w-3 h-3" />
                            </a>
                          )}
                          {lead.socials?.website && (
                            <a
                              href={lead.socials.website}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sky-600 hover:text-sky-700 p-0.5"
                              title="Website"
                            >
                              <Globe className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="mt-2 text-xs font-mono font-semibold text-slate-800 flex items-center">
                        <MessageCircle className="w-3.5 h-3.5 mr-1 text-emerald-500 shrink-0" />
                        <span>{formatPhoneDisplay(lead.phone)}</span>
                      </div>

                      {/* Nicho & Date */}
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-[11px] font-semibold text-indigo-900 truncate max-w-[140px]">
                          {lead.niche || 'Geral'}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center shrink-0" title="Data de entrada">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(lead.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                        </span>
                      </div>

                      {/* Action Bar (Quick WhatsApp + Stage Move Controls) */}
                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                        
                        {/* Quick Message trigger */}
                        <button
                          onClick={() => onQuickWhatsApp(lead)}
                          className="flex items-center space-x-1 px-2.5 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded text-[11px] font-extrabold transition shadow-xs cursor-pointer"
                          title="Disparar Proposta Landify em 1-Clique no WhatsApp"
                        >
                          <Zap className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                          <span>Disparar 1-Clique</span>
                        </button>

                        {/* Move Left / Move Right Buttons */}
                        <div className="flex items-center space-x-1">
                          {stage.id !== 'novo' && (
                            <button
                              onClick={() => {
                                const currentIndex = STAGES.findIndex((s) => s.id === stage.id);
                                if (currentIndex > 0) {
                                  onUpdateStatus(lead.id, STAGES[currentIndex - 1].id);
                                }
                              }}
                              className="p-1 hover:bg-slate-100 text-slate-500 rounded transition"
                              title="Mover para etapa anterior"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                          )}

                          {stage.id !== 'perdido' && (
                            <button
                              onClick={() => {
                                const currentIndex = STAGES.findIndex((s) => s.id === stage.id);
                                if (currentIndex < STAGES.length - 1) {
                                  onUpdateStatus(lead.id, STAGES[currentIndex + 1].id);
                                }
                              }}
                              className="p-1 hover:bg-slate-100 text-slate-500 rounded transition"
                              title="Mover para próxima etapa"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
