import { Route, Routes } from 'react-router-dom';
import SetupCheck from './pages/SetupCheck.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<SetupCheck />} />
    </Routes>
  );
}
