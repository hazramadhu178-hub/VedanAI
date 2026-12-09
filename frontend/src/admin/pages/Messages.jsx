import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { MailboxPanel } from '../components/messages/MailboxPanel';
import { WhatsAppSender } from '../components/whatsapp/WhatsAppSender';
import { WhatsAppIcon } from '../components/Icons';

export default function Messages() {
  const { showToast } = useAdmin();
  const [tab, setTab] = useState('inbox');
  const [unread, setUnread] = useState(2);

  const tabs = [
    { id: 'inbox', label: 'Inbox', Icon: Mail, badge: unread },
    { id: 'whatsapp', label: 'WhatsApp Sender', Icon: WhatsAppIcon },
  ];

  return (
    <div>
      {/* Page title + tabs */}
      <div className="bg-white/55 px-6 sm:px-7 pt-5 border-b border-black/[0.03]">
        <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Messages</h1>
        <p className="text-[13px] text-[#868e96] mt-0.5">
          Read your email inbox and send WhatsApp messages from one place.
        </p>

        <div className="mt-4 flex gap-6" role="tablist">
          {tabs.map(({ id, label, Icon, badge }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`relative pb-3 flex items-center gap-2 text-[13px] font-medium transition-colors cursor-pointer ${
                tab === id ? 'text-[#3f6ad8]' : 'text-[#6c757d] hover:text-[#3f6ad8]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
              {badge > 0 && (
                <span className="bg-[#d92550] text-white text-[10.5px] font-bold px-1.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
              {tab === id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] bg-[#3f6ad8] rounded-t" />
              )}
            </button>
          ))}
        </div>
      </div>

      {tab === 'inbox' ? (
        <div className="p-6 sm:p-7">
          <MailboxPanel onShowToast={showToast} onUnreadChange={setUnread} />
        </div>
      ) : (
        <WhatsAppSender embedded onShowToast={showToast} />
      )}
    </div>
  );
}
