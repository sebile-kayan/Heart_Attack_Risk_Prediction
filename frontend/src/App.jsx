import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import Heart from './components/Heart';
import Bilgi from './components/Bilgi';
import BilgiDetay from './components/BilgiDetay';

// import 'antd/dist/reset.css'; // Ant Design v5 için


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tahmin" element={<Heart />} />
        <Route path="/bilgilendirme" element={<Bilgi />} />
        <Route path="/bilgilendirme/:id" element={<BilgiDetay />} />
      </Routes>
    </Router>
  );
}

export default App;
