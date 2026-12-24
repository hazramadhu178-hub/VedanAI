import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  UserPlus,
  Trash2,
  X,
  Users as UsersIcon,
  UserCheck,
  ShieldCheck,
  UserX,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { USER_ROLES, USER_STATUSES } from '../data/usersData';
import { fetchUsers, createUser, updateUser, deleteUser } from '../../services/api';

const PAGE_SIZE = 6;

const ROLE_STYLES = {
  Admin: 'bg-[#683f76]/10 text-[#683f76]',
  Editor: 'bg-[#3f6ad8]/10 text-[#3f6ad8]',
  Viewer: 'bg-[#6c757d]/10 text-[#6c757d]',
};

const STATUS_STYLES = {
  active: 'bg-[#3ac47d] text-white',
  pending: 'bg-[#f7b924] text-[#3b2f00]',
  suspended: 'bg-[#d92550] text-white',
};

const AVATAR_COLORS = ['#3f6ad8', '#3ac47d', '#f7b924', '#d92550', '#683f76', '#16aaff'];
const colorFor = (s) => AVATAR_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

const formatDate = (iso) =>
  iso ? new Date(iso + 'T00:00:00').toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }) : '—';

const inputCls =
  'w-full h-[38px] px-3 rounded-[4px] border border-[#ced4da] text-[13px] text-[#495057] placeholder-[#adb5bd] outline-none focus:border-[#3f6ad8] focus:ring-2 focus:ring-[#3f6ad8]/15 bg-white';

function Avatar({ user, size = 38 }) {
  const style = { width: size, height: size };
  if (user.avatar) {
    return (
      <img
        src={user.avatar}
        alt={user.name}
        style={style}
        className="rounded-full object-cover border border-black/5 shrink-0"
      />
    );
  }
  return (
    <span
      style={{ ...style, backgroundColor: colorFor(user.name), fontSize: size * 0.34 }}
      className="rounded-full text-white font-bold flex items-center justify-center shrink-0"
    >
      {initials(user.name)}
    </span>
  );
}

