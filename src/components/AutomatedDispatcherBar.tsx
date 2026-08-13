import React, { useState } from 'react';
import { 
  Zap, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  MapPin, 
  ArrowRight, 
  ChevronRight, 
  Bot, 
  MessageCircle,
  Clock,
  RotateCcw
} from 'lucide-react';
import { Lead } from '../types';
import { generateWhatsAppLink, playNotificationChime, formatPhoneDisplay } from '../lib/whatsapp';

interface AutomatedDispatcherBarProps {
  leads: Lead[];
  onDispatchLead: (lead: Lead, customMessage?: string) => void;
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
}

export const AutomatedDispatcherBar: React.FC<AutomatedDispatcherBarProps> = ({
  leads,
  onDispatchLead,
  onUpdateStatus
}) => {
  // Queue of leads awaiting pitch ('novo' status)
  const queueLeads = leads.filter(l => l.status === 'novo');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);

  // If index is out of bounds, wrap around or reset
  const currentLead = queueLeads[currentIndex] || queueLeads[0];

  if (!queueLeads.length) {
    return (
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/30 rounded-2xl p-4 mb-6 shadow-lg text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-emerald-300 flex items-center gap-1.5">
              <span>Fila de Disparos Automáticos Landify Concluída!</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Todas as pequenas clínicas e consultórios mapeados em Fortaleza receberam o pitch no WhatsApp.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            // Re-open queue by setting status of first 5 back to novo if needed
            queueLeads.slice(0, 5).forEach(l => onUpdateStatus(l.id, 'novo'));
          }}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-xl border border-slate-700 text-slate-200 flex items-center space-x-1.5 transition"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          <span>Reiniciar Fila de Prospecção</span>
        </button>
      </div>
    );
  }

  const pitchText = currentLead.customPitch || `Olá ${currentLead.name}! Sou da Landify em Fortaleza. Nós criamos Landing Pages de alta conversão sob medida para ${currentLead.company || 'sua clínica'}. Desenvolvemos a página 100% no design da sua marca com agendamento rápido via WhatsApp. Podemos agendar 5 minutos no WhatsApp?`;

  const handleExecute1ClickDispatch = () => {
    // 1. Trigger automated dispatch (opens WhatsApp + updates status + logs history)
    onDispatchLead(currentLead, pitchText);
    playNotificationChime();

    // 2. Advance to next lead in queue
    if (currentIndex < queueLeads.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleSkipLead = () => {
    if (currentIndex < queueLeads.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  return (
    <div className="bg-slate-950 border border-indigo-900/60 rounded-2xl shadow-xl overflow-hidden mb-6 text-white transition-all">
      
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 px-4 py-3 border-b border-indigo-900/40 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg shadow text-white">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-black tracking-tight text-white flex items-center gap-1.5">
                <span>Disparo Automático Landify</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  1-Clique no Whats
                </span>
              </h2>
              <span className="text-xs text-slate-400 font-bold bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
                {queueLeads.length} Clínicas/Leads na Fila
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Envio instantâneo sem copiar texto: clique para abrir o WhatsApp da clínica com o pitch e proposta já preenchidos.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-indigo-300 hover:text-white font-bold bg-indigo-950/80 hover:bg-indigo-900 px-3 py-1.5 rounded-lg border border-indigo-800/50 transition flex items-center space-x-1"
        >
          <span>{isExpanded ? 'Ocultar Painel' : 'Expandir Painel'}</span>
        </button>
      </div>

      {/* Main Content Area */}
      {isExpanded && (
        <div className="p-4 bg-slate-900/90 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          
          {/* Target Lead info */}
          <div className="lg:col-span-5 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="flex items-center gap-1 font-bold text-indigo-400">
                <Building2 className="w-3.5 h-3.5" />
                Alvo Atual ({currentIndex + 1} de {queueLeads.length})
              </span>
              <span className="flex items-center gap-0.5 font-semibold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                <MapPin className="w-3 h-3" />
                {currentLead.city ? `${currentLead.city}${currentLead.neighborhood ? ' • ' + currentLead.neighborhood : ''}` : (currentLead.neighborhood || 'Ceará')}
              </span>
            </div>

            <h3 className="text-base font-black text-white truncate flex items-center gap-1.5">
              <span>{currentLead.company || currentLead.name}</span>
            </h3>

            <div className="text-xs text-slate-300 mt-1 flex items-center gap-2">
              <span className="font-semibold text-slate-200">{currentLead.name}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-mono font-bold">
                {formatPhoneDisplay(currentLead.phone)}
              </span>
            </div>

            {/* Diagnosis / Problem */}
            <div className="mt-2.5 p-2 bg-amber-950/30 border border-amber-900/40 rounded-lg text-[11px] text-amber-200 flex items-start gap-1.5">
              <Bot className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300">Diagnóstico Landify: </span>
                <span>{currentLead.landingPageStatus || '❌ Sem Landing Page - Necessita captação via WhatsApp'}</span>
              </div>
            </div>
          </div>

          {/* Pre-generated Copy Box */}
          <div className="lg:col-span-4 bg-slate-950 p-3 rounded-xl border border-indigo-900/40 relative">
            <div className="flex items-center justify-between mb-1 text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3 text-emerald-400" />
                Pitch Pronto para Disparo
              </span>
              <span className="text-slate-500">Sem cópia manual</span>
            </div>
            <p className="text-xs text-slate-200 line-clamp-3 italic bg-slate-900/80 p-2 rounded border border-slate-800">
              "{pitchText}"
            </p>
          </div>

          {/* Primary Action Dispatch Buttons */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2 justify-center">
            <button
              onClick={handleExecute1ClickDispatch}
              className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/80 transition-all flex items-center justify-center space-x-2 transform active:scale-98 border border-emerald-400/30 group"
            >
              <Send className="w-4 h-4 text-emerald-200 group-hover:translate-x-0.5 transition" />
              <span className="text-xs sm:text-sm">Disparar Proposta (1-Clique)</span>
            </button>

            <button
              onClick={handleSkipLead}
              className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center justify-center space-x-1 transition"
            >
              <span>Pular para Próximo Lead</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
