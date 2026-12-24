import { useState, useEffect } from 'react';
import { Mail, Star, Trash2, Send, RefreshCw } from 'lucide-react';
import { fetchInquiries, markRead, toggleStar, deleteInquiry } from '../../../services/api';

const AVATAR_COLORS = ['#3f6ad8', '#3ac47d', '#f7b924', '#d92550', '#683f76', '#16aaff'];
const colorFor = (s) =>
    AVATAR_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
const initials = (name) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');

const formatTime = (iso) => {
    const date = new Date(iso);
    const now = new Date();
    const diffDays = Math.floor((now - date) / 86400000);
    if (diffDays === 0) return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return date.toLocaleDateString([], { weekday: 'short' });
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

function Avatar({ name }) {
    return (
        <span
            style={{ backgroundColor: colorFor(name) }}
            className="w-10 h-10 rounded-full text-white text-[13px] font-bold flex items-center justify-center shrink-0"
        >
            {initials(name)}
        </span>
    );
}

export function MailboxPanel({ onShowToast, onUnreadChange }) {
    const [emails, setEmails]     = useState([]);
    const [loading, setLoading]   = useState(true);
    const [selectedId, setSelectedId] = useState(null);

    const selected = emails.find((e) => e.id === selectedId) ?? null;

    const load = async () => {
        setLoading(true);
        try {
            const data = await fetchInquiries();
            setEmails(data);
            onUnreadChange?.(data.filter((e) => !e.is_read).length);
        } catch (err) {
            onShowToast('Error', err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const open = async (id) => {
        setSelectedId(id);
        const email = emails.find((e) => e.id === id);
        if (email && !email.is_read) {
            try {
                await markRead(id);
                const next = emails.map((e) => e.id === id ? { ...e, is_read: 1 } : e);
                setEmails(next);
                onUnreadChange?.(next.filter((e) => !e.is_read).length);
            } catch { /* non-critical */ }
        }
    };

    const handleStar = async (id) => {
        try {
            await toggleStar(id);
            setEmails((prev) => prev.map((e) => e.id === id ? { ...e, is_starred: e.is_starred ? 0 : 1 } : e));
        } catch (err) {
            onShowToast('Error', err.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteInquiry(id);
            const next = emails.filter((e) => e.id !== id);
            setEmails(next);
            onUnreadChange?.(next.filter((e) => !e.is_read).length);
            if (selectedId === id) setSelectedId(null);
            onShowToast('Deleted', 'Inquiry removed.');
        } catch (err) {
            onShowToast('Error', err.message);
        }
    };

    const unreadCount = emails.filter((e) => !e.is_read).length;

    return (
        <div className="bg-white rounded-[4px] architect-card-shadow overflow-hidden">
            <div className="h-[54px] px-5 border-b border-gray-100 flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-wide text-[#495057]">
                    <Mail className="w-4 h-4 text-[#3f6ad8]" /> Inbox
                </span>
                <div className="flex items-center gap-3">
                    <span className="text-[12px] text-[#868e96]">{unreadCount} unread</span>
                    <button
                        type="button"
                        onClick={load}
                        title="Refresh"
                        className="p-1.5 rounded hover:bg-[#f1f4f6] cursor-pointer text-[#adb5bd] hover:text-[#3f6ad8]"
                    >
                        <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
                {/* List */}
                <div className="divide-y divide-gray-100 border-b lg:border-b-0 lg:border-r border-gray-100 max-h-[560px] overflow-y-auto architect-scroll">
                    {loading && (
                        <div className="p-8 text-center text-[13px] text-[#868e96]">Loading...</div>
                    )}
                    {!loading && emails.length === 0 && (
                        <div className="p-8 text-center text-[13px] text-[#868e96]">No inquiries yet.</div>
                    )}
                    {emails.map((email) => (
                        <button
                            key={email.id}
                            type="button"
                            onClick={() => open(email.id)}
                            className={`w-full text-left px-5 py-4 flex items-start gap-3.5 transition-colors cursor-pointer ${
                                selectedId === email.id
                                    ? 'bg-[#e0f3ff]/60'
                                    : !email.is_read
                                        ? 'bg-[#f8fbff] hover:bg-[#f1f7ff]'
                                        : 'hover:bg-[#f8f9fa]'
                            }`}
                        >
                            <Avatar name={email.name} />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                    <span className={`text-[13px] truncate ${!email.is_read ? 'font-bold text-[#212529]' : 'font-semibold text-[#495057]'}`}>
                                        {email.name}
                                    </span>
                                    <span className="text-[11px] text-[#adb5bd] shrink-0">{formatTime(email.created_at)}</span>
                                </div>
                                <div className={`text-[12.5px] truncate mt-0.5 ${!email.is_read ? 'font-semibold text-[#495057]' : 'text-[#6c757d]'}`}>
                                    {email.service}
                                </div>
                                <div className="text-[12px] text-[#868e96] truncate mt-0.5">{email.message}</div>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <span className="inline-flex items-center text-[10.5px] font-semibold text-[#683f76] bg-[#683f76]/10 px-1.5 py-0.5 rounded">
                                        {email.form_source}
                                    </span>
                                    {!email.is_read && <span className="inline-block w-2 h-2 rounded-full bg-[#16aaff]" />}
                                    {!!email.is_starred && <Star className="w-3 h-3 fill-[#f7b924] text-[#f7b924]" />}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Reading pane */}
                <div className="p-6 min-h-[300px]">
                    {selected ? (
                        <div>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <Avatar name={selected.name} />
                                    <div className="min-w-0">
                                        <div className="text-[14px] font-bold text-[#495057] truncate">{selected.name}</div>
                                        <div className="text-[12px] text-[#868e96]">{selected.email}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => handleStar(selected.id)}
                                        title="Star"
                                        className="p-2 rounded hover:bg-[#f1f4f6] cursor-pointer"
                                    >
                                        <Star className={`w-4 h-4 ${selected.is_starred ? 'fill-[#f7b924] text-[#f7b924]' : 'text-[#adb5bd]'}`} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(selected.id)}
                                        title="Delete"
                                        className="p-2 rounded hover:bg-[#fdecef] cursor-pointer"
                                    >
                                        <Trash2 className="w-4 h-4 text-[#d92550]" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 space-y-1.5">
                                <h2 className="text-[17px] font-bold text-[#343a40]">{selected.service}</h2>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#868e96]">
                                    {selected.company && <span>Company: <span className="text-[#495057]">{selected.company}</span></span>}
                                    {selected.phone   && <span>Phone: <span className="text-[#495057]">{selected.phone}</span></span>}
                                    <span>Source: <span className="text-[#495057]">{selected.form_source}</span></span>
                                    <span>Received: <span className="text-[#495057]">{new Date(selected.created_at).toLocaleString()}</span></span>
                                </div>
                            </div>

                            <p className="text-[13.5px] leading-relaxed text-[#495057] mt-4 whitespace-pre-wrap">
                                {selected.message}
                            </p>

                            <a
                                href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.service)}`}
                                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium cursor-pointer"
                            >
                                <Send className="w-3.5 h-3.5" /> Reply via Email
                            </a>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center py-14">
                            <Mail className="w-10 h-10 text-[#ced4da]" />
                            <p className="text-[13.5px] text-[#868e96] mt-3">
                                Select a message to read it here.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
