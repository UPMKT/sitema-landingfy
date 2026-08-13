import React, { useState } from 'react';
import { 
  X, 
  FileSpreadsheet, 
  CheckCircle2, 
  ExternalLink, 
  RefreshCw, 
  LogOut, 
  Plus, 
  Database,
  Layers
} from 'lucide-react';
import { GoogleSheetsConfig, Lead } from '../types';
import { 
  requestGoogleOAuthToken, 
  createLeadsSpreadsheet, 
  syncLeadsToSpreadsheet, 
  getStoredAccessToken, 
  clearStoredAccessToken 
} from '../lib/googleSheets';

interface GoogleSheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GoogleSheetsConfig;
  leads: Lead[];
  onUpdateConfig: (updatedConfig: Partial<GoogleSheetsConfig>) => void;
}

export const GoogleSheetsSyncModal: React.FC<GoogleSheetsSyncModalProps> = ({
  isOpen,
  onClose,
  config,
  leads,
  onUpdateConfig,
}) => {
  if (!isOpen) return null;

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Authenticate with Google OAuth
  const handleGoogleAuth = async () => {
    setLoading(true);
    setErrorMessage(null);
    setStatusMessage('Solicitando permissão para o Google Sheets...');

    try {
      const token = await requestGoogleOAuthToken();
      setStatusMessage('Autenticado com sucesso! Criando planilha de leads...');

      // Auto create new spreadsheet
      const sheetInfo = await createLeadsSpreadsheet(token, config.spreadsheetName || 'Base de Leads CRM WhatsApp');
      
      setStatusMessage('Sincronizando dados dos leads...');
      const rowCount = await syncLeadsToSpreadsheet(token, sheetInfo.id, leads);

      onUpdateConfig({
        connected: true,
        spreadsheetId: sheetInfo.id,
        spreadsheetUrl: sheetInfo.url,
        lastSyncedAt: new Date().toISOString(),
        totalSyncedRows: rowCount,
      });

      setStatusMessage(`Sincronização concluída! ${rowCount} leads gravados na planilha.`);
    } catch (err: unknown) {
      console.error('Erro na autenticação do Google Sheets:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Falha na conexão com Google Sheets.');
    } finally {
      setLoading(false);
    }
  };

  // Sync leads now
  const handleSyncNow = async () => {
    setLoading(true);
    setErrorMessage(null);
    setStatusMessage('Atualizando planilha no Google Sheets...');

    try {
      let token = getStoredAccessToken();
      if (!token) {
        token = await requestGoogleOAuthToken();
      }

      let id = config.spreadsheetId;
      let url = config.spreadsheetUrl;

      if (!id) {
        const sheetInfo = await createLeadsSpreadsheet(token, config.spreadsheetName || 'Base de Leads CRM WhatsApp');
        id = sheetInfo.id;
        url = sheetInfo.url;
      }

      const rowCount = await syncLeadsToSpreadsheet(token, id, leads);

      onUpdateConfig({
        connected: true,
        spreadsheetId: id,
        spreadsheetUrl: url,
        lastSyncedAt: new Date().toISOString(),
        totalSyncedRows: rowCount,
      });

      setStatusMessage(`Planilha atualizada com sucesso (${rowCount} linhas)!`);
    } catch (err: unknown) {
      console.error('Erro ao sincronizar:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Falha na sincronização.');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    clearStoredAccessToken();
    onUpdateConfig({
      connected: false,
      spreadsheetId: undefined,
      spreadsheetUrl: undefined,
      lastSyncedAt: undefined,
      totalSyncedRows: 0,
    });
    setStatusMessage('Desconectado do Google Sheets.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Integração Google Sheets</h2>
              <p className="text-[11px] text-slate-400">Exportação e sincronização automática</p>
            </div>
          </div>

          <button
            id="btn-close-sheets-modal"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-700">
          
          {/* Status Badge */}
          <div className={`p-4 rounded-xl border flex items-center justify-between ${
            config.connected
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2.5 rounded-full ${config.connected ? 'bg-emerald-600 text-white' : 'bg-slate-400 text-white'}`}>
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 text-sm">
                    {config.spreadsheetName || 'Google Sheets'}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    config.connected ? 'bg-emerald-200 text-emerald-900' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {config.connected ? 'CONECTADO' : 'DESCONECTADO'}
                  </span>
                </div>
                {config.lastSyncedAt && (
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Última sincronização: {new Date(config.lastSyncedAt).toLocaleString('pt-BR')} ({config.totalSyncedRows} linhas)
                  </p>
                )}
              </div>
            </div>

            {config.connected && config.spreadsheetUrl && (
              <a
                href={config.spreadsheetUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition"
                title="Abrir no Google Sheets"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Messages */}
          {statusMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-medium">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-medium">
              {errorMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            {!config.connected ? (
              <button
                id="btn-google-login-oauth"
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Database className="w-4 h-4" />
                )}
                <span>Conectar Conta Google e Criar Planilha</span>
              </button>
            ) : (
              <div className="space-y-2">
                <button
                  id="btn-sync-sheets-now"
                  onClick={handleSyncNow}
                  disabled={loading}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow transition disabled:opacity-50"
                >
                  {loading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  <span>Sincronizar {leads.length} Leads Agora</span>
                </button>

                <button
                  id="btn-disconnect-sheets"
                  onClick={handleDisconnect}
                  className="w-full py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-xs flex items-center justify-center space-x-1 transition"
                >
                  <LogOut className="w-3.5 h-3.5 text-slate-500" />
                  <span>Desconectar Planilha</span>
                </button>
              </div>
            )}
          </div>

          {/* Auto sync switch */}
          {config.connected && (
            <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer pt-2">
              <span className="font-semibold text-slate-800">Sincronização Automática ao Criar Lead</span>
              <input
                id="checkbox-auto-sync-sheets"
                type="checkbox"
                checked={config.autoSync}
                onChange={(e) => onUpdateConfig({ autoSync: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
            </label>
          )}

        </div>
      </div>
    </div>
  );
};
