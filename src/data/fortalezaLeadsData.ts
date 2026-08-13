import { Lead } from '../types';

export const CEARA_MUNICIPALITIES = [
  { name: 'Fortaleza', ddd: '85', region: 'RMF - Capital', neighborhoods: ['Aldeota', 'Meireles', 'Fátima', 'Messejana', 'Parquelândia', 'Montese', 'Benfica', 'Cocó', 'Dionísio Torres', 'Centro', 'Cambeba', 'Maraponga', 'Papicu'] },
  { name: 'Caucaia', ddd: '85', region: 'RMF', neighborhoods: ['Centro', 'Jurema', 'Iparana', 'Cumbuco', 'Araturi'] },
  { name: 'Juazeiro do Norte', ddd: '88', region: 'Cariri', neighborhoods: ['Centro', 'Triângulo', 'Lagoa Seca', 'Franciscanos', 'Novo Juazeiro'] },
  { name: 'Sobral', ddd: '88', region: 'Zona Norte', neighborhoods: ['Centro', 'Derby', 'Junco', 'Pedrinhas', 'Sintra'] },
  { name: 'Maracanaú', ddd: '85', region: 'RMF', neighborhoods: ['Pajuçara', 'Jereissati', 'Novo Oriente', 'Acaracuzinho'] },
  { name: 'Eusébio', ddd: '85', region: 'RMF', neighborhoods: ['Centro', 'Coité', 'Tamatanduba', 'Urucunema'] },
  { name: 'Aquiraz', ddd: '85', region: 'RMF', neighborhoods: ['Centro', 'Porto das Dunas', 'Prainha', 'Tupuiu'] },
  { name: 'Crato', ddd: '88', region: 'Cariri', neighborhoods: ['Centro', 'Pimenta', 'São Miguel', 'Lameiro'] },
  { name: 'Iguatu', ddd: '88', region: 'Centro-Sul', neighborhoods: ['Centro', 'Brasília', 'Prado', 'Sete de Setembro'] },
  { name: 'Quixadá', ddd: '88', region: 'Sertão Central', neighborhoods: ['Centro', 'Alto São Francisco', 'Campo Novo'] },
  { name: 'Itapipoca', ddd: '88', region: 'Litoral Oeste', neighborhoods: ['Centro', 'Boa Vista', 'Violete'] },
  { name: 'Tianguá', ddd: '88', region: 'Ibiapaba', neighborhoods: ['Centro', 'Planalto', 'Eurípedes'] },
  { name: 'Aracati', ddd: '88', region: 'Litoral Leste', neighborhoods: ['Centro', 'Canoa Quebrada', 'Nossa Senhora de Fátima'] }
];

export const CLINIC_HEAVY_NICHES = [
  { name: 'Clínica & Odontologia', valueRange: [1300, 2200], tags: ['Odonto', 'Dentista', 'Agendamento WhatsApp'] },
  { name: 'Estética & Harmonização', valueRange: [1400, 2500], tags: ['Botox', 'Harmonização', 'Perfil Instagram'] },
  { name: 'Fisioterapia & Pilates', valueRange: [1200, 1900], tags: ['Pilates', 'Postura', 'Captação Alunos'] },
  { name: 'Psicologia & Nutrição', valueRange: [1100, 1800], tags: ['Psicologia', 'Consulta', 'Sem Site'] },
  { name: 'Pet Shop & Veterinária', valueRange: [1200, 2000], tags: ['Vet', 'Banho e Tosa', 'Atendimento Rápido'] },
  { name: 'Dermatologia & Podologia', valueRange: [1400, 2200], tags: ['Pele', 'Cuidados', 'WhatsApp Direct'] },
  { name: 'Pediatria & Saúde da Mulher', valueRange: [1300, 2100], tags: ['Consulta', 'Saúde', 'Sem Landing Page'] },
  { name: 'Salão & Estilo de Bairro', valueRange: [1000, 1600], tags: ['Beleza', 'Cabelo', 'Agendamento'] },
  { name: 'Barbearia & Estilo', valueRange: [1000, 1500], tags: ['Barba', 'Corte', 'Instagram'] },
  { name: 'Auto Center de Bairro', valueRange: [1200, 2000], tags: ['Mecanica', 'Orçamento', 'WhatsApp'] }
];

