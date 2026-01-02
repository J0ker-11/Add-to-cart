import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import React from 'react';
import Home from './pages/Home';
import CartPages from './pages/CartPages';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Pass the functions as PROPS to the Showroom */}
        <Route path="/" element={<Home />} />
        
        {/* Pass the functions as PROPS to the Cart Page */}
        <Route path="/cart" element={<CartPages />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;