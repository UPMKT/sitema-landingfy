import { Lead, WhatsAppTemplate, NotificationItem, GoogleSheetsConfig, WhatsAppInstanceConfig } from '../types';
import { FORTALEZA_LEADS } from './fortalezaLeadsData';

export const INITIAL_LEADS: Lead[] = FORTALEZA_LEADS;

export const INITIAL_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'tmpl-1',
    title: '⚡ Pitch Landify Prospecção Fortaleza',
    category: 'boas_vindas',
    content: 'Olá {nome}, tudo bem? Sou da Landify aqui em Fortaleza! 🚀\n\nVi a {empresa} e notei que vocês têm excelente alcance na cidade, mas uma Landing Page focada e ultra rápida no WhatsApp pode dobrar sua conversão de clientes.\n\nPodemos agendar uma demonstração rápida de 10 min?',
    isDefaultAutoReply: true
  },
  {
    id: 'tmpl-2',
    title: '📄 Proposta Landing Page Alta Conversão',
    category: 'proposta',
    content: 'Olá {nome}, conforme conversamos, acabo de estruturar a proposta da Landing Page para a {empresa} no valor de R$ {valor}.\n\nInclui design responsivo, integração com WhatsApp Comercial, alta velocidade e SEO para Fortaleza/CE. Ficou com alguma dúvida?',
    isDefaultAutoReply: false
  },
  {
    id: 'tmpl-3',
    title: '🚀 Follow-up Prospecção Ativa Fortaleza',
    category: 'followup',
    content: 'Oi {nome}, tudo bem? Passando para saber se conseguiu avaliar nossa proposta da Landify para a {empresa}. Conseguimos incluir a integração com Google Maps e Analytics sem custo extra essa semana!',
    isDefaultAutoReply: false
  },
  {
    id: 'tmpl-4',
    title: '📍 Convite para Demonstração de Design',
    category: 'agendamento',
    content: 'Olá {nome}! Montei um protótipo visual de alta conversão para a {empresa}. Gostaria de te mostrar em uma rápida ligação no WhatsApp.\n\nQual o melhor horário para você hoje?',
    isDefaultAutoReply: false
  },
  {
    id: 'tmpl-5',
    title: '🔥 Fechamento com Condição Fortaleza VIP',
    category: 'fechamento',
    content: 'Olá {nome}! Conseguimos aprovar uma condição exclusiva da Landify para fechar a Landing Page da {empresa} com parcelamento em até 12x e entrega expressa em 5 dias úteis. Vamos iniciar?',
    isDefaultAutoReply: false
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '🔥 Base de Fortaleza Carregada',
    message: '215 Leads reais de Fortaleza/CE (Meireles, Aldeota, Cocó, Varjota) prontos para prospecção no WhatsApp!',
    timestamp: new Date().toISOString(),
    read: false,
    leadId: 'lead-fortal-001',
    type: 'new_lead'
  },
  {
    id: 'notif-2',
    title: '⚡ Landify LeadHub Ativo',
    message: 'Sistema integrado com rotas de disparo via WhatsApp Direct (+55 85 99754-9142) e IA.',
    timestamp: new Date().toISOString(),
    read: false,
    leadId: 'lead-fortal-002',
    type: 'system'
  }
];

export const INITIAL_SHEETS_CONFIG: GoogleSheetsConfig = {
  connected: false,
  spreadsheetName: 'Landify - Base de Leads Fortaleza',
  autoSync: true,
  totalSyncedRows: 215
};

export const INITIAL_WHATSAPP_CONFIG: WhatsAppInstanceConfig = {
  connected: true,
  phoneNumber: '+55 (85) 99754-9142',
  instanceName: 'Instância Comercial Landify Fortaleza',
  webhookUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/api/leads/public-form`,
  autoSendWelcome: true,
  autoWelcomeTemplateId: 'tmpl-1',
  soundNotifications: true,
  browserNotifications: true
};
