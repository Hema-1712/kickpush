

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import About from './components/About';
import Contact from './components/Contact';
import Store from './components/Store';
import Home from './components/Home';
import Log from './components/Log';
import Sign from './components/Sign';
import Blog from './components/Blog';
import Invest from './components/Invest';

function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'darkgray'}}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Invest" element={<Invest />} />
        <Route path="/Store" element={<Store />} />

        <Route path="/Sign" element={<Sign />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
