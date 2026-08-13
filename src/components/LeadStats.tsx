import React from 'react';
import { 
  Users, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  MapPin,
  Building2,
  Zap
} from 'lucide-react';
import { Lead } from '../types';

interface LeadStatsProps {
  leads: Lead[];
}

export const LeadStats: React.FC<LeadStatsProps> = ({ leads }) => {
  const total = leads.length;

  // Calculate unique Fortaleza neighborhoods and niches
  const uniqueBairros = new Set(leads.map(l => l.neighborhood).filter(Boolean)).size;
  const uniqueNichos = new Set(leads.map(l => l.niche).filter(Boolean)).size;

  const novos = leads.filter(l => l.status === 'novo').length;
  const emAtendimento = leads.filter(l => l.status === 'em_atendimento').length;
  const proposta = leads.filter(l => l.status === 'proposta_enviada').length;
  const ganho = leads.filter(l => l.status === 'ganho').length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      
      {/* Total Leads Fortaleza */}
      <div id="stat-card-total" className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Leads Fortaleza</span>
          <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-slate-900">{total}</span>
          <p className="text-[11px] text-indigo-600 font-bold flex items-center mt-0.5">
            <MapPin className="w-3 h-3 mr-0.5 text-indigo-500" />
            {uniqueBairros} Bairros Mapeados
          </p>
        </div>
      </div>

      {/* Prontos para Whats */}
      <div id="stat-card-novos" className="bg-white p-3.5 rounded-xl border border-emerald-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Whats Prontos</span>
          <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-600">
            <MessageCircle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-emerald-900">{novos}</span>
          <p className="text-[11px] text-emerald-600 font-bold mt-0.5">1-Clique p/ Enviar</p>
        </div>
      </div>

      {/* Em Atendimento */}
      <div id="stat-card-atendimento" className="bg-white p-3.5 rounded-xl border border-indigo-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">Em Contato</span>
          <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
            <Send className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-indigo-900">{emAtendimento}</span>
          <p className="text-[11px] text-slate-500 mt-0.5">Prospecção Landify</p>
        </div>
      </div>

      {/* Propostas de Landing Page */}
      <div id="stat-card-propostas" className="bg-white p-3.5 rounded-xl border border-amber-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Propostas LPs</span>
          <div className="p-1.5 bg-amber-50 rounded-lg text-amber-600">
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-amber-900">{proposta}</span>
          <p className="text-[11px] text-slate-500 mt-0.5">Páginas em Análise</p>
        </div>
      </div>

      {/* Clientes Fechados */}
      <div id="stat-card-ganho" className="bg-white p-3.5 rounded-xl border border-emerald-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Fechados</span>
          <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-600">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-emerald-900">{ganho}</span>
          <p className="text-[11px] text-emerald-600 font-bold mt-0.5">Landing Pages Ativas</p>
        </div>
      </div>

      {/* Nichos Ativos */}
      <div id="stat-card-nichos" className="bg-slate-950 text-white p-3.5 rounded-xl border border-indigo-900/50 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-cyan-400 uppercase tracking-wider">Nichos Ativos</span>
          <div className="p-1.5 bg-slate-900 rounded-lg text-cyan-400">
            <Building2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-black text-white">
            {uniqueNichos}
          </span>
          <p className="text-[11px] text-slate-300 mt-0.5">
            Setores em Fortaleza
          </p>
        </div>
      </div>

    </div>
  );
};

