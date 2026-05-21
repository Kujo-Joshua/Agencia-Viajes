import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ViajesPage from './pages/ViajesPage';
import ViajerosPage from './pages/ViajerosPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<ViajesPage />} />
                <Route path="/viajeros" element={<ViajerosPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;