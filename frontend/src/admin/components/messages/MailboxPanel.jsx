import { useState } from 'react';
import { Mail, Star, Trash2, Paperclip, Send } from 'lucide-react';
import { AVATARS } from '../../data/dashboardData';

const SEED_EMAILS = [
  {
    id: 'm1',
    from: 'Ella-Rose Henry',
    role: 'Web Developer',
    subject: 'Analytics dashboard redesign feedback',
    preview: 'The new bandwidth chart looks great. I left comments on the sales report card spacing...',
    time: '9:41 AM',
    unread: true,
    starred: true,
    attachment: true,
    avatar: AVATARS.ellaRose,
  },
  {
    id: 'm2',
    from: 'Ruben Tillman',
    role: 'UI Designer',
    subject: 'New icon set exported',
    preview: 'Attached the final stroke-7 icon pack including mailbox, blog and project glyphs.',
    time: '8:15 AM',
    unread: true,
    starred: false,
    attachment: true,
    avatar: AVATARS.ruben,
  },
  {
    id: 'm3',
    from: 'Vinnie Wagstaff',
    role: 'Java Programmer',
    subject: 'Server allocation report Q3',
    preview: 'Allocation is trending up 71%. I scheduled a review meeting for Thursday morning.',
    time: 'Yesterday',
    unread: false,
    starred: false,
    attachment: false,
    avatar: AVATARS.vinnie,
  },
  {
    id: 'm4',
    from: 'Alina Mclourd',
    role: 'VP People Manager',
    subject: 'Welcome to the Architect team workspace',
    preview: 'Feel free to reach out if you need anything. Your onboarding checklist is attached.',
    time: 'Yesterday',
    unread: false,
    starred: true,
    attachment: true,
    avatar: AVATARS.alina,
  },
  {
    id: 'm5',
    from: 'Eliot Huber',
    role: 'Systems Architect',
    subject: 'API gateway migration completed',
    preview: 'All traffic is now routed through the new edge cluster with zero downtime.',
    time: 'Mon',
    unread: false,
    starred: false,
    attachment: false,
    avatar: AVATARS.eliot,
  },
];

export function MailboxPanel({ onShowToast, onUnreadChange }) {
  const [emails, setEmails] = useState(SEED_EMAILS);
  const [selectedId, setSelectedId] = useState(null);

  const selected = emails.find((e) => e.id === selectedId) ?? null;
  const unread = emails.filter((e) => e.unread).length;

  const update = (next) => {
    setEmails(next);
    onUnreadChange?.(next.filter((e) => e.unread).length);
  };

  const open = (id) => {
    setSelectedId(id);
    update(emails.map((e) => (e.id === id ? { ...e, unread: false } : e)));
  };

  const toggleStar = (id) => update(emails.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));

  const remove = (id) => {
    update(emails.filter((e) => e.id !== id));
    if (selectedId === id) setSelectedId(null);
    onShowToast('Message Deleted', 'The email was moved to trash.');
  };

  return (
    <div className="bg-white rounded-[4px] architect-card-shadow overflow-hidden">
      <div className="h-[54px] px-5 border-b border-gray-100 flex items-center justify-between">
        <span className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-wide text-[#495057]">
          <Mail className="w-4 h-4 text-[#3f6ad8]" /> Inbox
        </span>
        <span className="text-[12px] text-[#868e96]">{unread} unread</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
        {/* List */}
        <div className="divide-y divide-gray-100 border-b lg:border-b-0 lg:border-r border-gray-100 max-h-[560px] overflow-y-auto architect-scroll">
          {emails.length === 0 && (
            <div className="p-8 text-center text-[13px] text-[#868e96]">Your mailbox is empty.</div>
          )}
          {emails.map((email) => (
            <button
              key={email.id}
              type="button"
              onClick={() => open(email.id)}
              className={`w-full text-left px-5 py-4 flex items-start gap-3.5 transition-colors cursor-pointer ${
                selectedId === email.id
                  ? 'bg-[#e0f3ff]/60'
                  : email.unread
                    ? 'bg-[#f8fbff] hover:bg-[#f1f7ff]'
                    : 'hover:bg-[#f8f9fa]'
              }`}
            >
              <img
                src={email.avatar}
                alt={email.from}
                className="w-10 h-10 rounded-full object-cover shrink-0 border border-black/5"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] truncate ${email.unread ? 'font-bold text-[#212529]' : 'font-semibold text-[#495057]'}`}
                  >
                    {email.from}
                  </span>
                  <span className="text-[11px] text-[#adb5bd] shrink-0">{email.time}</span>
                </div>
                <div
                  className={`text-[12.5px] truncate mt-0.5 ${email.unread ? 'font-semibold text-[#495057]' : 'text-[#6c757d]'}`}
                >
                  {email.subject}
                </div>
                <div className="text-[12px] text-[#868e96] truncate mt-0.5">{email.preview}</div>
                <div className="flex items-center gap-2 mt-1.5">
                  {email.attachment && (
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#3f6ad8] bg-[#e0f3ff] px-1.5 py-0.5 rounded">
                      <Paperclip className="w-3 h-3" /> Attachment
                    </span>
                  )}
                  {email.unread && <span className="inline-block w-2 h-2 rounded-full bg-[#16aaff]" />}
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
                  <img
                    src={selected.avatar}
                    alt={selected.from}
                    className="w-11 h-11 rounded-full object-cover border border-black/5"
                  />
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-[#495057] truncate">{selected.from}</div>
                    <div className="text-[12px] text-[#868e96]">{selected.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleStar(selected.id)}
                    title="Star message"
                    className="p-2 rounded hover:bg-[#f1f4f6] cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${selected.starred ? 'fill-[#f7b924] text-[#f7b924]' : 'text-[#adb5bd]'}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(selected.id)}
                    title="Delete message"
                    className="p-2 rounded hover:bg-[#fdecef] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 text-[#d92550]" />
                  </button>
                </div>
              </div>

              <h2 className="text-[17px] font-bold text-[#343a40] mt-4">{selected.subject}</h2>
              <p className="text-[13.5px] leading-relaxed text-[#495057] mt-3">
                {selected.preview} Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris.
              </p>

              <button
                type="button"
                onClick={() => onShowToast('Reply Drafted', `Reply to ${selected.from} opened.`)}
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Reply
              </button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <Mail className="w-10 h-10 text-[#ced4da]" />
              <p className="text-[13.5px] text-[#868e96] mt-3">
                Select a message from the list to read it here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
