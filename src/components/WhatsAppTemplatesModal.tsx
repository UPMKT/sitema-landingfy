import React, { useState } from 'react';
import { X, Plus, BookOpen, Check, Copy, MessageSquare } from 'lucide-react';
import { WhatsAppTemplate } from '../types';

interface WhatsAppTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: WhatsAppTemplate[];
  onCreateTemplate: (tmpl: Omit<WhatsAppTemplate, 'id'>) => void;
}

export const WhatsAppTemplatesModal: React.FC<WhatsAppTemplatesModalProps> = ({
  isOpen,
  onClose,
  templates,
  onCreateTemplate,
}) => {
  if (!isOpen) return null;

  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WhatsAppTemplate['category']>('boas_vindas');
  const [content, setContent] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onCreateTemplate({
      title: title.trim(),
      category,
      content: content.trim(),
      isDefaultAutoReply: false,
    });

    setTitle('');
    setContent('');
    setIsAdding(false);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-amber-500/20 text-amber-400 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Modelos de Mensagens do WhatsApp</h2>
              <p className="text-[11px] text-slate-400">Mensagens rápidas e variáveis dinâmicas</p>
            </div>
          </div>

          <button
            id="btn-close-templates-modal"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs text-slate-700">
          
          {/* Helper Legend for Placeholders */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs">
            <span className="font-bold block mb-1">💡 Variáveis Dinâmicas Disponíveis:</span>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 bg-amber-100 rounded border border-amber-300">&#123;nome&#125;</span>
              <span className="px-2 py-0.5 bg-amber-100 rounded border border-amber-300">&#123;empresa&#125;</span>
              <span className="px-2 py-0.5 bg-amber-100 rounded border border-amber-300">&#123;valor&#125;</span>
              <span className="px-2 py-0.5 bg-amber-100 rounded border border-amber-300">&#123;vendedor&#125;</span>
            </div>
          </div>

          {/* New Template Trigger/Form */}
          {isAdding ? (
            <form onSubmit={handleSubmit} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <h4 className="font-bold text-slate-900 text-xs">Criar Novo Modelo</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Título do Modelo</label>
                  <input
                    id="input-template-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Lembrete de Reunião"
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Categoria</label>
                  <select
                    id="select-template-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as WhatsAppTemplate['category'])}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="boas_vindas">Boas-vindas</option>
                    <option value="agendamento">Agendamento</option>
                    <option value="proposta">Proposta Comercial</option>
                    <option value="followup">Follow-up</option>
                    <option value="fechamento">Fechamento</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Conteúdo do Modelo</label>
                <textarea
                  id="textarea-template-content"
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Olá {nome}, recebemos o seu contato sobre a {empresa}..."
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg font-bold"
                >
                  Salvar Modelo
                </button>
              </div>
            </form>
          ) : (
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-800 text-xs">Modelos Cadastrados ({templates.length})</span>
              <button
                id="btn-open-add-template"
                onClick={() => setIsAdding(true)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Novo Modelo</span>
              </button>
            </div>
          )}

          {/* Templates Grid */}
          <div className="space-y-3">
            {templates.map((tmpl) => (
              <div key={tmpl.id} className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-xs">{tmpl.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 uppercase">
                      {tmpl.category}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyText(tmpl.content, tmpl.id)}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition text-[11px] flex items-center space-x-1"
                    title="Copiar texto"
                  >
                    {copiedId === tmpl.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-slate-600 font-sans text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100 whitespace-pre-line">
                  {tmpl.content}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};
