import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bold,
  Italic,
  Strikethrough,
  Code,
  Smile,
  Send,
  Users,
  User,
  ClipboardList,
  Plus,
  Trash2,
  Search,
  Copy,
  ExternalLink,
  KeyRound,
  Zap,
  AlertTriangle,
  CheckCheck,
  Check,
  X,
  Loader2,
  History,
  RotateCcw,
  Eye,
  EyeOff,
  Info,
  Mic,
  Phone,
  Video,
  MoreVertical,
  SkipForward,
} from 'lucide-react';
import {
  COUNTRIES,
  guessCountry,
  normalizePhone,
  isValidPhone,
  formatPhone,
  personalize,
  buildChatLink,
  renderWhatsAppFormatting,
  MESSAGE_TEMPLATES,
  QUICK_EMOJIS,
  uid,
  sleep,
} from './waUtils';
import { WhatsAppIcon } from '../Icons';
/* --------------------------- Storage --------------------------- */
const LS_CONTACTS = 'wa-contacts';
const LS_HISTORY = 'wa-history';
const LS_CLOUD = 'wa-cloud-config';
const SEED_CONTACTS = [
  { id: 'c1', name: 'Ella-Rose Henry', phone: '15550102001' },
  { id: 'c2', name: 'Ruben Tillman', phone: '15550102002' },
  { id: 'c3', name: 'Vinnie Wagstaff', phone: '15550102003' },
  { id: 'c4', name: 'Alina Mclourd', phone: '15550102004' },
];
const DEFAULT_CLOUD = {
  phoneNumberId: '',
  token: '',
  version: 'v23.0',
  msgType: 'text',
  templateName: 'hello_world',
  templateLang: 'en_US',
};
const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};
/* --------------------------- Helpers --------------------------- */
const AVATAR_COLORS = ['#25d366', '#34b7f1', '#f7b924', '#d92550', '#683f76', '#3f6ad8', '#128c7e'];
const avatarColor = (seed) =>
  AVATAR_COLORS[[...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || '#';
const parseBulk = (text, dial) => {
  const valid = [];
  const invalid = [];
  const seen = new Set();
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((line) => {
      const parts = line
        .split(/[,;\t|]/)
        .map((p) => p.trim())
        .filter(Boolean);
      const phonePart = parts.find((p) => p.replace(/\D/g, '').length >= 7);
      const namePart = parts.find((p) => p !== phonePart) ?? '';
      const phone = phonePart ? normalizePhone(phonePart, dial) : '';
      if (!isValidPhone(phone)) {
        invalid.push(line);
        return;
      }
      if (seen.has(phone)) return;
      seen.add(phone);
      valid.push({ id: uid(), name: namePart, phone });
    });
  return { valid, invalid };
};
async function sendViaCloudApi(cfg, to, body) {
  const url = `https://graph.facebook.com/${cfg.version.trim()}/${cfg.phoneNumberId.trim()}/messages`;
  const payload =
    cfg.msgType === 'template'
      ? {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: `+${to}`,
          type: 'template',
          template: { name: cfg.templateName.trim(), language: { code: cfg.templateLang.trim() } },
        }
      : {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: `+${to}`,
          type: 'text',
          text: { preview_url: true, body },
        };
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.token.trim()}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data?.messages?.[0]?.id || 'accepted';
}
/* ============================ Component ============================ */
export const WhatsAppSender = ({ onBack, onShowToast, embedded = false }) => {
  // Method
  const [method, setMethod] = useState('click');
  const [openTarget, setOpenTarget] = useState('app');
  // Cloud config
  const [cloud, setCloud] = useState(() => ({
    ...DEFAULT_CLOUD,
    ...load(LS_CLOUD, {}),
  }));
  const [rememberCloud, setRememberCloud] = useState(() => !!localStorage.getItem(LS_CLOUD));
  const [showToken, setShowToken] = useState(false);
  // Recipients
  const [tab, setTab] = useState('single');
  const [country, setCountry] = useState(() => guessCountry());
  const [singleNumber, setSingleNumber] = useState('');
  const [singleName, setSingleName] = useState('');
  const [contacts, setContacts] = useState(() => load(LS_CONTACTS, SEED_CONTACTS));
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [contactSearch, setContactSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [bulkText, setBulkText] = useState('');
  // Message
  const [message, setMessage] = useState(MESSAGE_TEMPLATES[0].text);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const textareaRef = useRef(null);
  // Sending
  const [history, setHistory] = useState(() => load(LS_HISTORY, []));
  const [queue, setQueue] = useState(null);
  const cancelRef = useRef(false);
  const [error, setError] = useState('');
  /* ---------- persistence ---------- */
  useEffect(() => save(LS_CONTACTS, contacts), [contacts]);
  useEffect(() => save(LS_HISTORY, history.slice(0, 60)), [history]);
  useEffect(() => {
    if (rememberCloud) save(LS_CLOUD, cloud);
    else {
      try {
        localStorage.removeItem(LS_CLOUD);
      } catch {
        /* ignore */
      }
    }
  }, [cloud, rememberCloud]);
  /* ---------- derived recipients ---------- */
  const singlePhone = normalizePhone(singleNumber, country.dial);
  const singleValid = isValidPhone(singlePhone);
  const bulk = useMemo(() => parseBulk(bulkText, country.dial), [bulkText, country.dial]);
  const recipients = useMemo(() => {
    if (tab === 'single') {
      return singleValid ? [{ id: 'single', name: singleName.trim(), phone: singlePhone }] : [];
    }
    if (tab === 'contacts') return contacts.filter((c) => selectedIds.has(c.id));
    return bulk.valid;
  }, [tab, singleValid, singleName, singlePhone, contacts, selectedIds, bulk.valid]);
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.phone.includes(contactSearch.replace(/\D/g, ''))
  );
  const previewRecipient = recipients[0] ?? { id: 'preview', name: 'Alex Johnson', phone: '' };
  const previewName = previewRecipient.name || formatPhone(previewRecipient.phone) || 'Alex Johnson';
  const isTemplateMode = method === 'cloud' && cloud.msgType === 'template';
  const previewText = personalize(message, previewRecipient);
  const charCount = previewText.length;
  const overLimit = method === 'cloud' && !isTemplateMode && charCount > 4096;
  /* ---------- composer helpers ---------- */
  const wrapSelection = (marker, closing = marker) => {
    const el = textareaRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = message.slice(s, e) || 'text';
    const next = message.slice(0, s) + marker + selected + closing + message.slice(e);
    setMessage(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + marker.length, s + marker.length + selected.length);
    });
  };
  const insertAtCursor = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      setMessage((m) => m + snippet);
      return;
    }
    const { selectionStart: s, selectionEnd: e } = el;
    const next = message.slice(0, s) + snippet + message.slice(e);
    setMessage(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + snippet.length, s + snippet.length);
    });
  };
  /* ---------- contacts ---------- */
  const addContact = () => {
    const phone = normalizePhone(newPhone, country.dial);
    if (!newName.trim()) return onShowToast('Missing name', 'Please enter a contact name.');
    if (!isValidPhone(phone)) return onShowToast('Invalid number', 'Please enter a valid phone number.');
    if (contacts.some((c) => c.phone === phone))
      return onShowToast('Duplicate', 'A contact with this number already exists.');
    const c = { id: uid(), name: newName.trim(), phone };
    setContacts((prev) => [c, ...prev]);
    setSelectedIds((prev) => new Set(prev).add(c.id));
    setNewName('');
    setNewPhone('');
  };
  const removeContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    setSelectedIds((prev) => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  };
  const toggleSelected = (id) =>
    setSelectedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const allFilteredSelected =
    filteredContacts.length > 0 && filteredContacts.every((c) => selectedIds.has(c.id));
  const toggleSelectAll = () =>
    setSelectedIds((prev) => {
      const n = new Set(prev);
      if (allFilteredSelected) filteredContacts.forEach((c) => n.delete(c.id));
      else filteredContacts.forEach((c) => n.add(c.id));
      return n;
    });
  /* ---------- history ---------- */
  const logHistory = (r, status, text, detail) =>
    setHistory((prev) => [
      {
        id: uid(),
        name: r.name,
        phone: r.phone,
        method,
        status,
        time: Date.now(),
        text,
        detail,
      },
      ...prev,
    ]);
  /* ---------- sending ---------- */
  const openChat = (r) => {
    const text = personalize(message, r);
    window.open(buildChatLink(r.phone, text, openTarget), '_blank', 'noopener,noreferrer');
    logHistory(r, 'opened', text);
  };
  const validateBeforeSend = () => {
    if (recipients.length === 0) {
      if (tab === 'single') return 'Enter a valid WhatsApp number (with country code).';
      if (tab === 'contacts') return 'Select at least one contact.';
      return 'Paste at least one valid phone number.';
    }
    if (!isTemplateMode && !message.trim()) return 'Message cannot be empty.';
    if (overLimit) return 'Message exceeds the 4096 character limit of the Cloud API.';
    if (method === 'cloud') {
      if (!/^\d{6,}$/.test(cloud.phoneNumberId.trim())) return 'Enter a valid Phone Number ID.';
      if (!cloud.token.trim()) return 'Enter your Cloud API access token.';
      if (!/^v\d+\.\d+$/.test(cloud.version.trim())) return 'API version must look like v23.0.';
      if (isTemplateMode && (!cloud.templateName.trim() || !cloud.templateLang.trim()))
        return 'Enter a template name and language code.';
    }
    return '';
  };
  const runCloudQueue = async (items) => {
    cancelRef.current = false;
    let sent = 0;
    let failed = 0;
    for (let i = 0; i < items.length; i++) {
      if (cancelRef.current) break;
      const r = items[i].r;
      const text = personalize(message, r);
      setQueue((q) =>
        q
          ? { ...q, index: i, items: q.items.map((it, k) => (k === i ? { ...it, status: 'sending' } : it)) }
          : q
      );
      try {
        const id = await sendViaCloudApi(cloud, r.phone, text);
        sent++;
        logHistory(r, 'sent', isTemplateMode ? `[template] ${cloud.templateName}` : text, id);
        setQueue((q) =>
          q
            ? { ...q, items: q.items.map((it, k) => (k === i ? { ...it, status: 'sent', detail: id } : it)) }
            : q
        );
      } catch (err) {
        failed++;
        const msg =
          err instanceof TypeError ? 'Network/CORS error — check your connection or token.' : err.message;
        logHistory(r, 'failed', text, msg);
        setQueue((q) =>
          q
            ? {
                ...q,
                items: q.items.map((it, k) => (k === i ? { ...it, status: 'failed', detail: msg } : it)),
              }
            : q
        );
      }
      await sleep(350); // stay well under rate limits
    }
    setQueue((q) => (q ? { ...q, running: false, index: q.items.length } : q));
    onShowToast('Cloud API finished', `${sent} accepted, ${failed} failed.`);
  };
  const handleSend = () => {
    const err = validateBeforeSend();
    setError(err);
    if (err) return;
    if (method === 'click' && recipients.length === 1) {
      openChat(recipients[0]);
      onShowToast(
        'WhatsApp opened',
        `Chat with ${recipients[0].name || formatPhone(recipients[0].phone)} opened. Tap send in WhatsApp.`
      );
      return;
    }
    const items = recipients.map((r) => ({ r, status: 'pending' }));
    setQueue({ mode: method, items, index: 0, running: method === 'cloud' });
    if (method === 'cloud') void runCloudQueue(items);
  };
  const queueOpenNext = () => {
    if (!queue) return;
    const item = queue.items[queue.index];
    if (!item) return;
    openChat(item.r);
    setQueue({
      ...queue,
      index: queue.index + 1,
      items: queue.items.map((it, k) => (k === queue.index ? { ...it, status: 'opened' } : it)),
    });
  };
  const queueSkip = () => {
    if (!queue) return;
    setQueue({
      ...queue,
      index: queue.index + 1,
      items: queue.items.map((it, k) => (k === queue.index ? { ...it, status: 'skipped' } : it)),
    });
  };
  const closeQueue = () => {
    cancelRef.current = true;
    setQueue(null);
  };
  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Copied', `${label} copied to clipboard.`);
    } catch {
      onShowToast('Copy failed', 'Clipboard access is not available.');
    }
  };
  const curlSnippet = `curl -X POST 'https://graph.facebook.com/${cloud.version || 'v23.0'}/${cloud.phoneNumberId || '<PHONE_NUMBER_ID>'}/messages' \\
  -H 'Authorization: Bearer <ACCESS_TOKEN>' \\
  -H 'Content-Type: application/json' \\
  -d '${JSON.stringify(
    isTemplateMode
      ? {
          messaging_product: 'whatsapp',
          to: `+${previewRecipient.phone || '<RECIPIENT>'}`,
          type: 'template',
          template: { name: cloud.templateName, language: { code: cloud.templateLang } },
        }
      : {
          messaging_product: 'whatsapp',
          to: `+${previewRecipient.phone || '<RECIPIENT>'}`,
          type: 'text',
          text: { body: previewText },
        }
  ).replace(/'/g, "'\\''")}'`;
  const stats = {
    total: history.length,
    sent: history.filter((h) => h.status !== 'failed').length,
    failed: history.filter((h) => h.status === 'failed').length,
  };
  /* ---------- small UI pieces ---------- */
  const inputCls =
    'w-full h-[38px] px-3 rounded-[4px] border border-[#ced4da] text-[13px] text-[#495057] placeholder-[#adb5bd] outline-none focus:border-[#25d366] focus:ring-2 focus:ring-[#25d366]/15 bg-white';
  const CardHeader = ({ step, title, right }) => (
    <div className="h-[54px] px-5 border-b border-[rgba(26,54,126,0.11)] flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.02em] text-[#495057]">
        <span className="w-6 h-6 rounded-full bg-[#25d366] text-white text-[11.5px] flex items-center justify-center">
          {step}
        </span>
        {title}
      </h2>
      {right}
    </div>
  );
  /* ============================ Render ============================ */
  return (
    <div>
      {!embedded && (
        <div className="bg-white/55 px-6 sm:px-7 py-[22px] flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-black/[0.025]">
          <div className="flex items-center">
            <div className="w-[56px] h-[56px] rounded-[4px] bg-white architect-card-shadow flex items-center justify-center shrink-0 text-[#25d366]">
              <WhatsAppIcon className="w-[30px] h-[30px]" />
            </div>
            <div className="ml-5">
              <h1 className="text-[19.5px] font-normal text-[#495057] leading-[1.25]">
                WhatsApp Message Sender
              </h1>
              <p className="text-[13px] text-[#868e96] mt-0.5 leading-snug">
                Compose personalised WhatsApp messages and send them to one or many contacts.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="hidden sm:flex items-center gap-2 mr-2">
              <span className="px-2.5 py-1 rounded-full bg-white architect-card-shadow text-[11.5px] text-[#495057]">
                <b>{stats.total}</b> total
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#e6f9ee] text-[11.5px] text-[#1a9e53]">
                <b>{stats.sent}</b> delivered/opened
              </span>
              {stats.failed > 0 && (
                <span className="px-2.5 py-1 rounded-full bg-[#fdecef] text-[11.5px] text-[#d92550]">
                  <b>{stats.failed}</b> failed
                </span>
              )}
            </div>
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 h-[31px] px-3.5 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium shadow-xs transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>
            )}
          </div>
        </div>
      )}

      <div className="p-6 sm:p-7 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
        {/* ======================= LEFT COLUMN ======================= */}
        <div className="space-y-6 min-w-0">
          {/* ---------- 1. Method ---------- */}
          <div className="bg-white rounded-[4px] architect-card-shadow">
            <CardHeader step={1} title="Sending Method" />
            <div className="p-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'click',
                    icon: <ExternalLink className="w-4 h-4" />,
                    title: 'Click-to-Chat',
                    badge: 'Free · No setup',
                    desc: 'Opens WhatsApp with your message pre-filled. You tap send.',
                  },
                  {
                    id: 'cloud',
                    icon: <Zap className="w-4 h-4" />,
                    title: 'WhatsApp Cloud API',
                    badge: 'Automatic',
                    desc: 'Sends directly via Meta Business API using your access token.',
                  },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMethod(m.id);
                      setError('');
                    }}
                    className={`text-left p-4 rounded-[6px] border-2 transition-all cursor-pointer ${
                      method === m.id
                        ? 'border-[#25d366] bg-[#f0fdf4]'
                        : 'border-[#e9ecef] hover:border-[#c7ecd6]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex items-center gap-2 text-[13.5px] font-bold ${method === m.id ? 'text-[#128c7e]' : 'text-[#495057]'}`}
                      >
                        {m.icon} {m.title}
                      </span>
                      <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#e9ecef] text-[#6c757d]">
                        {m.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-[#868e96] leading-snug">{m.desc}</p>
                  </button>
                ))}
              </div>

              {method === 'click' && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <span className="text-[12.5px] font-semibold text-[#495057]">Open in:</span>
                  <div className="inline-flex rounded-[4px] border border-[#dee2e6] overflow-hidden">
                    {[
                      { id: 'app', label: 'WhatsApp App (wa.me)' },
                      { id: 'web', label: 'WhatsApp Web' },
                    ].map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setOpenTarget(o.id)}
                        className={`px-3.5 py-1.5 text-[12.5px] transition-colors cursor-pointer ${
                          openTarget === o.id
                            ? 'bg-[#25d366] text-white font-semibold'
                            : 'bg-white text-[#495057] hover:bg-[#f8f9fa]'
                        }`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {method === 'cloud' && (
                <div className="space-y-4">
                  <div className="flex gap-2.5 p-3 rounded-[4px] bg-[#fff8e6] border border-[#fde7a9] text-[12.5px] text-[#8a6100]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="leading-snug">
                      Your token is used directly from this browser. Use it for testing only — in production,
                      call the API from a secure backend. Free-form text only reaches users who messaged you
                      in the last <b>24 hours</b>; otherwise use an approved <b>template</b>.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-[1fr_1fr_110px] gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                        Phone Number ID
                      </label>
                      <input
                        value={cloud.phoneNumberId}
                        onChange={(e) => setCloud({ ...cloud, phoneNumberId: e.target.value })}
                        placeholder="106540352242922"
                        inputMode="numeric"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                        Access Token
                      </label>
                      <div className="relative">
                        <KeyRound className="w-3.5 h-3.5 text-[#adb5bd] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showToken ? 'text' : 'password'}
                          value={cloud.token}
                          onChange={(e) => setCloud({ ...cloud, token: e.target.value })}
                          placeholder="EAAG..."
                          autoComplete="off"
                          className={`${inputCls} pl-8 pr-9`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowToken((v) => !v)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#adb5bd] hover:text-[#495057] cursor-pointer"
                          aria-label="Toggle token visibility"
                        >
                          {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                        API Version
                      </label>
                      <input
                        value={cloud.version}
                        onChange={(e) => setCloud({ ...cloud, version: e.target.value })}
                        placeholder="v23.0"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-end gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                        Message type
                      </label>
                      <div className="inline-flex rounded-[4px] border border-[#dee2e6] overflow-hidden">
                        {['text', 'template'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setCloud({ ...cloud, msgType: t })}
                            className={`px-3.5 py-[7px] text-[12.5px] capitalize cursor-pointer ${
                              cloud.msgType === t
                                ? 'bg-[#25d366] text-white font-semibold'
                                : 'bg-white text-[#495057] hover:bg-[#f8f9fa]'
                            }`}
                          >
                            {t === 'text' ? 'Text message' : 'Approved template'}
                          </button>
                        ))}
                      </div>
                    </div>
                    {isTemplateMode && (
                      <>
                        <div className="flex-1 min-w-[150px]">
                          <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                            Template name
                          </label>
                          <input
                            value={cloud.templateName}
                            onChange={(e) => setCloud({ ...cloud, templateName: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                        <div className="w-[110px]">
                          <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                            Language
                          </label>
                          <input
                            value={cloud.templateLang}
                            onChange={(e) => setCloud({ ...cloud, templateLang: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-[12.5px] text-[#495057] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberCloud}
                        onChange={(e) => setRememberCloud(e.target.checked)}
                        className="w-4 h-4 accent-[#25d366]"
                      />
                      Remember credentials on this device
                    </label>
                    <button
                      type="button"
                      onClick={() => copyText(curlSnippet, 'cURL request')}
                      className="inline-flex items-center gap-1.5 text-[12.5px] text-[#3f6ad8] hover:underline cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy as cURL
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ---------- 2. Recipients ---------- */}
          <div className="bg-white rounded-[4px] architect-card-shadow">
            <CardHeader
              step={2}
              title="Recipients"
              right={
                <span className="text-[12px] font-semibold text-[#128c7e] bg-[#e6f9ee] px-2.5 py-1 rounded-full">
                  {recipients.length} selected
                </span>
              }
            />
            <div className="px-5 pt-3 border-b border-[#f1f3f5] flex gap-5">
              {[
                { id: 'single', label: 'Single number', icon: <User className="w-3.5 h-3.5" /> },
                { id: 'contacts', label: 'Contacts', icon: <Users className="w-3.5 h-3.5" /> },
                { id: 'bulk', label: 'Bulk paste', icon: <ClipboardList className="w-3.5 h-3.5" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    setError('');
                  }}
                  className={`relative pb-2.5 flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer ${tab === t.id ? 'text-[#128c7e]' : 'text-[#6c757d] hover:text-[#128c7e]'}`}
                >
                  {t.icon} {t.label}
                  {tab === t.id && (
                    <span className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] bg-[#25d366] rounded-t" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-5">
              {/* Country selector shared by all tabs */}
              <div className="mb-4 flex flex-wrap items-center gap-2 text-[12.5px] text-[#6c757d]">
                <span>Default country code:</span>
                <select
                  value={country.iso}
                  onChange={(e) =>
                    setCountry(COUNTRIES.find((c) => c.iso === e.target.value) ?? COUNTRIES[0])
                  }
                  className="h-[30px] px-2 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] bg-white outline-none focus:border-[#25d366] cursor-pointer"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {c.flag} {c.name} (+{c.dial})
                    </option>
                  ))}
                </select>
                <span className="text-[11.5px] text-[#adb5bd]">Numbers starting with + are used as-is.</span>
              </div>

              {tab === 'single' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                      WhatsApp number
                    </label>
                    <div className="flex">
                      <span className="h-[38px] px-3 flex items-center gap-1 rounded-l-[4px] border border-r-0 border-[#ced4da] bg-[#f8f9fa] text-[13px] text-[#495057]">
                        {country.flag} +{country.dial}
                      </span>
                      <input
                        value={singleNumber}
                        onChange={(e) => setSingleNumber(e.target.value)}
                        placeholder="98765 43210"
                        inputMode="tel"
                        className={`${inputCls} rounded-l-none`}
                      />
                    </div>
                    {singleNumber && (
                      <p
                        className={`mt-1 text-[11.5px] ${singleValid ? 'text-[#1a9e53]' : 'text-[#d92550]'}`}
                      >
                        {singleValid ? `Will send to ${formatPhone(singlePhone)}` : 'Invalid phone number'}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                      Name <span className="font-normal text-[#adb5bd]">(optional, for {'{name}'})</span>
                    </label>
                    <input
                      value={singleName}
                      onChange={(e) => setSingleName(e.target.value)}
                      placeholder="Alex Johnson"
                      className={inputCls}
                    />
                  </div>
                  {method === 'click' && singleValid && (
                    <div className="sm:col-span-2">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            buildChatLink(singlePhone, personalize(message, recipients[0]), openTarget),
                            'Chat link'
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#3f6ad8] hover:underline cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy shareable chat link
                      </button>
                    </div>
                  )}
                </div>
              )}

              {tab === 'contacts' && (
                <div>
                  <div className="flex flex-col sm:flex-row gap-2 mb-3">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-[#adb5bd] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={contactSearch}
                        onChange={(e) => setContactSearch(e.target.value)}
                        placeholder="Search contacts..."
                        className={`${inputCls} pl-8`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      className="h-[38px] px-3.5 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] hover:bg-[#f8f9fa] cursor-pointer whitespace-nowrap"
                    >
                      {allFilteredSelected ? 'Deselect all' : 'Select all'}
                    </button>
                  </div>

                  <div className="max-h-[250px] overflow-y-auto architect-scroll border border-[#f1f3f5] rounded-[4px] divide-y divide-[#f1f3f5]">
                    {filteredContacts.length === 0 && (
                      <div className="p-6 text-center text-[12.5px] text-[#adb5bd]">No contacts found.</div>
                    )}
                    {filteredContacts.map((c) => (
                      <label
                        key={c.id}
                        className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${selectedIds.has(c.id) ? 'bg-[#f0fdf4]' : 'hover:bg-[#f8f9fa]'}`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedIds.has(c.id)}
                          onChange={() => toggleSelected(c.id)}
                          className="w-4 h-4 accent-[#25d366] cursor-pointer"
                        />
                        <span
                          className="w-8 h-8 rounded-full text-white text-[11.5px] font-bold flex items-center justify-center shrink-0"
                          style={{ backgroundColor: avatarColor(c.name) }}
                        >
                          {initials(c.name)}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[13px] font-semibold text-[#495057] truncate">
                            {c.name}
                          </span>
                          <span className="block text-[11.5px] text-[#868e96]">{formatPhone(c.phone)}</span>
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            removeContact(c.id);
                          }}
                          className="p-1.5 rounded text-[#ced4da] hover:text-[#d92550] hover:bg-[#fdecef] cursor-pointer"
                          aria-label={`Remove ${c.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </label>
                    ))}
                  </div>

                  <div className="mt-3 grid sm:grid-cols-[1fr_1fr_auto] gap-2">
                    <input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="New contact name"
                      className={inputCls}
                    />
                    <input
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addContact()}
                      placeholder={`Phone (+${country.dial} default)`}
                      inputMode="tel"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={addContact}
                      className="h-[38px] px-4 rounded-[4px] bg-[#25d366] hover:bg-[#1fb757] text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              )}

              {tab === 'bulk' && (
                <div>
                  <label className="block text-[12px] font-semibold text-[#495057] mb-1">
                    One recipient per line —{' '}
                    <span className="font-normal">“Name, number” or just a number</span>
                  </label>
                  <textarea
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    rows={6}
                    placeholder={'Alex Johnson, +44 7700 900123\nPriya Sharma, 98765 43210\n+1 415 555 0132'}
                    className="w-full px-3 py-2 rounded-[4px] border border-[#ced4da] text-[13px] font-mono text-[#495057] placeholder-[#adb5bd] outline-none focus:border-[#25d366] focus:ring-2 focus:ring-[#25d366]/15 resize-y"
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="px-2 py-0.5 rounded bg-[#e6f9ee] text-[#1a9e53] font-semibold">
                      {bulk.valid.length} valid
                    </span>
                    {bulk.invalid.length > 0 && (
                      <span
                        className="px-2 py-0.5 rounded bg-[#fdecef] text-[#d92550] font-semibold"
                        title={bulk.invalid.join('\n')}
                      >
                        {bulk.invalid.length} invalid
                      </span>
                    )}
                    {bulk.valid.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const existing = new Set(contacts.map((c) => c.phone));
                          const fresh = bulk.valid
                            .filter((r) => !existing.has(r.phone))
                            .map((r) => ({ ...r, name: r.name || formatPhone(r.phone) }));
                          setContacts((prev) => [...fresh, ...prev]);
                          onShowToast('Contacts saved', `${fresh.length} new contact(s) added.`);
                        }}
                        className="ml-auto text-[#3f6ad8] hover:underline cursor-pointer"
                      >
                        Save to contacts
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ---------- 3. Message ---------- */}
          <div className="bg-white rounded-[4px] architect-card-shadow">
            <CardHeader
              step={3}
              title="Message"
              right={
                <span
                  className={`text-[12px] ${overLimit ? 'text-[#d92550] font-semibold' : 'text-[#adb5bd]'}`}
                >
                  {charCount}
                  {method === 'cloud' && !isTemplateMode ? ' / 4096' : ''} chars
                </span>
              }
            />
            <div className="p-5">
              {isTemplateMode ? (
                <div className="flex gap-2.5 p-3 rounded-[4px] bg-[#e0f3ff] text-[12.5px] text-[#284794]">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Template mode sends the pre-approved template <b>{cloud.templateName || '—'}</b> (
                    {cloud.templateLang}). Its content is defined in WhatsApp Manager, so the text editor is
                    disabled.
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {MESSAGE_TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setMessage(t.text)}
                        className="px-2.5 py-1 rounded-full border border-[#e9ecef] text-[12px] text-[#495057] hover:border-[#25d366] hover:bg-[#f0fdf4] transition-colors cursor-pointer"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-[4px] border border-[#ced4da] focus-within:border-[#25d366] focus-within:ring-2 focus-within:ring-[#25d366]/15">
                    {/* Toolbar */}
                    <div className="relative flex flex-wrap items-center gap-0.5 px-2 py-1.5 border-b border-[#f1f3f5] bg-[#f8f9fa] rounded-t-[4px]">
                      {[
                        {
                          icon: <Bold className="w-3.5 h-3.5" />,
                          title: 'Bold',
                          fn: () => wrapSelection('*'),
                        },
                        {
                          icon: <Italic className="w-3.5 h-3.5" />,
                          title: 'Italic',
                          fn: () => wrapSelection('_'),
                        },
                        {
                          icon: <Strikethrough className="w-3.5 h-3.5" />,
                          title: 'Strikethrough',
                          fn: () => wrapSelection('~'),
                        },
                        {
                          icon: <Code className="w-3.5 h-3.5" />,
                          title: 'Monospace',
                          fn: () => wrapSelection('```'),
                        },
                      ].map((b) => (
                        <button
                          key={b.title}
                          type="button"
                          title={b.title}
                          onClick={b.fn}
                          className="w-7 h-7 rounded flex items-center justify-center text-[#495057] hover:bg-white hover:text-[#128c7e] cursor-pointer"
                        >
                          {b.icon}
                        </button>
                      ))}
                      <span className="w-px h-4 bg-[#dee2e6] mx-1" />
                      <button
                        type="button"
                        title="Emoji"
                        onClick={() => setEmojiOpen((v) => !v)}
                        className={`w-7 h-7 rounded flex items-center justify-center hover:bg-white hover:text-[#128c7e] cursor-pointer ${emojiOpen ? 'bg-white text-[#128c7e]' : 'text-[#495057]'}`}
                      >
                        <Smile className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-px h-4 bg-[#dee2e6] mx-1" />
                      {['{name}', '{first_name}', '{date}'].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => insertAtCursor(v)}
                          className="px-2 h-6 rounded text-[11.5px] font-mono text-[#128c7e] bg-[#e6f9ee] hover:bg-[#d3f5e0] mx-0.5 cursor-pointer"
                        >
                          {v}
                        </button>
                      ))}

                      {emojiOpen && (
                        <div className="absolute left-2 top-10 z-20 p-2 bg-white rounded-[6px] architect-card-shadow border border-[#e9ecef] grid grid-cols-10 gap-0.5">
                          {QUICK_EMOJIS.map((em) => (
                            <button
                              key={em}
                              type="button"
                              onClick={() => {
                                insertAtCursor(em);
                                setEmojiOpen(false);
                              }}
                              className="w-7 h-7 rounded hover:bg-[#f1f4f6] text-[16px] cursor-pointer"
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <textarea
                      ref={textareaRef}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={8}
                      placeholder="Type your message..."
                      className="w-full px-3.5 py-3 text-[13.5px] leading-relaxed text-[#495057] placeholder-[#adb5bd] outline-none resize-y rounded-b-[4px]"
                    />
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#adb5bd]">
                    Formatting: *bold* · _italic_ · ~strike~ · ```mono```. Placeholders are replaced for each
                    recipient.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* ---------- Send bar ---------- */}
          <div className="bg-white rounded-[4px] architect-card-shadow p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold text-[#495057]">
                {recipients.length === 0
                  ? 'No recipients yet'
                  : `Ready to send to ${recipients.length} recipient${recipients.length > 1 ? 's' : ''}`}
              </div>
              <div className="text-[12px] text-[#868e96] mt-0.5">
                via{' '}
                {method === 'click'
                  ? `Click-to-Chat (${openTarget === 'web' ? 'WhatsApp Web' : 'wa.me'})`
                  : 'WhatsApp Cloud API'}
                {method === 'click' && recipients.length > 1 && ' · chats open one at a time'}
              </div>
              {error && (
                <div className="mt-2 flex items-center gap-1.5 text-[12.5px] text-[#d92550]">
                  <AlertTriangle className="w-3.5 h-3.5" /> {error}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleSend}
              disabled={!!queue?.running}
              className="h-[44px] px-6 rounded-[4px] bg-[#25d366] hover:bg-[#1fb757] disabled:opacity-70 text-white text-[14px] font-semibold shadow-[0_4px_14px_rgba(37,211,102,0.4)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {method === 'click' ? 'Open in WhatsApp' : 'Send Messages'}
            </button>
          </div>
        </div>

        {/* ======================= RIGHT COLUMN ======================= */}
        <div className="space-y-6 xl:sticky xl:top-[80px]">
          {/* Phone preview */}
          <div className="mx-auto w-[300px] rounded-[40px] bg-[#111b21] p-[10px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)]">
            <div className="rounded-[31px] overflow-hidden bg-[#efeae2] h-[560px] flex flex-col">
              {/* Status bar */}
              <div className="bg-[#008069] text-white text-[10.5px] px-5 pt-2 pb-1 flex justify-between">
                <span>9:41</span>
                <span className="w-16 h-4 rounded-full bg-[#111b21] -mt-1" />
                <span>100%</span>
              </div>
              {/* Chat header */}
              <div className="bg-[#008069] text-white px-3 pb-2.5 pt-1 flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span
                  className="w-8 h-8 rounded-full text-[11px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: avatarColor(previewName) }}
                >
                  {initials(previewName)}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold truncate">{previewName}</div>
                  <div className="text-[10.5px] text-white/80">online</div>
                </div>
                <Video className="w-4 h-4" />
                <Phone className="w-3.5 h-3.5 ml-2" />
                <MoreVertical className="w-4 h-4 ml-1" />
              </div>
              {/* Chat body */}
              <div
                className="flex-1 overflow-y-auto architect-scroll px-3 py-3"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)',
                  backgroundSize: '18px 18px, 11px 11px',
                  backgroundPosition: '0 0, 5px 7px',
                }}
              >
                <div className="flex justify-center mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/90 text-[10.5px] text-[#54656f] shadow-xs">
                    TODAY
                  </span>
                </div>
                <div className="flex justify-center mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-[#fff5c4] text-[10px] text-[#54656f] text-center leading-snug max-w-[230px] shadow-xs">
                    🔒 Messages are end-to-end encrypted.
                  </span>
                </div>
                <div className="flex justify-end">
                  <div className="relative max-w-[88%] bg-[#d9fdd3] rounded-[8px] rounded-tr-none px-2.5 pt-1.5 pb-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                    <span
                      className="absolute -right-[7px] top-0 w-0 h-0 border-t-[8px] border-t-[#d9fdd3] border-r-[8px] border-r-transparent"
                      aria-hidden
                    />
                    {isTemplateMode ? (
                      <div className="text-[12.5px] text-[#111b21]">
                        <div className="text-[10.5px] uppercase tracking-wide text-[#128c7e] font-semibold mb-0.5">
                          Template
                        </div>
                        {cloud.templateName === 'hello_world'
                          ? 'Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification from the Cloud API, hosted by Meta.'
                          : `Approved template “${cloud.templateName}”`}
                      </div>
                    ) : previewText.trim() ? (
                      <div
                        className="text-[12.5px] leading-[1.45] text-[#111b21] break-words"
                        dangerouslySetInnerHTML={{ __html: renderWhatsAppFormatting(previewText) }}
                      />
                    ) : (
                      <div className="text-[12.5px] text-[#8696a0] italic">Your message preview…</div>
                    )}
                    <div className="flex items-center justify-end gap-1 mt-0.5 text-[9.5px] text-[#667781]">
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Input bar */}
              <div className="px-2 py-2 flex items-center gap-1.5 bg-[#f0f2f5]">
                <div className="flex-1 h-9 rounded-full bg-white flex items-center px-3 gap-2 text-[#8696a0] text-[12px]">
                  <Smile className="w-4 h-4" /> Message
                </div>
                <span className="w-9 h-9 rounded-full bg-[#00a884] text-white flex items-center justify-center">
                  <Mic className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-white rounded-[4px] architect-card-shadow">
            <div className="h-[50px] px-4 border-b border-[rgba(26,54,126,0.11)] flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-[12.5px] font-bold uppercase text-[#495057]">
                <History className="w-4 h-4 text-[#25d366]" /> Recent activity
              </h3>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="text-[11.5px] text-[#adb5bd] hover:text-[#d92550] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="max-h-[300px] overflow-y-auto architect-scroll divide-y divide-[#f1f3f5]">
              {history.length === 0 ? (
                <div className="p-6 text-center text-[12.5px] text-[#adb5bd]">No messages sent yet.</div>
              ) : (
                history.slice(0, 20).map((h) => (
                  <div key={h.id} className="px-4 py-2.5 flex items-start gap-2.5">
                    <span
                      className="w-7 h-7 rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: avatarColor(h.name || h.phone) }}
                    >
                      {initials(h.name || '#')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12.5px] font-semibold text-[#495057] truncate">
                          {h.name || formatPhone(h.phone)}
                        </span>
                        <span
                          className={`text-[9.5px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${
                            h.status === 'failed'
                              ? 'bg-[#fdecef] text-[#d92550]'
                              : h.status === 'sent'
                                ? 'bg-[#e6f9ee] text-[#1a9e53]'
                                : 'bg-[#e0f3ff] text-[#3f6ad8]'
                          }`}
                        >
                          {h.status}
                        </span>
                      </div>
                      <div className="text-[11.5px] text-[#868e96] truncate">
                        {h.detail && h.status === 'failed' ? h.detail : h.text}
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="text-[10.5px] text-[#adb5bd]">
                          {new Date(h.time).toLocaleString([], {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          · {h.method === 'click' ? 'Click-to-Chat' : 'Cloud API'}
                        </span>
                        {h.method === 'click' && (
                          <button
                            type="button"
                            title="Open again"
                            onClick={() =>
                              window.open(
                                buildChatLink(h.phone, h.text, openTarget),
                                '_blank',
                                'noopener,noreferrer'
                              )
                            }
                            className="text-[#adb5bd] hover:text-[#25d366] cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ======================= QUEUE MODAL ======================= */}
      {queue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => !queue.running && closeQueue()} />
          <div className="relative w-full max-w-[480px] bg-white rounded-[6px] shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-[#008069] text-white flex items-center justify-between">
              <div>
                <div className="text-[14px] font-bold">
                  {queue.mode === 'click' ? 'Click-to-Chat queue' : 'Sending via Cloud API'}
                </div>
                <div className="text-[11.5px] text-white/80">
                  {Math.min(queue.index, queue.items.length)} of {queue.items.length} processed
                </div>
              </div>
              <button
                type="button"
                onClick={closeQueue}
                className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="h-1.5 bg-[#e9ecef]">
              <div
                className="h-full bg-[#25d366] transition-all duration-300"
                style={{
                  width: `${(Math.min(queue.index, queue.items.length) / queue.items.length) * 100}%`,
                }}
              />
            </div>

            {queue.mode === 'click' && (
              <p className="px-5 pt-3 text-[12px] text-[#868e96]">
                Browsers block opening many tabs at once, so chats open one by one. Press <b>Open next</b>,
                tap send in WhatsApp, then come back here.
              </p>
            )}

            <div className="max-h-[320px] overflow-y-auto architect-scroll p-3 space-y-1">
              {queue.items.map((it, i) => (
                <div
                  key={it.r.id + i}
                  className={`flex items-center gap-3 px-3 py-2 rounded-[4px] ${i === queue.index && queue.mode === 'click' ? 'bg-[#f0fdf4] ring-1 ring-[#bbf0cf]' : ''}`}
                >
                  <span
                    className="w-7 h-7 rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: avatarColor(it.r.name || it.r.phone) }}
                  >
                    {initials(it.r.name || '#')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-semibold text-[#495057] truncate">
                      {it.r.name || formatPhone(it.r.phone)}
                    </div>
                    <div className="text-[11px] text-[#868e96] truncate">
                      {it.detail && it.status === 'failed' ? it.detail : formatPhone(it.r.phone)}
                    </div>
                  </div>
                  <span className="shrink-0">
                    {it.status === 'pending' && <span className="text-[11px] text-[#adb5bd]">Pending</span>}
                    {it.status === 'sending' && <Loader2 className="w-4 h-4 animate-spin text-[#25d366]" />}
                    {it.status === 'opened' && <Check className="w-4 h-4 text-[#3f6ad8]" />}
                    {it.status === 'sent' && <CheckCheck className="w-4 h-4 text-[#25d366]" />}
                    {it.status === 'skipped' && <span className="text-[11px] text-[#adb5bd]">Skipped</span>}
                    {it.status === 'failed' && <AlertTriangle className="w-4 h-4 text-[#d92550]" />}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-5 py-3.5 border-t border-[#f1f3f5] flex items-center justify-end gap-2">
              {queue.mode === 'click' && queue.index < queue.items.length ? (
                <>
                  <button
                    type="button"
                    onClick={queueSkip}
                    className="h-[36px] px-3.5 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] hover:bg-[#f8f9fa] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" /> Skip
                  </button>
                  <button
                    type="button"
                    onClick={queueOpenNext}
                    className="h-[36px] px-4 rounded-[4px] bg-[#25d366] hover:bg-[#1fb757] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open next ({queue.index + 1}/{queue.items.length}
                    )
                  </button>
                </>
              ) : queue.running ? (
                <button
                  type="button"
                  onClick={() => (cancelRef.current = true)}
                  className="h-[36px] px-4 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] hover:bg-[#f8f9fa] cursor-pointer"
                >
                  Stop after current
                </button>
              ) : (
                <button
                  type="button"
                  onClick={closeQueue}
                  className="h-[36px] px-5 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
