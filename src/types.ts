export type LeadStatus = 'novo' | 'em_atendimento' | 'proposta_enviada' | 'ganho' | 'perdido';

export type LeadSource = 'whatsapp_direct' | 'site_form' | 'facebook_ads' | 'instagram' | 'google_ads' | 'indicacao' | 'manual' | 'google_maps' | 'prospeccao_ativa';

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  website?: string;
  googleMapsUrl?: string;
  whatsapp_direct?: string;
}

export interface LeadHistoryItem {
  id: string;
  timestamp: string;
  type: 'status_change' | 'whatsapp_sent' | 'note_added' | 'sheets_synced' | 'system' | 'social_checked';
  description: string;
  user?: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string; // Formatted e.g. "5585991234567" or "+55 (85) 99123-4567"
  email?: string;
  company: string;
  value?: number; // Potential deal value in BRL
  status: LeadStatus;
  source: LeadSource;
  notes?: string;
  tags: string[];
  createdAt: string;
  lastContactAt?: string;
  assignedTo?: string;
  autoMessageSent?: boolean;

  // Fortaleza & Landingfy Specific Fields
  city?: string; // Default 'Fortaleza'
  neighborhood?: string; // e.g. 'Meireles', 'Aldeota', 'Cocó', 'Varjota', 'Dionísio Torres', 'Centro', 'Papicu', etc.
  niche?: string; // e.g. 'Gastronomia & Restaurantes', 'Clínica & Odontologia', 'Estética & Beleza', 'Imobiliária', etc.
  socials?: SocialLinks;
  landingPageStatus?: string; // e.g. 'Sem Site / Apenas Instagram', 'Site Desatualizado', 'Lenta no Mobile', 'Pronto para Anúncios'
  customPitch?: string; // Tailored WhatsApp pitch text for Landingfy agency

  history: LeadHistoryItem[];
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category: 'boas_vindas' | 'agendamento' | 'proposta' | 'followup' | 'fechamento';
  content: string; // supports placeholders like {nome}, {empresa}, {valor}, {link}
  isDefaultAutoReply?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  leadId?: string;
  type: 'new_lead' | 'whatsapp_reply' | 'status_alert' | 'system';
}

export interface GoogleSheetsConfig {
  connected: boolean;
  spreadsheetId?: string;
  spreadsheetName?: string;
  spreadsheetUrl?: string;
  autoSync: boolean;
  lastSyncedAt?: string;
  totalSyncedRows?: number;
}

export interface WhatsAppInstanceConfig {
  connected: boolean;
  phoneNumber?: string;
  instanceName: string;
  qrCodeUrl?: string;
  webhookUrl: string;
  autoSendWelcome: boolean;
  autoWelcomeTemplateId?: string;
  soundNotifications: boolean;
  browserNotifications: boolean;
}

export interface MetricSummary {
  totalLeads: number;
  leadsToday: number;
  inNegotiation: number;
  wonDeals: number;
  lostDeals: number;
  conversionRate: number;
  pipelineValue: number;
}