const FIRST_NAMES = [
  'Camila', 'Rebeca', 'Roberto', 'Tássia', 'Mário', 'Vanessa', 'Marcelo', 'Amanda',
  'Lucas', 'Juliana', 'Rodrigo', 'Beatriz', 'Felipe', 'Mariana', 'Diego', 'Larissa',
  'Thiago', 'Rafaela', 'Bruno', 'Fernanda', 'Gabriel', 'Aline', 'Eduardo', 'Priscila'
];

const LAST_NAMES = [
  'Vasconcelos', 'Medeiros', 'Holanda', 'Parente', 'Benevides', 'Alencar', 'Linhares', 'Cordeiro',
  'Sampaio', 'Queiroz', 'Pontes', 'Bezerra', 'Farias', 'Cavalcante', 'Aguiar', 'Aragão'
];

const CLINIC_COMPANY_PREFIXES: Record<string, string[]> = {
  'Clínica & Odontologia': ['Consultório Odontológico Dr.', 'Clínica Sorriso', 'Odonto Center', 'Ateliê do Sorriso', 'Espaço Odonto'],
  'Estética & Harmonização': ['Clínica de Estética Dra.', 'Espaço Beleza & Botox', 'Studio Harmonização', 'Ateliê da Pele', 'Estética Avançada'],
  'Fisioterapia & Pilates': ['Espaço Pilates', 'Studio Fisioterapia & Postura', 'Centro de Reabilitação', 'Pilates & Saúde'],
  'Psicologia & Nutrição': ['Consultório de Psicologia Dra.', 'Espaço Nutri & Saúde', 'Atendimento Nutricional Dr.', 'Centro Psico'],
  'Pet Shop & Veterinária': ['Clínica Veterinária Pet Care', 'Vet & Pet', 'Consultório Veterinário', 'Espaço Vet'],
  'Dermatologia & Podologia': ['Clínica Dermato', 'Ateliê de Dermatologia Dra.', 'Centro de Podologia'],
  'Pediatria & Saúde da Mulher': ['Consultório Pediátrico Dr.', 'Espaço Saúde da Mulher Dra.'],
  'Salão & Estilo de Bairro': ['Studio Hair', 'Espaço de Beleza', 'Salão de Beleza'],
  'Barbearia & Estilo': ['Barbearia do Bairro', 'Sr. Barbeiro'],
  'Auto Center de Bairro': ['Auto Center', 'Oficina Mecânica', 'Oficina']
};

const DIAGNOSIS_PROBLEMS = [
  '❌ Sem Site - Perfil de Instagram desorganizado sem link para WhatsApp',
  '⚠️ Perde pacientes diariamente por falta de Landing Page para agendamento',
  '❌ Linktree genérico sem explicação dos tratamentos nem botão direto',
  '⚠️ Anúncios no Instagram rodando para link quebrado ou telefone fixo',
  '❌ Perfil sem presença web profissional - Apenas página vazia no Google'
];

