import React, { useState } from 'react';
import { X, Code2, Send, CheckCircle2, MessageCircle, Copy, Check } from 'lucide-react';

interface PublicFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitPublicLead: (leadData: {
    name: string;
    phone: string;
    email?: string;
    company?: string;
    notes?: string;
  }) => void;
}

export const PublicFormModal: React.FC<PublicFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitPublicLead,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    onSubmitPublicLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      company: company.trim() || undefined,
      notes: message.trim() || undefined,
    });

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setCompany('');
      setMessage('');
      setSubmitted(false);
    }, 2500);
  };

  const embedCodeSnippet = `<script src="${window.location.origin}/lead-widget.js"></script>
<div id="whatsapp-lead-form" data-redirect-whatsapp="true"></div>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(embedCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-sky-500/20 text-sky-400 rounded-lg">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Formulário de Captura de Leads</h2>
              <p className="text-[11px] text-slate-400">Teste em tempo real ou instale em seu site</p>
            </div>
          </div>

          <button
            id="btn-close-public-form"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs text-slate-700">
          
          {/* Live Interactive Form Simulation */}
          <div className="bg-gradient-to-br from-emerald-900 to-slate-900 p-5 rounded-2xl text-white shadow-lg space-y-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
              <div>
                <h3 className="font-bold text-sm text-white">Fale com Nossos Especialistas no WhatsApp</h3>
                <p className="text-slate-300 text-[11px]">Preencha abaixo para receber atendimento instantâneo.</p>
              </div>
            </div>

            {submitted ? (
              <div className="bg-emerald-500/20 border border-emerald-500/40 p-4 rounded-xl text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="font-bold text-white text-sm">Lead Enviado com Sucesso!</p>
                <p className="text-emerald-200 text-xs">
                  O contato já foi adicionado ao seu CRM e a notificação sonora foi disparada.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  id="public-input-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu Nome Completo *"
                  className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 text-xs p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                />

                <input
                  id="public-input-phone"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Seu WhatsApp (ex: 11987654321) *"
                  className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 text-xs p-2.5 rounded-lg font-mono focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="public-input-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Seu E-mail"
                    className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 text-xs p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-400"
                  />
                  <input
                    id="public-input-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Sua Empresa"
                    className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 text-xs p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <textarea
                  id="public-textarea-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Como podemos te ajudar? (Opcional)"
                  className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 text-xs p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-400"
                />

                <button
                  id="btn-submit-public-lead"
                  type="submit"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg shadow-md transition flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Testar Envio do Lead Agora</span>
                </button>
              </form>
            )}
          </div>

          {/* Embed Code Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 text-xs">Código de Embed para seu Site</span>
              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-semibold flex items-center space-x-1"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copiado!' : 'Copiar Código'}</span>
              </button>
            </div>
            <pre className="p-3 bg-slate-900 text-emerald-400 font-mono text-[11px] rounded-xl overflow-x-auto border border-slate-800">
              {embedCodeSnippet}
            </pre>
          </div>

        </div>
      </div>
    </div>
  );
};
