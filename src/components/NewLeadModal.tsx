import React, { useState } from 'react';
import { X, Plus, User, Building2, DollarSign, MessageCircle, MapPin, Globe, Instagram } from 'lucide-react';
import { LeadSource } from '../types';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateLead: (leadData: {
    name: string;
    phone: string;
    email?: string;
    company?: string;
    value?: number;
    source: LeadSource;
    neighborhood?: string;
    niche?: string;
    socials?: {
      instagram?: string;
      website?: string;
      googleMapsUrl?: string;
    };
    notes?: string;
    tags: string[];
  }) => void;
}

export const NewLeadModal: React.FC<NewLeadModalProps> = ({
  isOpen,
  onClose,
  onCreateLead,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [neighborhood, setNeighborhood] = useState('Meireles');
  const [niche, setNiche] = useState('Comércio e Serviços');
  const [instagram, setInstagram] = useState('');
  const [website, setWebsite] = useState('');
  const [value, setValue] = useState('1500');
  const [source, setSource] = useState<LeadSource>('prospeccao_ativa');
  const [notes, setNotes] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const tags = tagsInput
      ? tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
      : ['Lead Fortaleza', 'Landingfy'];

    onCreateLead({
      name: name.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      neighborhood: neighborhood.trim() || 'Fortaleza',
      niche: niche.trim() || 'Serviços',
      socials: {
        instagram: instagram.trim() ? (instagram.startsWith('http') ? instagram : `https://instagram.com/${instagram.replace('@', '')}`) : undefined,
        website: website.trim() ? (website.startsWith('http') ? website : `https://${website}`) : undefined,
      },
      value: value ? Number(value) : 1500,
      source,
      notes: notes.trim() || undefined,
      tags,
    });

    // Reset Form
    setName('');
    setPhone('');
    setCompany('');
    setNeighborhood('Meireles');
    setNiche('Comércio');
    setInstagram('');
    setWebsite('');
    setValue('1500');
    setSource('prospeccao_ativa');
    setNotes('');
    setTagsInput('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 border border-indigo-100">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-indigo-900/40">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-indigo-600 text-white rounded-lg shadow">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white">Novo Lead em Fortaleza</h2>
              <p className="text-[11px] text-slate-400">Prospecção para Landingfy Agency</p>
            </div>
          </div>
          <button
            id="btn-close-new-lead"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs text-slate-700">
          
          {/* Empresa & Contato */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-900 block mb-1">Nome da Empresa *</label>
              <div className="relative">
                <Building2 className="w-4 h-4 absolute left-2.5 top-2.5 text-indigo-500" />
                <input
                  id="input-lead-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex: Restaurante Sabor do Mar"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 font-bold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-900 block mb-1">Responsável / Contato *</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  id="input-lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Dra. Camila ou Roberto"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Phone & Bairro */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-900 block mb-1">WhatsApp (DDD 85) *</label>
              <div className="relative">
                <MessageCircle className="w-4 h-4 absolute left-2.5 top-2.5 text-emerald-500" />
                <input
                  id="input-lead-phone"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: 85998765432"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-900 block mb-1">Bairro em Fortaleza</label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-2.5 top-2.5 text-indigo-500" />
                <input
                  id="input-lead-neighborhood"
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ex: Meireles, Aldeota, Cocó"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Nicho & Redes Sociais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Nicho / Ramo</label>
              <input
                id="input-lead-niche"
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="Ex: Gastronomia, Odontologia..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-800 block mb-1">Instagram (@usuario)</label>
              <div className="relative">
                <Instagram className="w-4 h-4 absolute left-2.5 top-2.5 text-pink-500" />
                <input
                  id="input-lead-instagram"
                  type="text"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@empresa_fortaleza"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Value & Source */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Valor Estimado LP (R$)</label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-2.5 top-2.5 text-emerald-600" />
                <input
                  id="input-lead-value"
                  type="number"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="1500"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg font-bold text-emerald-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-800 block mb-1">Origem do Lead</label>
              <select
                id="select-lead-source"
                value={source}
                onChange={(e) => setSource(e.target.value as LeadSource)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="prospeccao_ativa">Prospecção Ativa Google</option>
                <option value="whatsapp_direct">WhatsApp Direct</option>
                <option value="instagram">Instagram</option>
                <option value="google_maps">Google Maps</option>
                <option value="site_form">Formulário Site</option>
                <option value="indicacao">Indicação</option>
              </select>
            </div>
          </div>

          {/* Tags & Notes */}
          <div>
            <label className="font-semibold text-slate-800 block mb-1">Observações / Detalhes</label>
            <textarea
              id="textarea-lead-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Empresa sem site responsivo no Google..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-2 flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition"
            >
              Cancelar
            </button>
            <button
              id="btn-submit-new-lead"
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold rounded-lg shadow-md transition"
            >
              Cadastrar em Fortaleza
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
