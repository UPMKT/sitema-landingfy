import React, { useState } from 'react';
import { 
  Search, 
  MessageCircle, 
  ExternalLink, 
  Trash2, 
  FileSpreadsheet, 
  MapPin,
  Instagram,
  Globe,
  Facebook,
  Linkedin,
  Zap
} from 'lucide-react';
import { Lead, LeadStatus, LeadSource } from '../types';
import { formatPhoneDisplay, generateWhatsAppLink } from '../lib/whatsapp';

interface LeadTableProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onDeleteLead: (leadId: string) => void;
  onOpenSheetsSync: () => void;
  onUpdateStatus: (leadId: string, status: LeadStatus) => void;
  onDispatchLead?: (lead: Lead) => void;
}

const STATUS_LABELS: Record<LeadStatus, { label: string; bg: string; text: string }> = {
  novo: { label: 'Novo', bg: 'bg-sky-100 border-sky-200', text: 'text-sky-800' },
  em_atendimento: { label: 'Em Atendimento', bg: 'bg-indigo-100 border-indigo-200', text: 'text-indigo-800' },
  proposta_enviada: { label: 'Proposta Enviada', bg: 'bg-amber-100 border-amber-200', text: 'text-amber-800' },
  ganho: { label: 'Ganho', bg: 'bg-emerald-100 border-emerald-200', text: 'text-emerald-800' },
  perdido: { label: 'Perdido', bg: 'bg-slate-100 border-slate-200', text: 'text-slate-700' },
};

const SOURCE_LABELS: Record<LeadSource, string> = {
  whatsapp_direct: 'WhatsApp Direct',
  site_form: 'Formulário Site',
  facebook_ads: 'Facebook Ads',
  instagram: 'Instagram',
  google_ads: 'Google Ads',
  indicacao: 'Indicação',
  manual: 'Cadastro Manual',
  google_maps: 'Google Maps',
  prospeccao_ativa: 'Prospecção Ativa',
};

