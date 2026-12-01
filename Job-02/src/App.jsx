import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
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
    </Routes>
  );
}
