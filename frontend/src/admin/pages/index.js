/**
 * Page registry: maps each sidebar item id (see ../config/navigation.ts)
 * to the component in this folder that renders it.
 */
import Dashboard from './Dashboard.jsx';
import Users from './Users.jsx';
import Messages from './Messages.jsx';
import Settings from './Settings.jsx';
import CreateBlog from './CreateBlog.jsx';
import AddProject from './AddProject.jsx';

export { Dashboard, Users, Messages, Settings, CreateBlog, AddProject };

export const PAGES = {
  dashboard: Dashboard,
  users: Users,
  messages: Messages,
  settings: Settings,
  'create-blog': CreateBlog,
  'add-project': AddProject,
};
