import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import Navbar from './components/Nav_bar.js';
import Dashboard from './pages/Dashboard';
import Incidents from './pages/Incidents';
import Engineers from './pages/Engineers';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/incidents" element={<Incidents />} />
        <Route path="/engineers" element={<Engineers />} />
      </Routes>
    </Router>
  );
}
export default App;