export default function Users() {
  const { showToast, profile } = useAdmin();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'Viewer' });
  const [formError, setFormError] = useState('');
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch((err) => showToast('Error', err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (roleFilter === 'all' || u.role === roleFilter) &&
        (statusFilter === 'all' || u.status === statusFilter) &&
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    );
  }, [users, query, roleFilter, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const stats = [
    { label: 'Total users', value: users.length, Icon: UsersIcon, tone: 'text-[#3f6ad8] bg-[#3f6ad8]/10' },
    { label: 'Active', value: users.filter((u) => u.status === 'active').length, Icon: UserCheck, tone: 'text-[#3ac47d] bg-[#3ac47d]/10' },
    { label: 'Admins', value: users.filter((u) => u.role === 'Admin').length, Icon: ShieldCheck, tone: 'text-[#683f76] bg-[#683f76]/10' },
    { label: 'Suspended', value: users.filter((u) => u.status === 'suspended').length, Icon: UserX, tone: 'text-[#d92550] bg-[#d92550]/10' },
  ];

  const cycleStatus = async (u) => {
    const next = u.status === 'active' ? 'suspended' : 'active';
    try {
      const updated = await updateUser(u.id, { status: next });
      setUsers((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
      showToast('Status updated', `${u.name} is now ${next}.`);
    } catch (err) {
      showToast('Error', err.message);
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteUser(toDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== toDelete.id));
      showToast('User removed', `${toDelete.name} was deleted.`);
    } catch (err) {
      showToast('Error', err.message);
    } finally {
      setToDelete(null);
    }
  };

  const openAdd = () => {
    setForm({ name: '', email: '', role: 'Viewer' });
    setFormError('');
    setAddOpen(true);
  };

  const submitAdd = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    if (name.length < 2) return setFormError('Please enter the full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setFormError('Please enter a valid email address.');
    try {
      const user = await createUser({ name, email, role: form.role });
      setUsers((prev) => [user, ...prev]);
      setAddOpen(false);
      setPage(1);
      showToast('User invited', `${name} was added as ${form.role}.`);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <div>
      {/* Page title */}
      <div className="bg-white/55 px-6 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/[0.03]">
        <div>
          <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Users</h1>
          <p className="text-[13px] text-[#868e96] mt-0.5">Manage team members, roles and account status.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 h-[34px] px-4 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium shadow-[0_2px_6px_rgba(63,106,216,0.38)] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" /> Add user
        </button>
      </div>

      <div className="p-6 sm:p-7 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, Icon, tone }) => (
            <div
              key={label}
              className="bg-white rounded-[4px] architect-card-shadow px-5 py-4 flex items-center gap-4"
            >
              <span className={`w-10 h-10 rounded-full flex items-center justify-center ${tone}`}>
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <div>
                <div className="text-[22px] font-bold text-[#495057] leading-none">{value}</div>
                <div className="text-[12px] text-[#868e96] mt-1">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div className="bg-white rounded-[4px] architect-card-shadow overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[rgba(26,54,126,0.11)] flex flex-col lg:flex-row lg:items-center gap-3">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#495057] lg:mr-auto">
              All users <span className="text-[#adb5bd] font-medium">({filtered.length})</span>
            </h2>
            <div className="relative lg:w-[240px]">
              <Search className="w-3.5 h-3.5 text-[#adb5bd] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search name or email..."
                className={`${inputCls} pl-8`}
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setPage(1);
              }}
              className={`${inputCls} lg:w-[130px] cursor-pointer`}
              aria-label="Filter by role"
            >
              <option value="all">All roles</option>
              {USER_ROLES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className={`${inputCls} lg:w-[140px] cursor-pointer capitalize`}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              {USER_STATUSES.map((s) => (
                <option key={s} value={s} className="capitalize">
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-[11.5px] font-bold uppercase text-[#6c757d] bg-[#f8f9fa]">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-5">Role</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5 hidden md:table-cell">Joined</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[13px]">
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-14 text-center text-[13px] text-[#adb5bd]">
                      No users match your filters.
                    </td>
                  </tr>
                )}
                {visible.map((u) => {
                  const isSelf = u.email === profile.email;
                  return (
                    <tr key={u.id} className="hover:bg-[#f8f9fa] transition-colors">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar user={u} />
                          <div className="min-w-0">
                            <div className="font-bold text-[#495057] truncate">
                              {u.name}
                              {isSelf && (
                                <span className="ml-2 text-[10px] font-semibold text-[#3f6ad8] bg-[#e0f3ff] px-1.5 py-0.5 rounded">
                                  You
                                </span>
                              )}
                            </div>
                            <div className="text-[12px] text-[#868e96] truncate">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-5">
                        <select
                          value={u.role}
                          onChange={async (e) => {
                            try {
                              const updated = await updateUser(u.id, { role: e.target.value });
                              setUsers((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
                              showToast('Role updated', `${u.name} is now ${e.target.value}.`);
                            } catch (err) {
                              showToast('Error', err.message);
                            }
                          }}
                          aria-label={`Role for ${u.name}`}
                          className={`text-[12px] font-semibold px-2 py-1 rounded outline-none cursor-pointer border-0 ${ROLE_STYLES[u.role]}`}
                        >
                          {USER_ROLES.map((r) => (
                            <option key={r}>{r}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-5">
                        <button
                          type="button"
                          onClick={() => cycleStatus(u)}
                          disabled={isSelf}
                          title={isSelf ? "You can't change your own status" : 'Click to change status'}
                          className={`text-[10.5px] font-bold uppercase px-2.5 py-1 rounded ${STATUS_STYLES[u.status]} ${
                            isSelf ? 'cursor-not-allowed opacity-80' : 'cursor-pointer hover:opacity-90'
                          }`}
                        >
                          {u.status}
                        </button>
                      </td>
                      <td className="py-3 px-5 hidden md:table-cell text-[#6c757d]">
                        {formatDate(u.joined)}
                      </td>
                      <td className="py-3 px-5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => showToast('Message', `Draft started for ${u.name}.`)}
                            title="Send message"
                            className="p-2 rounded text-[#adb5bd] hover:text-[#3f6ad8] hover:bg-[#e0f3ff] cursor-pointer"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setToDelete(u)}
                            disabled={isSelf}
                            title={isSelf ? "You can't delete yourself" : 'Delete user'}
                            className="p-2 rounded text-[#adb5bd] hover:text-[#d92550] hover:bg-[#fdecef] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#adb5bd] disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-[12.5px] text-[#868e96]">
            <span>
              {filtered.length === 0
                ? '0 results'
                : `${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, filtered.length)} of ${filtered.length}`}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="Previous page"
                className="p-1.5 rounded border border-[#dee2e6] disabled:opacity-40 hover:bg-[#f8f9fa] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2">
                Page {safePage} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage(safePage + 1)}
                disabled={safePage >= pageCount}
                aria-label="Next page"
                className="p-1.5 rounded border border-[#dee2e6] disabled:opacity-40 hover:bg-[#f8f9fa] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add user modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/35" onClick={() => setAddOpen(false)} />
          <form
            onSubmit={submitAdd}
            noValidate
            className="relative w-full max-w-[420px] bg-white rounded-[6px] shadow-2xl overflow-hidden"
          >
            <div className="px-5 h-[54px] border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[13px] font-bold uppercase tracking-wide text-[#495057]">Add user</h3>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="p-1.5 rounded hover:bg-gray-100 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {formError && (
                <div className="px-3 py-2 rounded-[4px] bg-[#fdecef] text-[#b81d43] text-[12.5px]">
                  {formError}
                </div>
              )}
              <div>
                <label className="block text-[12px] font-semibold text-[#495057] mb-1">Full name</label>
                <input
                  autoFocus
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#495057] mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#495057] mb-1">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className={`${inputCls} cursor-pointer`}
                >
                  {USER_ROLES.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="px-5 py-3.5 bg-[#f8f9fa] border-t border-gray-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="h-[34px] px-4 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] hover:bg-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[34px] px-4 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium cursor-pointer"
              >
                Add user
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete confirmation */}
      {toDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/35" onClick={() => setToDelete(null)} />
          <div className="relative w-full max-w-[380px] bg-white rounded-[6px] shadow-2xl p-6 text-center">
            <span className="mx-auto w-12 h-12 rounded-full bg-[#fdecef] text-[#d92550] flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </span>
            <h3 className="mt-4 text-[15px] font-bold text-[#495057]">Delete {toDelete.name}?</h3>
            <p className="mt-1 text-[12.5px] text-[#868e96]">
              This removes the user from the list. You can't undo this.
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setToDelete(null)}
                className="h-[34px] px-4 rounded-[4px] border border-[#ced4da] text-[12.5px] text-[#495057] hover:bg-[#f8f9fa] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="h-[34px] px-4 rounded-[4px] bg-[#d92550] hover:bg-[#c01f46] text-white text-[12.5px] font-medium cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
