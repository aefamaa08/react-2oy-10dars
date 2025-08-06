import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import BookDetails from './pages/BookDetails';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <div className="p-6 font-sans">

      <nav className="bg-blue-100 flex gap-4 mb-4">
        <Link to="/" className="text-blue-600 hover:underline">Главная</Link>
        <Link to="/about" className="text-blue-600 hover:underline">О нас</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;