import { useEffect, useRef, useState } from 'react';
import { Star, Briefcase, Inbox, BookOpen, Image as ImageIcon, FileX } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { CarTitleIcon } from '../components/Icons';
import { SalesReportCard } from '../components/dashboard/SalesReportCard';
import { BandwidthReportsCard } from '../components/dashboard/BandwidthReportsCard';
import { AVATARS, KPI_WIDGETS } from '../data/dashboardData';

const ACTIVE_USERS = [
  {
    id: '#345',
    name: 'Ella-Rose Henry',
    role: 'Web Developer',
    city: 'Madrid',
    status: 'PENDING',
    badge: 'bg-[#f7b924]',
    avatar: AVATARS.ellaRose,
  },
  {
    id: '#347',
    name: 'Ruben Tillman',
    role: 'UI Designer',
    city: 'Berlin',
    status: 'COMPLETED',
    badge: 'bg-[#3ac47d]',
    avatar: AVATARS.ruben,
  },
  {
    id: '#321',
    name: 'Vinnie Wagstaff',
    role: 'Java Programmer',
    city: 'London',
    status: 'IN PROGRESS',
    badge: 'bg-[#d92550]',
    avatar: AVATARS.vinnie,
  },
];

export default function Dashboard() {
  const { searchQuery, showExtraWidgets, showToast } = useAdmin();

  const [starred, setStarred] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const toggleStar = () => {
    const next = !starred;
    setStarred(next);
    showToast(
      next ? 'Dashboard Starred' : 'Removed Star',
      next ? 'Analytics Dashboard pinned to quick favorites.' : 'Removed from quick favorites.'
    );
  };

  const menuAction = (title, message) => {
    setMenuOpen(false);
    showToast(title, message);
  };

  return (
    <>
      {/* Page title */}
      <div className="bg-white/55 px-6 sm:px-7 py-[22px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/[0.025]">
        <div className="flex items-center">
          <div className="w-[56px] h-[56px] rounded-[4px] bg-white architect-card-shadow flex items-center justify-center shrink-0 text-[#eb8da6]">
            <CarTitleIcon className="w-[30px] h-[30px]" />
          </div>
          <div className="ml-5">
            <h1 className="text-[19.5px] font-normal text-[#495057] leading-[1.25]">Analytics Dashboard</h1>
            <p className="text-[13px] text-[#868e96] mt-0.5 leading-snug">
              This is an example dashboard created using build-in elements and components.
            </p>
          </div>
        </div>

        <div className="flex items-center self-end sm:self-auto" ref={menuRef}>
          <button
            type="button"
            onClick={toggleStar}
            title="Star Dashboard"
            className="w-[34px] h-[31px] rounded-[4px] bg-[#343a40] hover:bg-[#23272b] active:scale-95 text-white flex items-center justify-center shadow-[0_2px_5px_rgba(52,58,64,0.28)] transition-all cursor-pointer"
          >
            <Star
              className={`w-[13px] h-[13px] transition-colors ${
                starred ? 'fill-[#f7b924] text-[#f7b924]' : 'fill-white text-white'
              }`}
            />
          </button>

          <div className="relative ml-3">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="h-[31px] px-3.5 rounded-[4px] bg-[#16aaff] hover:bg-[#0598ec] active:scale-95 text-white text-[12.5px] font-medium flex items-center gap-2 shadow-[0_2px_6px_rgba(22,170,255,0.34)] transition-all cursor-pointer"
            >
              <Briefcase className="w-[13px] h-[13px] stroke-[2]" />
              <span>Buttons</span>
              <span className="text-[9px] leading-none opacity-90 ml-0.5">▾</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-10 w-52 bg-white rounded-[4px] architect-card-shadow border border-gray-100 py-1.5 z-40 text-[13px]">
                <button
                  type="button"
                  onClick={() => menuAction('Inbox Opened', '86 unread analytics reports ready.')}
                  className="w-full px-4 py-2 flex items-center justify-between text-[#495057] hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Inbox className="w-3.5 h-3.5" /> Inbox
                  </span>
                  <span className="bg-[#3ac47d] text-white text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                    86
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => menuAction('Documentation', 'Opened 5 bookmarked guides.')}
                  className="w-full px-4 py-2 flex items-center justify-between text-[#495057] hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpen className="w-3.5 h-3.5" /> Book
                  </span>
                  <span className="bg-[#d92550] text-white text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                    5
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => menuAction('Snapshot Exported', 'Chart snapshot copied to clipboard.')}
                  className="w-full px-4 py-2 flex items-center gap-2.5 text-[#495057] hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Picture
                </button>
                <div className="my-1 border-t border-gray-100" />
                <div className="px-4 py-1.5 flex items-center gap-2.5 text-[#adb5bd] cursor-not-allowed">
                  <FileX className="w-3.5 h-3.5" /> File Disabled
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* KPI boxes */}
      <div className="px-6 sm:px-7 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KPI_WIDGETS.map((widget) => (
            <div
              key={widget.id}
              className={`${widget.gradientClass} rounded-[4px] px-5 py-[15px] text-white flex items-center justify-between architect-card-shadow transition-transform duration-200 hover:-translate-y-[1px]`}
            >
              <div>
                <div className="text-[14px] font-bold leading-snug">{widget.title}</div>
                <div className="text-[12.5px] text-white/70 leading-snug mt-0.5">{widget.subtitle}</div>
              </div>
              <div className="text-[28px] font-bold tracking-tight leading-none">{widget.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reports */}
      <div className="px-6 sm:px-7 pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <SalesReportCard searchQuery={searchQuery} />
        <BandwidthReportsCard />
      </div>

      {/* Optional table (toggled from Settings → Dashboard sections) */}
      {showExtraWidgets && (
        <div className="px-6 sm:px-7 pt-6">
          <div className="bg-white rounded-[4px] architect-card-shadow overflow-hidden">
            <div className="h-[54px] px-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[13px] font-bold uppercase tracking-wide text-[#495057]">Active Users</h3>
              <span className="text-[12px] text-[#868e96]">Updated just now</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[11.5px] font-bold uppercase text-[#6c757d] bg-[#f8f9fa]">
                    <th className="py-3 px-5">#</th>
                    <th className="py-3 px-5">Name</th>
                    <th className="py-3 px-5">City</th>
                    <th className="py-3 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[13px]">
                  {ACTIVE_USERS.map((u) => (
                    <tr key={u.id} className="hover:bg-[#f8f9fa]">
                      <td className="py-3 px-5 text-[#868e96]">{u.id}</td>
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <div className="font-bold text-[#495057]">{u.name}</div>
                            <div className="text-[11.5px] text-[#868e96]">{u.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-5">{u.city}</td>
                      <td className="py-3 px-5">
                        <span className={`${u.badge} text-white text-[10px] font-bold px-2 py-0.5 rounded`}>
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
