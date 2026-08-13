import React from 'react';
import { 
  Zap,
  Bell, 
  Volume2, 
  VolumeX, 
  Plus, 
  FileSpreadsheet, 
  QrCode, 
  Code2, 
  BookOpenCheck,
  MapPin
} from 'lucide-react';
import { GoogleSheetsConfig, WhatsAppInstanceConfig } from '../types';

interface HeaderProps {
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onOpenNewLead: () => void;
  onOpenWhatsAppConfig: () => void;
  onOpenTemplates: () => void;
  onOpenSheetsConfig: () => void;
  onOpenPublicForm: () => void;
  onScanCearaLeads?: () => void;
  isScanningCeara?: boolean;
  sheetsConfig: GoogleSheetsConfig;
  whatsappConfig: WhatsAppInstanceConfig;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  unreadNotificationsCount,
  onOpenNotifications,
  onOpenNewLead,
  onOpenWhatsAppConfig,
  onOpenTemplates,
  onOpenSheetsConfig,
  onOpenPublicForm,
  onScanCearaLeads,
  isScanningCeara = false,
  sheetsConfig,
  whatsappConfig,
  onToggleSound,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-950 border-b border-indigo-900/40 text-white shadow-lg backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Landify Brand Header */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-violet-600 to-cyan-400 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
              <Zap className="w-5 h-5 fill-cyan-400/20 stroke-[2.5]" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-black tracking-tight text-white leading-none flex items-center gap-1.5">
                <span className="bg-gradient-to-r from-white via-indigo-100 to-cyan-300 bg-clip-text text-transparent">
                  Landify
                </span>
                <span className="text-indigo-400 font-bold text-xs uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30">
                  Leads
                </span>
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                <MapPin className="w-2.5 h-2.5 text-cyan-400" />
                Todo o Ceará (CE)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
              <span>Landing Pages no WhatsApp</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-bold">220+ Empreendedores CE</span>
            </p>
          </div>
        </div>

        {/* Integration Status & Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">

          {/* Mapear Empreendedores do Ceará Button */}
          {onScanCearaLeads && (
            <button
              id="btn-scan-ceara"
              onClick={onScanCearaLeads}
              disabled={isScanningCeara}
              className={`hidden xl:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md ${
                isScanningCeara
                  ? 'bg-indigo-900/80 text-indigo-200 cursor-not-allowed border border-indigo-700'
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-400/30'
              }`}
              title="Escanear e mapear novos empreendedores do Ceará sem site"
            >
              <Zap className={`w-3.5 h-3.5 ${isScanningCeara ? 'animate-spin text-cyan-300' : 'text-cyan-200'}`} />
              <span>{isScanningCeara ? 'Mapeando Ceará...' : '⚡ Mapear Ceará'}</span>
            </button>
          )}
          
          {/* WhatsApp Connection Badge */}
          <button
            id="btn-whatsapp-status"
            onClick={onOpenWhatsAppConfig}
            className={`hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              whatsappConfig.connected
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60'
                : 'bg-amber-950/60 border-amber-500/40 text-amber-300 hover:bg-amber-900/60'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${whatsappConfig.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <QrCode className="w-3.5 h-3.5" />
            <span>{whatsappConfig.connected ? 'WhatsApp Conectado' : 'Conectar WhatsApp'}</span>
          </button>

          {/* Google Sheets Connection Badge */}
          <button
            id="btn-sheets-status"
            onClick={onOpenSheetsConfig}
            className={`hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              sheetsConfig.connected
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <FileSpreadsheet className={`w-3.5 h-3.5 ${sheetsConfig.connected ? 'text-emerald-400' : 'text-indigo-400'}`} />
            <span>{sheetsConfig.connected ? 'Google Sheets Sincronizado' : 'Conectar Planilha'}</span>
          </button>

          {/* Public Form Widget Trigger */}
          <button
            id="btn-public-form"
            onClick={onOpenPublicForm}
            className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium rounded-lg border border-slate-800 transition"
            title="Ver e testar formulário de captura público"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Formulário de Captura</span>
          </button>

          {/* Templates Trigger */}
          <button
            id="btn-templates"
            onClick={onOpenTemplates}
            className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium rounded-lg border border-slate-800 transition"
            title="Modelos de mensagens do WhatsApp"
          >
            <BookOpenCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Pitches do WhatsApp</span>
          </button>

          {/* Sound Notification Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={onToggleSound}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition"
            title={whatsappConfig.soundNotifications ? 'Notificações sonoras ativas' : 'Notificações sonoras mudas'}
          >
            {whatsappConfig.soundNotifications ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Bell Notifications */}
          <button
            id="btn-notifications-drawer"
            onClick={onOpenNotifications}
            className="relative p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition"
            title="Notificações de novos leads"
          >
            <Bell className="w-4 h-4 text-slate-200" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-emerald-500 text-slate-950 font-bold text-[10px] rounded-full animate-pulse shadow">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Primary Action: Add Lead */}
          <button
            id="btn-add-lead"
            onClick={onOpenNewLead}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all shadow-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Lead</span>
          </button>

        </div>
      </div>
    </header>
  );
};
