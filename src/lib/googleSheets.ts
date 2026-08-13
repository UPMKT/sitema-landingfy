/**
 * Google Sheets API Integration using GSI OAuth Token
 */

import { Lead } from '../types';

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id?: string;
            scope: string;
            callback: (response: { access_token?: string; error?: string }) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
      };
    };
  }
}

let storedAccessToken: string | null = null;

export function getStoredAccessToken(): string | null {
  if (!storedAccessToken) {
    storedAccessToken = sessionStorage.getItem('g_access_token');
  }
  return storedAccessToken;
}

export function setStoredAccessToken(token: string) {
  storedAccessToken = token;
  sessionStorage.setItem('g_access_token', token);
}

export function clearStoredAccessToken() {
  storedAccessToken = null;
  sessionStorage.removeItem('g_access_token');
}

/**
 * Load Google Identity Services script dynamically if needed
 */
export async function loadGsiScript(): Promise<void> {
  if (window.google?.accounts?.oauth2) return;
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = (err) => reject(err);
    document.head.appendChild(script);
  });
}

/**
 * Request OAuth token from Google Identity Services
 */
export async function requestGoogleOAuthToken(): Promise<string> {
  await loadGsiScript();
  return new Promise((resolve, reject) => {
    if (!window.google?.accounts?.oauth2) {
      return reject(new Error('Google Identity Services client library not loaded.'));
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      scope: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file',
      callback: (response) => {
        if (response.error || !response.access_token) {
          return reject(new Error(response.error || 'Falha ao obter permissão do Google.'));
        }
        setStoredAccessToken(response.access_token);
        resolve(response.access_token);
      },
    });

    client.requestAccessToken();
  });
}

/**
 * Create a new Google Spreadsheet for CRM Leads
 */
export async function createLeadsSpreadsheet(token: string, title = 'Base de Leads CRM WhatsApp'): Promise<{ id: string; url: string }> {
  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: { title: 'Leads Capturados' },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: [
                    { userEnteredValue: { stringValue: 'ID Lead' } },
                    { userEnteredValue: { stringValue: 'Nome do Contato' } },
                    { userEnteredValue: { stringValue: 'WhatsApp / Telefone' } },
                    { userEnteredValue: { stringValue: 'E-mail' } },
                    { userEnteredValue: { stringValue: 'Empresa' } },
                    { userEnteredValue: { stringValue: 'Valor Estimado (R$)' } },
                    { userEnteredValue: { stringValue: 'Status CRM' } },
                    { userEnteredValue: { stringValue: 'Origem do Lead' } },
                    { userEnteredValue: { stringValue: 'Etiquetas (Tags)' } },
                    { userEnteredValue: { stringValue: 'Data de Entrada' } },
                    { userEnteredValue: { stringValue: 'Último Contato' } },
                    { userEnteredValue: { stringValue: 'Observações' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Erro ao criar planilha no Google Sheets.');
  }

  const data = await response.json();
  return {
    id: data.spreadsheetId,
    url: data.spreadsheetUrl,
  };
}

/**
 * Append or replace leads in the Google Spreadsheet
 */
export async function syncLeadsToSpreadsheet(token: string, spreadsheetId: string, leads: Lead[]): Promise<number> {
  // First clear existing data from row 2 onwards
  const rows = leads.map((lead) => [
    lead.id,
    lead.name,
    lead.phone,
    lead.email || '',
    lead.company || '',
    lead.value || 0,
    lead.status,
    lead.source,
    lead.tags.join(', '),
    new Date(lead.createdAt).toLocaleString('pt-BR'),
    lead.lastContactAt ? new Date(lead.lastContactAt).toLocaleString('pt-BR') : '',
    lead.notes || '',
  ]);

  // Headers + Rows
  const header = [
    'ID Lead',
    'Nome do Contato',
    'WhatsApp / Telefone',
    'E-mail',
    'Empresa',
    'Valor Estimado (R$)',
    'Status CRM',
    'Origem do Lead',
    'Etiquetas (Tags)',
    'Data de Entrada',
    'Último Contato',
    'Observações',
  ];

  const valueRange = {
    range: 'Leads Capturados!A1:L' + (rows.length + 1),
    majorDimension: 'ROWS',
    values: [header, ...rows],
  };

  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads Capturados!A1:L${rows.length + 10}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(valueRange),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || 'Falha ao sincronizar com Google Sheets.');
  }

  return leads.length;
}
