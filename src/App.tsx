import React, { useState, useEffect } from 'react';
import { 
  LayoutGrid, 
  Table as TableIcon, 
  Sparkles, 
  MessageSquare, 
  RefreshCw, 
  Plus, 
  CheckCircle2, 
  Layers
} from 'lucide-react';
import { 
  Lead, 
  LeadStatus, 
  LeadSource, 
  WhatsAppTemplate, 
  NotificationItem, 
  GoogleSheetsConfig, 
  WhatsAppInstanceConfig 
} from './types';
import { 
  INITIAL_LEADS, 
  INITIAL_TEMPLATES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_SHEETS_CONFIG, 
  INITIAL_WHATSAPP_CONFIG 
} from './data/mockData';
import { generateFreshCearaLeads } from './data/fortalezaLeadsData';
import { playNotificationChime, generateWhatsAppLink, fillMessageTemplate } from './lib/whatsapp';
import { syncLeadsToSpreadsheet, getStoredAccessToken } from './lib/googleSheets';

import { Header } from './components/Header';
import { LeadStats } from './components/LeadStats';
import { AutomatedDispatcherBar } from './components/AutomatedDispatcherBar';
import { LeadKanban } from './components/LeadKanban';
import { LeadTable } from './components/LeadTable';
import { LeadDetailModal } from './components/LeadDetailModal';
import { NewLeadModal } from './components/NewLeadModal';
import { WhatsAppConnectionModal } from './components/WhatsAppConnectionModal';
import { WhatsAppTemplatesModal } from './components/WhatsAppTemplatesModal';
import { PublicFormModal } from './components/PublicFormModal';
import { GoogleSheetsSyncModal } from './components/GoogleSheetsSyncModal';
import { NotificationDrawer } from './components/NotificationDrawer';

