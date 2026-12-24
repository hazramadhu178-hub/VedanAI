import { useState } from 'react';
import { ArrowLeft, PenLine, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { createPost } from '../../services/api';

const inputCls =
  'w-full px-3.5 py-2 rounded-[4px] border border-gray-300 text-[13px] text-[#495057] focus:border-[#3f6ad8] focus:ring-2 focus:ring-[#3f6ad8]/15 outline-none';

export default function CreateBlog() {
  const { navigate, showToast } = useAdmin();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createPost({ title, content });
      setPublished(true);
      showToast('Blog Published', `"${title}" is now live on the company blog.`);
      setTitle('');
      setContent('');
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
          <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Create Blog</h1>
          <p className="text-[13px] text-[#868e96] mt-0.5">
            Write and publish a new article to the company blog.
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
              <PenLine className="w-4 h-4" />
            </span>
            <h3 className="text-[14px] font-bold uppercase tracking-wide text-[#495057]">New Blog Post</h3>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-[12.5px] font-semibold text-[#495057] mb-1.5">Post Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-[#495057] mb-1.5">Content</label>
              <textarea
                required
                rows={7}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className={`${inputCls} resize-y`}
              />
            </div>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-[4px] bg-[#3ac47d] hover:bg-[#2fae6d] text-white text-[13px] font-medium cursor-pointer disabled:opacity-60"
              >
                {loading ? 'Publishing...' : 'Publish Post'}
              </button>
              {published && (
                <span className="flex items-center gap-1.5 text-[12.5px] text-[#3ac47d] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Published successfully!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
