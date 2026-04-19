import { Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Articles } from './pages/Articles';
import { Sessions } from './pages/Sessions';
import { Guides } from './pages/Guides';
import { ArticleDetail } from './pages/ArticleDetail';
import { About } from './pages/About';
import { useState } from 'react';
import { RegistrationModal } from './components/RegistrationModal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app-container">
      <Nav onSubscribeClick={openModal} />
      
      <main>
        <Routes>
          <Route path="/" element={<Home onReserveClick={openModal} />} />
          <Route path="/read" element={<Articles />} />
          <Route path="/read/:slug" element={<ArticleDetail />} />
          <Route path="/sessions" element={<Sessions onReserveClick={openModal} />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
      
      <RegistrationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
