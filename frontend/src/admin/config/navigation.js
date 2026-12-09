import { LayoutDashboard, Users, MessageSquare, Settings, PenLine, FolderPlus } from 'lucide-react';
/** Sidebar structure. Every `id` maps to a file in `admin/pages/` (see pages/index.js). */
export const NAV_GROUPS = [
  {
    heading: 'MAIN',
    items: [
      { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
      { id: 'users', label: 'Users', Icon: Users },
      { id: 'messages', label: 'Messages', Icon: MessageSquare },
      { id: 'settings', label: 'Settings', Icon: Settings },
    ],
  },
  {
    heading: 'CONTENT',
    items: [
      { id: 'create-blog', label: 'Create Blog', Icon: PenLine },
      { id: 'add-project', label: 'Add Project', Icon: FolderPlus },
    ],
  },
];
export const DEFAULT_VIEW = 'dashboard';
