import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { MailboxPanel } from '../components/messages/MailboxPanel';

export default function Messages() {
  const { showToast } = useAdmin();
  const [unread, setUnread] = useState(0);

  return (
    <div>
      <div className="bg-white/55 px-6 sm:px-7 py-5 border-b border-black/[0.03]">
        <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Messages</h1>
        <p className="text-[13px] text-[#868e96] mt-0.5">
          Contact inquiries submitted from the website.
          {unread > 0 && (
            <span className="ml-2 inline-flex items-center bg-[#d92550] text-white text-[10.5px] font-bold px-1.5 min-w-[18px] h-[18px] rounded-full justify-center">
              {unread}
            </span>
          )}
        </p>
      </div>

      <div className="p-6 sm:p-7">
        <MailboxPanel onShowToast={showToast} onUnreadChange={setUnread} />
      </div>
    </div>
  );
}
