/**
 * WhatsApp Helper Utilities & Notification Audio
 */

export function cleanPhoneNumber(phone: string): string {
  // Remove all non-digits
  let cleaned = phone.replace(/\D/g, '');
  
  // If no country code, default to Brazil (+55)
  if (cleaned.length === 10 || cleaned.length === 11) {
    cleaned = '55' + cleaned;
  }
  
  return cleaned;
}

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 13 && digits.startsWith('55')) {
    const ddd = digits.substring(2, 4);
    const part1 = digits.substring(4, 9);
    const part2 = digits.substring(9, 13);
    return `+55 (${ddd}) ${part1}-${part2}`;
  }
  if (digits.length === 11) {
    const ddd = digits.substring(0, 2);
    const part1 = digits.substring(2, 7);
    const part2 = digits.substring(7, 11);
    return `(${ddd}) ${part1}-${part2}`;
  }
  return phone;
}

export function generateWhatsAppLink(phone: string, text?: string): string {
  const cleanPhone = cleanPhoneNumber(phone);
  let url = `https://wa.me/${cleanPhone}`;
  if (text && text.trim().length > 0) {
    url += `?text=${encodeURIComponent(text.trim())}`;
  }
  return url;
}

export interface ReplacePlaceholderParams {
  nome?: string;
  empresa?: string;
  valor?: number | string;
  vendedor?: string;
  link?: string;
}

export function fillMessageTemplate(templateContent: string, params: ReplacePlaceholderParams): string {
  let filled = templateContent;
  filled = filled.replace(/\{nome\}/gi, params.nome || 'Cliente');
  filled = filled.replace(/\{empresa\}/gi, params.empresa || 'Empresa');
  filled = filled.replace(/\{valor\}/gi, params.valor ? Number(params.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00');
  filled = filled.replace(/\{vendedor\}/gi, params.vendedor || 'Nosso Atendimento');
  filled = filled.replace(/\{link\}/gi, params.link || window.location.origin);
  return filled;
}

// Web Audio API synth chime for instant, clean WhatsApp lead alerts
export function playNotificationChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // Play two-tone pleasant notification chime (C5 -> G5)
    const now = ctx.currentTime;
    
    // First tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.25);

    // Second tone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(783.99, now + 0.12); // G5
    gain2.gain.setValueAtTime(0.2, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.5);
  } catch (err) {
    console.warn('Audio chime playback omitted or blocked by browser policy:', err);
  }
}
