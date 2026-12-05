import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import Layout from './components/Layout.jsx';
import { LegacyPostRedirect, LegacyRedirect, LegacySlugRedirect } from './components/LegacyRedirect.jsx';
import { legacyPages, legacyPostPages, legacySlugPages, removedPages } from './legacyRoutes.js';
import ContentManager from './pages/admin/ContentManager.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import Login from './pages/admin/Login.jsx';
import PostEditor from './pages/admin/PostEditor.jsx';
import Posts from './pages/admin/Posts.jsx';
import About from './pages/About.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Projects from './pages/Projects.jsx';
import Service from './pages/Service.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="service" element={<Service />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* The admin pages have their own menu and footer. */}
      <Route element={<AdminLayout />}>
        <Route path="admin/login" element={<Login />} />
        <Route path="admin/dashboard" element={<Dashboard />} />
        <Route path="admin/posts" element={<Posts />} />
        <Route path="admin/post-editor" element={<PostEditor />} />
        <Route path="admin/content/:kind" element={<ContentManager />} />
      </Route>

      {/* Addresses that moved. "replace" keeps them out of the history. */}
      {legacyPages.map(({ from, to }) => (
        <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
      ))}
      {legacySlugPages.map(({ from, to }) => (
        <Route key={from} path={from} element={<LegacySlugRedirect to={to} />} />
      ))}
      {legacyPostPages.map(({ from, to }) => (
        <Route key={from} path={from} element={<LegacyPostRedirect to={to} />} />
      ))}
      {removedPages.map((path) => (
        <Route key={path} path={path} element={<Navigate replace to="/" />} />
      ))}
    </Routes>
  );
}
