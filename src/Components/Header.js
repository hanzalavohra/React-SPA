import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ backgroundColor: '#282c34', padding: '15px' }}>
      <nav>
        <Link to="/" style={{ color: 'white', margin: '10px' }}>Home</Link>
        <Link to="/about" style={{ color: 'white', margin: '10px' }}>About</Link>
        <Link to="/product" style={{ color: 'white', margin: '10px' }}>Product</Link>
        <Link to="/shop" style={{ color: 'white', margin: '10px' }}>Shop</Link>
        <Link to="/contact" style={{ color: 'white', margin: '10px' }}>Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