export const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  onSelectLead,
  onDeleteLead,
  onOpenSheetsSync,
  onUpdateStatus,
  onDispatchLead
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState<string>('all');
  const [nicheFilter, setNicheFilter] = useState<string>('all');

  // Collect unique cities, neighborhoods and niches for select filters
  const uniqueCities = Array.from(new Set(leads.map((l) => l.city).filter(Boolean))).sort();
  const uniqueNeighborhoods = Array.from(new Set(leads.map((l) => l.neighborhood).filter(Boolean))).sort();
  const uniqueNiches = Array.from(new Set(leads.map((l) => l.niche).filter(Boolean))).sort();

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      (lead.city && lead.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (lead.email && lead.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (lead.company && lead.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (lead.neighborhood && lead.neighborhood.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (lead.niche && lead.niche.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const matchesCity = cityFilter === 'all' || lead.city === cityFilter;
    const matchesNeighborhood = neighborhoodFilter === 'all' || lead.neighborhood === neighborhoodFilter;
    const matchesNiche = nicheFilter === 'all' || lead.niche === nicheFilter;

    return matchesSearch && matchesStatus && matchesCity && matchesNeighborhood && matchesNiche;
  });

  return (
    <div id="lead-table-container" className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Controls Bar */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="input-search-leads"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por empresa no Ceará, cidade, bairro, WhatsApp ou nicho..."
            className="w-full pl-9 pr-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-inner"
          />
        </div>

        {/* Filters & Export */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Ceará City Filter */}
          <select
            id="filter-city-select"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-2.5 py-2 font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">🏙️ Todo o Ceará ({uniqueCities.length} Cidades)</option>
            {uniqueCities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Neighborhood Filter */}
          <select
            id="filter-neighborhood-select"
            value={neighborhoodFilter}
            onChange={(e) => setNeighborhoodFilter(e.target.value)}
            className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">📍 Bairros ({uniqueNeighborhoods.length})</option>
            {uniqueNeighborhoods.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          {/* Niche Filter */}
          <select
            id="filter-niche-select"
            value={nicheFilter}
            onChange={(e) => setNicheFilter(e.target.value)}
            className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">🏢 Todos os Nichos ({uniqueNiches.length})</option>
            {uniqueNiches.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            id="filter-status-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">Todos os Status</option>
            <option value="novo">Novo</option>
            <option value="em_atendimento">Em Atendimento</option>
            <option value="proposta_enviada">Proposta Enviada</option>
            <option value="ganho">Ganho</option>
            <option value="perdido">Perdido</option>
          </select>

          {/* Export to Google Sheets */}
          <button
            id="btn-export-sheets"
            onClick={onOpenSheetsSync}
            className="flex items-center space-x-1.5 px-3 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold shadow-sm transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Exportar Planilha</span>
          </button>

        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-100/90 text-slate-600 uppercase text-[11px] font-bold tracking-wider border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">Empresa & Contato (Fortaleza)</th>
              <th className="px-4 py-3">Bairro / Nicho</th>
              <th className="px-4 py-3">Redes Sociais & Links</th>
              <th className="px-4 py-3">WhatsApp</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Oportunidade Landify</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                  Nenhum lead de Fortaleza encontrado para estes filtros.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => {
                const statusInfo = STATUS_LABELS[lead.status];
                const pitchText = lead.customPitch || `Olá ${lead.name}! Sou da Landify em Fortaleza. Nós criamos Landing Pages de alta conversão adaptadas estrategicamente ao perfil da ${lead.company}, operando 100% no design da sua marca. Podemos conversar no WhatsApp?`;
                const waUrl = generateWhatsAppLink(lead.phone, pitchText);

                return (
                  <tr
                    key={lead.id}
                    id={`table-row-${lead.id}`}
                    className="hover:bg-indigo-50/30 transition-colors group"
                  >
                    {/* Lead Company & Name */}
                    <td className="px-4 py-3 max-w-[220px]">
                      <button
                        onClick={() => onSelectLead(lead)}
                        className="font-extrabold text-slate-900 group-hover:text-indigo-600 transition text-left block truncate"
                      >
                        {lead.company}
                      </button>
                      <p className="text-slate-500 text-[11px] font-medium">{lead.name}</p>
                    </td>

                    {/* Cidade, Bairro & Nicho */}
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          <MapPin className="w-2.5 h-2.5 text-indigo-500" />
                          {lead.city ? `${lead.city}${lead.neighborhood ? ' • ' + lead.neighborhood : ''}` : (lead.neighborhood || 'Ceará')}
                        </span>
                        {lead.niche && (
                          <span className="text-[10px] text-slate-500 font-medium">
                            {lead.niche}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Social Profiles & Google Maps */}
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-1.5">
                        {lead.socials?.instagram ? (
                          <a
                            href={lead.socials.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded bg-pink-50 hover:bg-pink-100 text-pink-600 transition"
                            title={`Instagram: ${lead.socials.instagram}`}
                          >
                            <Instagram className="w-3.5 h-3.5" />
                          </a>
                        ) : null}

                        {lead.socials?.website ? (
                          <a
                            href={lead.socials.website}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-600 transition"
                            title={`Website: ${lead.socials.website}`}
                          >
                            <Globe className="w-3.5 h-3.5" />
                          </a>
                        ) : null}

                        {lead.socials?.googleMapsUrl ? (
                          <a
                            href={lead.socials.googleMapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-600 transition"
                            title="Ver no Google Maps"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                          </a>
                        ) : null}

                        {lead.socials?.facebook ? (
                          <a
                            href={lead.socials.facebook}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                            title="Facebook"
                          >
                            <Facebook className="w-3.5 h-3.5" />
                          </a>
                        ) : null}

                        {lead.socials?.linkedin ? (
                          <a
                            href={lead.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition"
                            title="LinkedIn"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </td>

                    {/* WhatsApp Display */}
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-1.5 font-mono text-slate-800">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="font-semibold">{formatPhoneDisplay(lead.phone)}</span>
                      </div>
                    </td>

                    {/* Status Dropdown */}
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                        className={`px-2 py-1 rounded-full text-[11px] font-bold border ${statusInfo.bg} ${statusInfo.text} focus:outline-none cursor-pointer`}
                      >
                        <option value="novo">Novo</option>
                        <option value="em_atendimento">Em Atendimento</option>
                        <option value="proposta_enviada">Proposta Enviada</option>
                        <option value="ganho">Ganho</option>
                        <option value="perdido">Perdido</option>
                      </select>
                    </td>

                    {/* Actions: Open WhatsApp Direct Chat with Landify Pitch */}
                    <td className="px-4 py-3 text-right space-x-1.5">
                      <button
                        onClick={() => {
                          if (onDispatchLead) {
                            onDispatchLead(lead);
                          } else {
                            window.open(waUrl, '_blank');
                          }
                        }}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-[11px] font-extrabold transition shadow-sm hover:shadow-md cursor-pointer"
                        title="Disparar Proposta Landify em 1-Clique no WhatsApp"
                      >
                        <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                        <span>Disparar 1-Clique</span>
                      </button>

                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                        title="Excluir Lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
