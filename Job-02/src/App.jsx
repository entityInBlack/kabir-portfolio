import { Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import Layout from './components/Layout.jsx';
import { LegacyPostRedirect, LegacyRedirect } from './components/LegacyRedirect.jsx';
import { legacyPages, legacyPostPages } from './legacyRoutes.js';
import Dashboard from './pages/admin/Dashboard.jsx';
import Login from './pages/admin/Login.jsx';
import PostEditor from './pages/admin/PostEditor.jsx';
import Posts from './pages/admin/Posts.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import PostDetailPage from './pages/PostDetailPage.jsx';
import PostListPage from './pages/PostListPage.jsx';
import Service from './pages/Service.jsx';
import { blogSection, portfolioSection } from './postSections.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="service" element={<Service />} />
        <Route path="contact" element={<Contact />} />
        {[portfolioSection, blogSection].map((section) => (
          <Route key={section.type} path={section.path}>
            {/* The keys make React start fresh when switching between Portfolio and Blog. */}
            <Route index element={<PostListPage key={section.type} section={section} />} />
            <Route path=":slug" element={<PostDetailPage key={section.type} section={section} />} />
          </Route>
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* The admin pages have their own menu and footer. */}
      <Route element={<AdminLayout />}>
        <Route path="admin/login" element={<Login />} />
        <Route path="admin/dashboard" element={<Dashboard />} />
        <Route path="admin/posts" element={<Posts />} />
        <Route path="admin/post-editor" element={<PostEditor />} />
      </Route>

      {/* Old ".html" addresses. */}
      {legacyPages.map(({ from, to }) => (
        <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
      ))}
      {legacyPostPages.map(({ from, to }) => (
        <Route key={from} path={from} element={<LegacyPostRedirect to={to} />} />
      ))}
    </Routes>
  );
}
