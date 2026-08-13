import React from 'react';
import { X, Bell, CheckCheck, Trash2, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { NotificationItem, Lead } from '../types';
import { generateWhatsAppLink } from '../lib/whatsapp';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  leads: Lead[];
  onMarkAllRead: () => void;
  onSelectLeadById: (leadId: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  leads,
  onMarkAllRead,
  onSelectLeadById,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-sm h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-base text-white">Notificações</h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-mark-all-read"
              onClick={onMarkAllRead}
              className="p-1.5 text-slate-400 hover:text-emerald-400 text-xs flex items-center space-x-1"
              title="Marcar todas como lidas"
            >
              <CheckCheck className="w-4 h-4" />
            </button>
            <button
              id="btn-close-notifications"
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              Nenhuma notificação por enquanto.
            </div>
          ) : (
            notifications.map((notif) => {
              const matchedLead = notif.leadId ? leads.find((l) => l.id === notif.leadId) : null;

              return (
                <div
                  key={notif.id}
                  className={`p-3.5 rounded-xl border transition ${
                    notif.read
                      ? 'bg-white border-slate-200'
                      : 'bg-emerald-50/70 border-emerald-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <h4 className="font-bold text-slate-900 text-xs">{notif.title}</h4>
                    <span className="text-[10px] text-slate-400">
                      {new Date(notif.timestamp).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs mt-1">{notif.message}</p>

                  {matchedLead && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => {
                          onSelectLeadById(matchedLead.id);
                          onClose();
                        }}
                        className="text-[11px] font-bold text-emerald-700 hover:text-emerald-600 flex items-center space-x-1"
                      >
                        <span>Ver Atendimento</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <a
                        href={generateWhatsAppLink(matchedLead.phone)}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-500 transition"
                        title="Abrir no WhatsApp Web"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
