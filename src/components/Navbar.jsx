import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from "../assets/unnamed.png"   // adjust path if needed


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (link, path) => {
    setActiveLink(link);
    setIsMenuOpen(false);
    if (path) {
      navigate(path);
    }
  };

  const handleLoginClick = () => {
    navigate('/login');
    setIsMenuOpen(false);
  };

  const handleRegisterClick = () => {
    navigate('/signup');
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="logo-section" onClick={() => navigate('/')}>
          <img src={logo} alt="GCETTS Logo" className="logo-img" />
          <div className="logo-text">GCETTS</div>
        </div>

        {/* Navigation Links */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a 
            href="#home" 
            className={`nav-link ${activeLink === 'home' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('home', '/'); }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`nav-link ${activeLink === 'about' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('about', '/about'); }}
          >
            About
          </a>
          <a 
            href="#departments" 
            className={`nav-link ${activeLink === 'departments' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('departments', '/departments'); }}
          >
            Departments
          </a>
          <a 
            href="#admissions" 
            className={`nav-link ${activeLink === 'admissions' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('admissions', '/admissions'); }}
          >
            Admissions
          </a>
          <a 
            href="#contact" 
            className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('contact', '/contact'); }}
          >
            Contact
          </a>
        </div>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button className="btn-secondary" onClick={handleLoginClick}>Login</button>
          <button className="btn-primary" onClick={handleRegisterClick}>Register</button>
          <div className="menu-icon" onClick={toggleMenu}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <a 
            href="#home" 
            className={`mobile-link ${activeLink === 'home' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('home', '/'); }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`mobile-link ${activeLink === 'about' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('about', '/about'); }}
          >
            About
          </a>
          <a 
            href="#departments" 
            className={`mobile-link ${activeLink === 'departments' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('departments', '/departments'); }}
          >
            Departments
          </a>
          <a 
            href="#admissions" 
            className={`mobile-link ${activeLink === 'admissions' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('admissions', '/admissions'); }}
          >
            Admissions
          </a>
          <a 
            href="#contact" 
            className={`mobile-link ${activeLink === 'contact' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('contact', '/contact'); }}
          >
            Contact
          </a>
          <div className="mobile-actions">
            <button className="btn-secondary" onClick={handleLoginClick}>Login</button>
            <button className="btn-primary" onClick={handleRegisterClick}>Register</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;