export const FORTALEZA_LEADS: Lead[] = [
  // Handcrafted priority leads for Ceará cities
  {
    id: 'lead-ceara-001',
    name: 'Dra. Camila Vasconcelos',
    company: 'Consultório Odontológico Dra. Camila',
    phone: '5585998124001',
    email: 'dra.camila.odonto@gmail.com',
    status: 'novo',
    source: 'google_maps',
    value: 1500,
    city: 'Fortaleza',
    neighborhood: 'Fátima',
    niche: 'Clínica & Odontologia',
    landingPageStatus: '❌ Sem Site - Apenas Instagram desorganizado',
    socials: {
      instagram: 'https://instagram.com/dracamila_odonto_fatima',
      googleMapsUrl: 'https://maps.google.com/?q=Consultorio+Odontologico+Dra+Camila+Fatima+Fortaleza'
    },
    customPitch: 'Olá Dra. Camila! Sou da Landify. A Landify cria Landing Pages de alta conversão adaptadas ao perfil do seu consultório no bairro Fátima em Fortaleza. Desenvolvemos o projeto 100% no design da sua marca com agendamento direto no WhatsApp para captar novos pacientes. Podemos apresentar uma proposta sem compromisso?',
    notes: 'Consultório no bairro Fátima com excelente avaliação no Google Maps, mas sem site para agendamentos rápidos.',
    tags: ['Ceará', 'Fortaleza', 'Fátima', 'Odontologia', 'Sem Site'],
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    assignedTo: 'Equipe Landify',
    history: [
      {
        id: 'h-001-1',
        timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
        type: 'system',
        description: 'Lead capturado no Google Maps (Fortaleza/CE). Diagnóstico: perfil sem site para captação de pacientes.'
      }
    ]
  },
  {
    id: 'lead-ceara-002',
    name: 'Dra. Ana Paula Cariri',
    company: 'Clínica de Odontologia & Estética Cariri',
    phone: '5588997213302',
    email: 'anapaula.odonto.juazeiro@gmail.com',
    status: 'novo',
    source: 'google_maps',
    value: 1600,
    city: 'Juazeiro do Norte',
    neighborhood: 'Lagoa Seca',
    niche: 'Clínica & Odontologia',
    landingPageStatus: '❌ Sem Site - Apresentação desorganizada no Instagram',
    socials: {
      instagram: 'https://instagram.com/anapaula_odonto_cariri',
      googleMapsUrl: 'https://maps.google.com/?q=Clinica+Odontologia+Juazeiro+do+Norte'
    },
    customPitch: 'Olá Dra. Ana Paula! Sou da Landify. A Landify cria Landing Pages de alta conversão sob medida para clínicas no Cariri em Juazeiro do Norte. Criamos sua página no design da sua marca no bairro Lagoa Seca com direcionamento direto ao WhatsApp para atrair novos pacientes. Quer ver uma prévia?',
    notes: 'Clínica em Juazeiro do Norte com alta procura no Cariri, mas sem landing page.',
    tags: ['Ceará', 'Juazeiro do Norte', 'Cariri', 'Odontologia', 'Sem Site'],
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    assignedTo: 'Equipe Landify',
    history: []
  },
  {
    id: 'lead-ceara-003',
    name: 'Dr. Marcos Sobral',
    company: 'Espaço Pilates & Reabilitação Sobral',
    phone: '5588988334403',
    email: 'pilates.sobral.centro@gmail.com',
    status: 'novo',
    source: 'instagram',
    value: 1400,
    city: 'Sobral',
    neighborhood: 'Derby',
    niche: 'Fisioterapia & Pilates',
    landingPageStatus: '⚠️ Perde alunos diariamente por falta de link direto no WhatsApp',
    socials: {
      instagram: 'https://instagram.com/pilates_derby_sobral',
      googleMapsUrl: 'https://maps.google.com/?q=Pilates+Sobral+Derby'
    },
    customPitch: 'Olá Dr. Marcos! Sou da Landify. A Landify constrói Landing Pages de alta conversão para estúdios de fisioterapia e pilates no interior do Ceará. Montamos a página com a identidade do seu espaço em Sobral para captar alunos e agendamentos no WhatsApp. Podemos conversar?',
    notes: 'Studio de pilates no bairro Derby em Sobral. Precisa aumentar turmas.',
    tags: ['Ceará', 'Sobral', 'Pilates', 'Zona Norte', 'Sem Landing Page'],
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    assignedTo: 'Equipe Landify',
    history: []
  },
  {
    id: 'lead-ceara-004',
    name: 'Dra. Rebeca Medeiros',
    company: 'Clínica Estética & Botox Dra. Rebeca',
    phone: '5585998714022',
    email: 'dra.rebeca.estetica@gmail.com',
    status: 'novo',
    source: 'instagram',
    value: 1800,
    city: 'Caucaia',
    neighborhood: 'Centro',
    niche: 'Estética & Harmonização',
    landingPageStatus: '⚠️ Link genérico sem explicação dos serviços',
    socials: {
      instagram: 'https://instagram.com/dra_rebecaestetica_caucaia',
      googleMapsUrl: 'https://maps.google.com/?q=Clinica+Estetica+Dra+Rebeca+Caucaia'
    },
    customPitch: 'Olá Dra. Rebeca! Sou da Landify. A Landify cria Landing Pages de alta conversão para clínicas de estética em Caucaia e RMF. Criamos uma página no design exclusivo da sua marca no Centro de Caucaia para agendar procedimentos direto pelo WhatsApp. Vamos agendar 5 min no WhatsApp?',
    notes: 'Clínica no Centro de Caucaia com grande volume de seguidores no Instagram.',
    tags: ['Ceará', 'Caucaia', 'Harmonização', 'RMF', 'Sem Landing Page'],
    createdAt: new Date(Date.now() - 1000 * 60 * 65).toISOString(),
    assignedTo: 'Equipe Landify',
    history: []
  },
  {
    id: 'lead-ceara-005',
    name: 'Dr. Mário Eusébio',
    company: 'Consultório Odontológico Alphaville Eusébio',
    phone: '5585996551005',
    email: 'odonto.eusebio.alpha@gmail.com',
    status: 'novo',
    source: 'google_maps',
    value: 1900,
    city: 'Eusébio',
    neighborhood: 'Tamatanduba',
    niche: 'Clínica & Odontologia',
    landingPageStatus: '❌ Sem site para captação de alinhadores e implantes',
    socials: {
      instagram: 'https://instagram.com/odonto_eusebio_alpha',
      googleMapsUrl: 'https://maps.google.com/?q=Consultorio+Odontologico+Eusebio'
    },
    customPitch: 'Olá Dr. Mário! Sou da Landify. A Landify desenvolve Landing Pages de alta conversão para consultórios em Eusébio e região metropolitana. Montamos sua página focada em alinhadores e implantes com agendamento direto no seu WhatsApp. Quer dar uma olhada?',
    notes: 'Consultório no Eusébio atendendo região de Alphaville.',
    tags: ['Ceará', 'Eusébio', 'Odontologia', 'High Ticket', 'Sem Site'],
    createdAt: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
    assignedTo: 'Equipe Landify',
    history: []
  }
];

