import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Placeholder from './pages/Placeholder.jsx';
import { navLinks } from './navLinks.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {navLinks.map(({ to, label }) => (
          <Route key={to} path={to} element={<Placeholder key={to} title={label} />} />
        ))}
        <Route
          path="*"
          element={<Placeholder title="Page not found" message="This page does not exist." />}
        />
      </Route>
    </Routes>
  );
}