export default function App() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [templates, setTemplates] = useState<WhatsAppTemplate[]>(INITIAL_TEMPLATES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [sheetsConfig, setSheetsConfig] = useState<GoogleSheetsConfig>(INITIAL_SHEETS_CONFIG);
  const [whatsappConfig, setWhatsappConfig] = useState<WhatsAppInstanceConfig>(INITIAL_WHATSAPP_CONFIG);

  const [activeView, setActiveView] = useState<'kanban' | 'table'>('kanban');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Modals
  const [isNewLeadOpen, setIsNewLeadOpen] = useState(false);
  const [isWhatsAppConfigOpen, setIsWhatsAppConfigOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isPublicFormOpen, setIsPublicFormOpen] = useState(false);
  const [isSheetsConfigOpen, setIsSheetsConfigOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isScanningCeara, setIsScanningCeara] = useState(false);

  // Toast alert
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Handler: Scan & Map Fresh Entrepreneurs from Ceará
  const handleScanCearaLeads = () => {
    setIsScanningCeara(true);
    if (whatsappConfig.soundNotifications) {
      playNotificationChime();
    }

    setTimeout(() => {
      const fresh = generateFreshCearaLeads(5);
      setLeads((prev) => [...fresh, ...prev]);

      const notif: NotificationItem = {
        id: `notif-scan-${Date.now()}`,
        title: '⚡ Mapeamento Ceará Concluído',
        message: '5 novos empreendedores do Ceará (Sobral, Juazeiro, Caucaia, Fortaleza) mapeados e adicionados!',
        timestamp: new Date().toISOString(),
        read: false,
        type: 'new_lead',
      };

      setNotifications((prev) => [notif, ...prev]);
      setIsScanningCeara(false);
      showToast('⚡ 5 novos empreendedores do Ceará sem site mapeados com sucesso!');
    }, 1200);
  };

  // Helper to trigger audio & push notification on new lead
  const handleNewLeadArrival = (newLead: Lead) => {
    if (whatsappConfig.soundNotifications) {
      playNotificationChime();
    }

    showToast(`🔥 Novo Lead: ${newLead.name} (${newLead.phone})`);

    // Auto-sync with Google Sheets if configured
    if (sheetsConfig.connected && sheetsConfig.autoSync && sheetsConfig.spreadsheetId) {
      const token = getStoredAccessToken();
      if (token) {
        syncLeadsToSpreadsheet(token, sheetsConfig.spreadsheetId, [newLead, ...leads])
          .then((rows) => {
            setSheetsConfig((prev) => ({
              ...prev,
              lastSyncedAt: new Date().toISOString(),
              totalSyncedRows: rows,
            }));
          })
          .catch((err) => console.error('Erro no auto-sync:', err));
      }
    }
  };

  // Fetch leads on load from server
  useEffect(() => {
    fetch('/api/leads')
      .then((res) => res.json())
      .then((data) => {
        if (data.leads && Array.isArray(data.leads)) {
          setLeads(data.leads);
        }
      })
      .catch((err) => console.warn('Usando estado inicial local:', err));
  }, []);

  // Handler: Create Lead manually or from Public Form
  const handleCreateLead = async (leadData: {
    name: string;
    phone: string;
    email?: string;
    company?: string;
    value?: number;
    source?: LeadSource;
    notes?: string;
    tags?: string[];
  }) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });

      const data = await res.json();
      if (data.lead) {
        setLeads((prev) => [data.lead, ...prev]);
        if (data.notification) {
          setNotifications((prev) => [data.notification, ...prev]);
        }
        handleNewLeadArrival(data.lead);
      }
    } catch (err) {
      // Fallback local creation
      const created: Lead = {
        id: `lead-${Date.now()}`,
        name: leadData.name,
        phone: leadData.phone,
        email: leadData.email,
        company: leadData.company,
        value: leadData.value || 0,
        status: 'novo',
        source: leadData.source || 'manual',
        notes: leadData.notes,
        tags: leadData.tags || ['Novo Lead'],
        createdAt: new Date().toISOString(),
        lastContactAt: new Date().toISOString(),
        autoMessageSent: true,
        history: [
          {
            id: `h-${Date.now()}`,
            timestamp: new Date().toISOString(),
            type: 'system',
            description: 'Lead cadastrado no sistema.',
          },
        ],
      };

      setLeads((prev) => [created, ...prev]);

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: '🔔 Novo Lead Cadastrado',
        message: `${created.name} foi adicionado com sucesso.`,
        timestamp: new Date().toISOString(),
        read: false,
        leadId: created.id,
        type: 'new_lead',
      };

      setNotifications((prev) => [notif, ...prev]);
      handleNewLeadArrival(created);
    }
  };

  // Handler: Update Lead Status
  const handleUpdateStatus = async (leadId: string, newStatus: LeadStatus) => {
    const targetLead = leads.find((l) => l.id === leadId);
    if (!targetLead) return;

    const updatedLeads = leads.map((l) =>
      l.id === leadId
        ? {
            ...l,
            status: newStatus,
            lastContactAt: new Date().toISOString(),
            history: [
              ...(l.history || []),
              {
                id: `h-${Date.now()}`,
                timestamp: new Date().toISOString(),
                type: 'status_change' as const,
                description: `Status alterado para "${newStatus}".`,
              },
            ],
          }
        : l
    );

    setLeads(updatedLeads);

    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
    }

    try {
      await fetch(`/api/leads/${leadId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (err) {
      console.warn('Atualização mantida localmente.');
    }
  };

  // Handler: Update Lead Details (tags, notes, value)
  const handleUpdateLead = (updatedData: Partial<Lead> & { id: string }) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === updatedData.id ? { ...l, ...updatedData } : l))
    );
    if (selectedLead && selectedLead.id === updatedData.id) {
      setSelectedLead((prev) => (prev ? { ...prev, ...updatedData } : null));
    }
  };

  // Handler: Delete Lead
  const handleDeleteLead = (leadId: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    if (selectedLead?.id === leadId) {
      setSelectedLead(null);
    }
    showToast('Lead removido com sucesso.');
  };

  // Handler: Quick WhatsApp trigger from card or 1-click automation
  const handleQuickWhatsApp = (lead: Lead) => {
    handleDispatchAutomatedPitch(lead);
  };

  // Handler: Automated 1-Click Pitch & Proposal Dispatcher
  const handleDispatchAutomatedPitch = (lead: Lead, customMessageText?: string) => {
    const pitchMessage = customMessageText || lead.customPitch || `Olá ${lead.name}! Sou da Landify. A Landify cria Landing Pages de alta conversão sob medida para ${lead.company || 'seu consultório'} no bairro ${lead.neighborhood || 'Fortaleza'}. Desenvolvemos a página 100% no design da sua marca para direcionar clientes diretamente ao seu WhatsApp. Podemos agendar uma breve conversa no WhatsApp?`;

    // 1. Open WhatsApp Web / Mobile directly with prefilled message
    const url = generateWhatsAppLink(lead.phone, pitchMessage);
    window.open(url, '_blank');

    // 2. Automatically advance status from 'novo' -> 'em_atendimento' if new
    const nextStatus: LeadStatus = lead.status === 'novo' ? 'em_atendimento' : lead.status;

    // 3. Update lead history & status
    const newHistoryItem = {
      id: `h-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'whatsapp_sent' as const,
      description: `Disparo automático de proposta Landify enviado via WhatsApp: "${pitchMessage.substring(0, 60)}..."`,
    };

    const updatedLeads = leads.map((l) =>
      l.id === lead.id
        ? {
            ...l,
            status: nextStatus,
            lastContactAt: new Date().toISOString(),
            history: [...(l.history || []), newHistoryItem],
          }
        : l
    );

    setLeads(updatedLeads);

    if (selectedLead && selectedLead.id === lead.id) {
      setSelectedLead({
        ...selectedLead,
        status: nextStatus,
        lastContactAt: new Date().toISOString(),
        history: [...(selectedLead.history || []), newHistoryItem],
      });
    }

    // 4. Play audio chime & toast notification
    playNotificationChime();
    showToast(`🚀 Proposta Landify enviada para ${lead.company || lead.name}! Lead movido para Em Atendimento.`);
  };

  // Handler: Create new template
  const handleCreateTemplate = (tmpl: Omit<WhatsAppTemplate, 'id'>) => {
    const newTmpl: WhatsAppTemplate = {
      ...tmpl,
      id: `tmpl-${Date.now()}`,
    };
    setTemplates((prev) => [...prev, newTmpl]);
    showToast('Novo modelo salvo!');
  };

  // Mark all notifications read
  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Toast Floating Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-2xl flex items-center space-x-2 border border-emerald-300 animate-in slide-in-from-top duration-200">
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span className="text-xs">{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        unreadNotificationsCount={unreadCount}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenNewLead={() => setIsNewLeadOpen(true)}
        onOpenWhatsAppConfig={() => setIsWhatsAppConfigOpen(true)}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenSheetsConfig={() => setIsSheetsConfigOpen(true)}
        onOpenPublicForm={() => setIsPublicFormOpen(true)}
        sheetsConfig={sheetsConfig}
        whatsappConfig={whatsappConfig}
        onToggleSound={() =>
          setWhatsappConfig((prev) => ({
            ...prev,
            soundNotifications: !prev.soundNotifications,
          }))
        }
      />

      {/* Body Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* KPI Summary Banner */}
        <LeadStats leads={leads} />

        {/* 1-Click Automated WhatsApp Dispatcher Bar */}
        <AutomatedDispatcherBar
          leads={leads}
          onDispatchLead={handleDispatchAutomatedPitch}
          onUpdateStatus={handleUpdateStatus}
        />

        {/* View Controls & Tab Switcher */}
        <div className="flex items-center justify-between mb-4 bg-slate-900/90 p-2 rounded-xl border border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-300">Visualização do CRM:</span>
            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
              <button
                id="tab-view-kanban"
                onClick={() => setActiveView('kanban')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition ${
                  activeView === 'kanban'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Kanban Funil</span>
              </button>

              <button
                id="tab-view-table"
                onClick={() => setActiveView('table')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition ${
                  activeView === 'table'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Tabela Completa</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-scan-ceara-dashboard"
              onClick={handleScanCearaLeads}
              disabled={isScanningCeara}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shadow ${
                isScanningCeara
                  ? 'bg-indigo-900 text-indigo-300 cursor-not-allowed border border-indigo-700'
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-400/30'
              }`}
              title="Mapear novos empreendedores sem site no Ceará"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isScanningCeara ? 'animate-spin text-cyan-200' : 'text-cyan-200'}`} />
              <span>{isScanningCeara ? 'Mapeando Ceará...' : '⚡ Mapear Empreendedores do Ceará'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic View Component */}
        {activeView === 'kanban' ? (
          <LeadKanban
            leads={leads}
            onSelectLead={(lead) => setSelectedLead(lead)}
            onUpdateStatus={handleUpdateStatus}
            onQuickWhatsApp={handleQuickWhatsApp}
          />
        ) : (
          <LeadTable
            leads={leads}
            onSelectLead={(lead) => setSelectedLead(lead)}
            onDeleteLead={handleDeleteLead}
            onOpenSheetsSync={() => setIsSheetsConfigOpen(true)}
            onUpdateStatus={handleUpdateStatus}
            onDispatchLead={handleDispatchAutomatedPitch}
          />
        )}

      </main>

      {/* Modals & Slide Drawers */}
      <LeadDetailModal
        lead={selectedLead}
        templates={templates}
        onClose={() => setSelectedLead(null)}
        onUpdateLead={handleUpdateLead}
      />

      <NewLeadModal
        isOpen={isNewLeadOpen}
        onClose={() => setIsNewLeadOpen(false)}
        onCreateLead={handleCreateLead}
      />

      <WhatsAppConnectionModal
        isOpen={isWhatsAppConfigOpen}
        onClose={() => setIsWhatsAppConfigOpen(false)}
        config={whatsappConfig}
        onUpdateConfig={(up) => setWhatsappConfig((prev) => ({ ...prev, ...up }))}
      />

      <WhatsAppTemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        templates={templates}
        onCreateTemplate={handleCreateTemplate}
      />

      <PublicFormModal
        isOpen={isPublicFormOpen}
        onClose={() => setIsPublicFormOpen(false)}
        onSubmitPublicLead={(leadData) => handleCreateLead({ ...leadData, source: 'site_form' })}
      />

      <GoogleSheetsSyncModal
        isOpen={isSheetsConfigOpen}
        onClose={() => setIsSheetsConfigOpen(false)}
        config={sheetsConfig}
        leads={leads}
        onUpdateConfig={(up) => setSheetsConfig((prev) => ({ ...prev, ...up }))}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        leads={leads}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onSelectLeadById={(leadId) => {
          const matched = leads.find((l) => l.id === leadId);
          if (matched) setSelectedLead(matched);
        }}
      />

    </div>
  );
}