// Generate synthetic array focusing on small clinics and consultórios across Ceará (220+ leads)
for (let i = 6; i <= 230; i++) {
  const cityObj = CEARA_MUNICIPALITIES[(i - 1) % CEARA_MUNICIPALITIES.length];
  const nicheObj = CLINIC_HEAVY_NICHES[(i - 1) % CLINIC_HEAVY_NICHES.length];
  const neighborhood = cityObj.neighborhoods[(i * 3) % cityObj.neighborhoods.length];
  const firstName = FIRST_NAMES[(i * 7) % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(i * 5) % LAST_NAMES.length];
  const contactName = `${firstName} ${lastName}`;
  
  const prefixes = CLINIC_COMPANY_PREFIXES[nicheObj.name] || ['Consultório'];
  const prefix = prefixes[(i * 2) % prefixes.length];
  const companyName = `${prefix} ${lastName} (${cityObj.name} - ${neighborhood})`;
  
  // Format phone according to Ceará DDD
  const startDigit = (i % 2 === 0) ? '99' : '98';
  const midDigits = String(1000 + (i * 37) % 8999);
  const endDigits = String(1000 + (i * 83) % 8999);
  const rawPhone = `55${cityObj.ddd}${startDigit}${midDigits}${endDigits}`;
  
  const valMin = nicheObj.valueRange[0];
  const valMax = nicheObj.valueRange[1];
  const dealValue = Math.floor(valMin + ((i * 110) % (valMax - valMin)));
  
  const cleanInsta = companyName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '_');
  const cleanWeb = cleanInsta.replace(/_/g, '');
  
  const statusArr: Lead['status'][] = ['novo', 'em_atendimento', 'proposta_enviada', 'ganho', 'perdido'];
  let statusIndex = 0;
  if (i % 12 === 0) statusIndex = 3; // ganho
  else if (i % 25 === 0) statusIndex = 4; // perdido
  else if (i % 6 === 0) statusIndex = 2; // proposta enviada
  else if (i % 4 === 0) statusIndex = 1; // em atendimento
  else statusIndex = 0; // novo

  const lpProblem = DIAGNOSIS_PROBLEMS[i % DIAGNOSIS_PROBLEMS.length];
  const sourceList: Lead['source'][] = ['google_maps', 'instagram', 'facebook_ads', 'google_ads', 'prospeccao_ativa'];
  const source = sourceList[i % sourceList.length];

  const createdHoursAgo = Math.floor(i * 1.5);
  const createdAt = new Date(Date.now() - 1000 * 60 * 60 * createdHoursAgo).toISOString();

  FORTALEZA_LEADS.push({
    id: `lead-ceara-${String(i).padStart(3, '0')}`,
    name: contactName,
    company: companyName,
    phone: rawPhone,
    email: `${cleanWeb}@gmail.com`,
    status: statusArr[statusIndex],
    source,
    value: dealValue,
    city: cityObj.name,
    neighborhood,
    niche: nicheObj.name,
    landingPageStatus: lpProblem,
    socials: {
      instagram: `https://instagram.com/${cleanInsta}`,
      facebook: `https://facebook.com/${cleanInsta}`,
      website: i % 5 === 0 ? `https://www.${cleanWeb}.com.br` : undefined,
      googleMapsUrl: `https://maps.google.com/?q=${encodeURIComponent(companyName + ' ' + cityObj.name + ' Ceará')}`
    },
    customPitch: `Olá ${firstName}! Sou da Landify. A Landify cria Landing Pages de alta conversão sob medida para o perfil do seu negócio em ${cityObj.name} (${neighborhood}). Desenvolvemos a página 100% no design da sua marca para direcionar mais pacientes e clientes diretamente ao seu WhatsApp. Podemos agendar uma rápida conversa no WhatsApp?`,
    notes: `Empreendedor / Consultório de bairro em ${cityObj.name}/CE (${neighborhood}). Diagnóstico: necessita de Landing Page rápida para agendamentos e captação direta.`,
    tags: ['Ceará', cityObj.name, neighborhood, nicheObj.name.split(' ')[0], 'Sem Site'],
    createdAt,
    assignedTo: 'Equipe Landify',
    history: [
      {
        id: `h-${i}-1`,
        timestamp: createdAt,
        type: 'system',
        description: `Lead mapeado em ${cityObj.name}/CE (${neighborhood}). Diagnóstico: Perfil necessita de Landing Page para captação no WhatsApp.`
      }
    ]
  });
}

