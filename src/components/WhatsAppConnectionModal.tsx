import React, { useState } from 'react';
import { X, QrCode, Smartphone, RefreshCw, CheckCircle2, ShieldCheck, Bell, Volume2, Link as LinkIcon } from 'lucide-react';
import { WhatsAppInstanceConfig } from '../types';

interface WhatsAppConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: WhatsAppInstanceConfig;
  onUpdateConfig: (updatedConfig: Partial<WhatsAppInstanceConfig>) => void;
}

export const WhatsAppConnectionModal: React.FC<WhatsAppConnectionModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
}) => {
  if (!isOpen) return null;

  const [isRefreshingQr, setIsRefreshingQr] = useState(false);

  const handleSimulateQrConnect = () => {
    setIsRefreshingQr(true);
    setTimeout(() => {
      onUpdateConfig({
        connected: !config.connected,
        phoneNumber: config.connected ? undefined : '+55 (85) 99754-9142',
      });
      setIsRefreshingQr(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Conexão WhatsApp Business</h2>
              <p className="text-[11px] text-slate-400">Instância & Notificações Automáticas</p>
            </div>
          </div>
          <button
            id="btn-close-whatsapp-config"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-xs text-slate-700">
          
          {/* Connection Card */}
          <div className={`p-4 rounded-xl border flex items-center justify-between ${
            config.connected
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-amber-50 border-amber-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2.5 rounded-full ${config.connected ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-slate-900 text-sm">{config.instanceName}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    config.connected ? 'bg-emerald-200 text-emerald-800' : 'bg-amber-200 text-amber-800'
                  }`}>
                    {config.connected ? 'CONECTADO' : 'AGUARDANDO QR'}
                  </span>
                </div>
                <p className="text-slate-500 font-mono text-[11px] mt-0.5">
                  {config.connected ? config.phoneNumber : 'Escaneie o QR Code no seu celular'}
                </p>
              </div>
            </div>

            <button
              id="btn-toggle-whatsapp-connect"
              onClick={handleSimulateQrConnect}
              disabled={isRefreshingQr}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-1 transition ${
                config.connected
                  ? 'bg-red-100 hover:bg-red-200 text-red-700'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isRefreshingQr ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : config.connected ? (
                <span>Desconectar</span>
              ) : (
                <span>Conectar QR</span>
              )}
            </button>
          </div>

          {/* QR Code Graphic Box if disconnected */}
          {!config.connected && (
            <div className="text-center p-6 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <div className="w-40 h-40 mx-auto bg-white p-2 rounded-xl border shadow-inner flex flex-col items-center justify-center relative">
                {/* SVG Simulated QR Code */}
                <div className="w-full h-full bg-slate-900 rounded p-2 flex flex-col justify-between items-center text-white">
                  <div className="grid grid-cols-4 gap-1.5 w-full h-full p-1">
                    <div className="bg-white rounded" />
                    <div className="bg-white rounded" />
                    <div className="bg-emerald-400 rounded" />
                    <div className="bg-white rounded" />
                    <div className="bg-white rounded" />
                    <div className="bg-emerald-400 rounded" />
                    <div className="bg-white rounded" />
                    <div className="bg-white rounded" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-slate-600 font-medium">
                Abra o WhatsApp no celular &gt; Menu &gt; Dispositivos Conectados e escaneie o código.
              </p>
            </div>
          )}

          {/* Settings Switches */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Notificações e Respostas Automáticas
            </h4>

            <label className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-800">Alerta Sonoro de Novo Lead</span>
              </div>
              <input
                id="checkbox-sound-notifications"
                type="checkbox"
                checked={config.soundNotifications}
                onChange={(e) => onUpdateConfig({ soundNotifications: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-800">Mensagem de Boas-Vindas Automática</span>
              </div>
              <input
                id="checkbox-auto-welcome"
                type="checkbox"
                checked={config.autoSendWelcome}
                onChange={(e) => onUpdateConfig({ autoSendWelcome: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
            </label>
          </div>

          {/* Webhook Endpoint Display */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 flex items-center">
              <LinkIcon className="w-3.5 h-3.5 text-slate-500 mr-1" />
              URL do Webhook para Integrações Externas (Meta Ads / Site)
            </label>
            <input
              type="text"
              readOnly
              value={config.webhookUrl}
              className="w-full bg-slate-100 border border-slate-300 text-slate-600 font-mono text-[11px] p-2 rounded-lg"
            />
          </div>

          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold transition"
            >
              Concluído
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
