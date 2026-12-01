import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Placeholder from './pages/Placeholder.jsx';
import Service from './pages/Service.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="portfolio" element={<Placeholder key="portfolio" title="Portfolio" />} />
        <Route path="blog" element={<Placeholder key="blog" title="Blog" />} />
        <Route path="service" element={<Service />} />
        <Route path="contact" element={<Contact />} />
        <Route
          path="*"
          element={<Placeholder title="Page not found" message="This page does not exist." />}
        />
      </Route>
    </Routes>
  );
}