// Dynamic fresh Ceará generator to populate newly discovered entrepreneurs continuously
export function generateFreshCearaLeads(count: number = 5, targetCity?: string): Lead[] {
  const newLeads: Lead[] = [];
  const timestamp = new Date().toISOString();

  for (let i = 0; i < count; i++) {
    const randomIdx = Math.floor(Math.random() * 10000) + Date.now();
    const cityObj = targetCity 
      ? (CEARA_MUNICIPALITIES.find(c => c.name.toLowerCase() === targetCity.toLowerCase()) || CEARA_MUNICIPALITIES[i % CEARA_MUNICIPALITIES.length])
      : CEARA_MUNICIPALITIES[i % CEARA_MUNICIPALITIES.length];

    const nicheObj = CLINIC_HEAVY_NICHES[Math.floor(Math.random() * CLINIC_HEAVY_NICHES.length)];
    const neighborhood = cityObj.neighborhoods[Math.floor(Math.random() * cityObj.neighborhoods.length)];
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const contactName = `${firstName} ${lastName}`;

    const prefixes = CLINIC_COMPANY_PREFIXES[nicheObj.name] || ['Consultório'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const companyName = `${prefix} ${lastName} (${cityObj.name} - ${neighborhood})`;

    const startDigit = Math.random() > 0.5 ? '99' : '98';
    const midDigits = String(Math.floor(1000 + Math.random() * 8999));
    const endDigits = String(Math.floor(1000 + Math.random() * 8999));
    const rawPhone = `55${cityObj.ddd}${startDigit}${midDigits}${endDigits}`;

    const dealValue = Math.floor(nicheObj.valueRange[0] + Math.random() * (nicheObj.valueRange[1] - nicheObj.valueRange[0]));
    const cleanInsta = companyName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '_');

    const lpProblem = DIAGNOSIS_PROBLEMS[Math.floor(Math.random() * DIAGNOSIS_PROBLEMS.length)];

    newLeads.push({
      id: `lead-ceara-fresh-${randomIdx}-${i}`,
      name: contactName,
      company: companyName,
      phone: rawPhone,
      email: `${cleanInsta.substring(0, 15)}@gmail.com`,
      status: 'novo',
      source: 'google_maps',
      value: dealValue,
      city: cityObj.name,
      neighborhood,
      niche: nicheObj.name,
      landingPageStatus: lpProblem,
      socials: {
        instagram: `https://instagram.com/${cleanInsta}`,
        googleMapsUrl: `https://maps.google.com/?q=${encodeURIComponent(companyName + ' ' + cityObj.name)}`
      },
      customPitch: `Olá ${firstName}! Sou da Landify. A Landify cria Landing Pages de alta conversão sob medida para o perfil da sua empresa em ${cityObj.name} (${neighborhood}). Desenvolvemos sua página 100% no design da sua marca com agendamento direto no WhatsApp. Podemos conversar?`,
      notes: `Mapeamento em Tempo Real Ceará: Pequeno negócio em ${cityObj.name}/CE. Sem landing page ou com link quebrado.`,
      tags: ['Ceará Novo', cityObj.name, neighborhood, 'Sem Site', 'Mapeamento Recente'],
      createdAt: timestamp,
      assignedTo: 'Equipe Landify',
      history: [
        {
          id: `h-fresh-${randomIdx}`,
          timestamp,
          type: 'system',
          description: `Novo empreendedor mapeado no Ceará (${cityObj.name} - ${neighborhood}). Diagnóstico: Perfil necessita de Landing Page.`
        }
      ]
    });
  }

  return newLeads;
}


