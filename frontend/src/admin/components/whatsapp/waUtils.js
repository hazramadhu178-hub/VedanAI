export const COUNTRIES = [
  { iso: 'IN', name: 'India', dial: '91', flag: '🇮🇳' },
  { iso: 'US', name: 'United States', dial: '1', flag: '🇺🇸' },
  { iso: 'GB', name: 'United Kingdom', dial: '44', flag: '🇬🇧' },
  { iso: 'CA', name: 'Canada', dial: '1', flag: '🇨🇦' },
  { iso: 'AE', name: 'UAE', dial: '971', flag: '🇦🇪' },
  { iso: 'SA', name: 'Saudi Arabia', dial: '966', flag: '🇸🇦' },
  { iso: 'PK', name: 'Pakistan', dial: '92', flag: '🇵🇰' },
  { iso: 'BD', name: 'Bangladesh', dial: '880', flag: '🇧🇩' },
  { iso: 'LK', name: 'Sri Lanka', dial: '94', flag: '🇱🇰' },
  { iso: 'NP', name: 'Nepal', dial: '977', flag: '🇳🇵' },
  { iso: 'NG', name: 'Nigeria', dial: '234', flag: '🇳🇬' },
  { iso: 'KE', name: 'Kenya', dial: '254', flag: '🇰🇪' },
  { iso: 'ZA', name: 'South Africa', dial: '27', flag: '🇿🇦' },
  { iso: 'EG', name: 'Egypt', dial: '20', flag: '🇪🇬' },
  { iso: 'DE', name: 'Germany', dial: '49', flag: '🇩🇪' },
  { iso: 'FR', name: 'France', dial: '33', flag: '🇫🇷' },
  { iso: 'ES', name: 'Spain', dial: '34', flag: '🇪🇸' },
  { iso: 'IT', name: 'Italy', dial: '39', flag: '🇮🇹' },
  { iso: 'BR', name: 'Brazil', dial: '55', flag: '🇧🇷' },
  { iso: 'MX', name: 'Mexico', dial: '52', flag: '🇲🇽' },
  { iso: 'ID', name: 'Indonesia', dial: '62', flag: '🇮🇩' },
  { iso: 'MY', name: 'Malaysia', dial: '60', flag: '🇲🇾' },
  { iso: 'SG', name: 'Singapore', dial: '65', flag: '🇸🇬' },
  { iso: 'PH', name: 'Philippines', dial: '63', flag: '🇵🇭' },
  { iso: 'AU', name: 'Australia', dial: '61', flag: '🇦🇺' },
];
export const guessCountry = () => {
  try {
    const region = (navigator.language || '').split('-')[1]?.toUpperCase();
    const found = COUNTRIES.find((c) => c.iso === region);
    if (found) return found;
  } catch {
    /* ignore */
  }
  return COUNTRIES[0];
};
/**
 * Normalises raw user input into an international digits-only number.
 * - "+44 7700 900123" / "0044..." are treated as already international
 * - otherwise the selected country dial code is prepended (leading 0 trunk prefix removed)
 */
export const normalizePhone = (raw, dial) => {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const hasPlus = trimmed.startsWith('+');
  let digits = trimmed.replace(/\D/g, '');
  if (hasPlus) return digits;
  if (digits.startsWith('00')) return digits.slice(2);
  digits = digits.replace(/^0+/, '');
  if (digits.startsWith(dial) && digits.length > 10) return digits;
  return dial + digits;
};
/** E.164 allows up to 15 digits; realistic minimum is ~8 */
export const isValidPhone = (digits) => /^\d{8,15}$/.test(digits);
export const formatPhone = (digits) => (digits ? `+${digits}` : '');
export const personalize = (text, r) => {
  const full = r?.name?.trim() || 'there';
  const first = full.split(/\s+/)[0];
  return text
    .replace(/\{name\}/gi, full)
    .replace(/\{first_name\}/gi, first)
    .replace(/\{phone\}/gi, r ? formatPhone(r.phone) : '')
    .replace(/\{date\}/gi, new Date().toLocaleDateString());
};
export const buildChatLink = (phone, text, target) => {
  const encoded = encodeURIComponent(text);
  return target === 'web'
    ? `https://web.whatsapp.com/send?phone=${phone}&text=${encoded}`
    : `https://wa.me/${phone}?text=${encoded}`;
};
const escapeHtml = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
/** Renders WhatsApp-style formatting (*bold*, _italic_, ~strike~, ```mono```) as safe HTML. */
export const renderWhatsAppFormatting = (text) => {
  let html = escapeHtml(text);
  html = html.replace(/```([\s\S]+?)```/g, '<code class="font-mono text-[12.5px]">$1</code>');
  html = html.replace(/(^|[\s(])\*(?!\s)([^*\n]+?)\*(?=$|[\s.,!?:;)])/g, '$1<strong>$2</strong>');
  html = html.replace(/(^|[\s(])_(?!\s)([^_\n]+?)_(?=$|[\s.,!?:;)])/g, '$1<em>$2</em>');
  html = html.replace(/(^|[\s(])~(?!\s)([^~\n]+?)~(?=$|[\s.,!?:;)])/g, '$1<s>$2</s>');
  html = html.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-[#027eb5] underline break-all">$1</a>'
  );
  return html.replace(/\n/g, '<br/>');
};
export const MESSAGE_TEMPLATES = [
  {
    id: 'greeting',
    label: '👋 Greeting',
    text: 'Hi {first_name}! 👋\n\nHope you are doing well. Just wanted to say hello from the *Architect* team.',
  },
  {
    id: 'meeting',
    label: '📅 Meeting reminder',
    text: 'Hello {name},\n\nThis is a friendly reminder about our meeting *today at 3:00 PM*.\nPlease let us know if you need to reschedule.\n\nThanks!',
  },
  {
    id: 'payment',
    label: '💳 Payment reminder',
    text: 'Dear {name},\n\nYour invoice *#INV-2048* is due on {date}.\nYou can pay securely here: https://example.com/pay\n\n_Please ignore this message if already paid._',
  },
  {
    id: 'shipped',
    label: '📦 Order shipped',
    text: 'Great news {first_name}! 🎉\n\nYour order has been *shipped* and is on its way.\nTracking ID: ```TRK-55821```\n\nThank you for shopping with us!',
  },
  {
    id: 'offer',
    label: '🏷️ Special offer',
    text: 'Hi {first_name} 🌟\n\nEnjoy *20% OFF* on all plans this week only!\nUse code: ```ARCH20```\n\n~Regular price~ — limited time offer.',
  },
];
export const QUICK_EMOJIS = [
  '😀',
  '😂',
  '😊',
  '😍',
  '🙏',
  '👍',
  '👋',
  '🎉',
  '🔥',
  '❤️',
  '✅',
  '⭐',
  '📅',
  '📦',
  '💳',
  '📞',
  '⏰',
  '🚀',
  '💼',
  '📍',
];
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
