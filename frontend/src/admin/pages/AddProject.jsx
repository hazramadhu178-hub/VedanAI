import { useState } from 'react';
import { ArrowLeft, FolderPlus, CalendarClock, Save, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { createProject } from '../../services/api';

const inputCls =
  'w-full px-3.5 py-2 rounded-[4px] border border-gray-300 text-[13px] text-[#495057] focus:border-[#3f6ad8] focus:ring-2 focus:ring-[#3f6ad8]/15 outline-none';

export default function AddProject() {
  const { navigate, showToast } = useAdmin();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [due, setDue] = useState('');
  const [created, setCreated] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createProject({ name, description, due_date: due || null });
      setCreated(true);
      showToast('Project Created', `"${name}" workspace is ready.`);
      setName('');
      setDescription('');
      setDue('');
    } catch (err) {
      showToast('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-white/55 px-6 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/[0.03]">
        <div>
          <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Add Project</h1>
          <p className="text-[13px] text-[#868e96] mt-0.5">
            Spin up a new project workspace with a due date and description.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[12.5px] font-medium shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
      </div>

      <div className="p-6 sm:p-7">
        <div className="bg-white rounded-[4px] architect-card-shadow p-6 sm:p-7 max-w-3xl">
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-gray-100">
            <span className="w-8 h-8 rounded-[4px] bg-[#e0f3ff] text-[#3f6ad8] flex items-center justify-center">
              <FolderPlus className="w-4 h-4" />
            </span>
            <h3 className="text-[14px] font-bold uppercase tracking-wide text-[#495057]">
              New Project Workspace
            </h3>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#495057] mb-1.5">
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#495057] mb-1.5">Due Date</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={due}
                    onChange={(e) => setDue(e.target.value)}
                    className={inputCls}
                  />
                  <CalendarClock className="w-4 h-4 text-[#adb5bd] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-[#495057] mb-1.5">Description</label>
              <textarea
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`${inputCls} resize-y`}
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] text-white text-[13px] font-medium cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" /> {loading ? 'Creating...' : 'Create Project'}
              </button>
              {created && (
                <span className="flex items-center gap-1.5 text-[12.5px] text-[#3ac47d] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Workspace created!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
