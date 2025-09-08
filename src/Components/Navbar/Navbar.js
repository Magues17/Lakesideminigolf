import React, { useEffect, useState, useRef } from 'react';
import './Navbar.css';
import logo from '../../assets/Lakeside/logo.jpg';
import menu_icon from '../../assets/edu/menu-icon.png';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const menuRef = useRef(null);

  // handle scroll for sticky header
  useEffect(() => {
    const onScroll = () => {
      setSticky(window.scrollY > 100);
      // also close mobile menu when scrolling
      if (mobileMenu) setMobileMenu(false);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenu]);

  // handle click outside to close menu
  useEffect(() => {
    const onClickOutside = (e) => {
      if (mobileMenu && menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenu(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [mobileMenu]);

  // toggle hamburger
  const toggleMenu = () => {
    setMobileMenu((open) => !open);
  };

  // close menu on link click
  const closeMenu = () => {
    if (mobileMenu) setMobileMenu(false);
  };

  const scrollProps = {
    smooth: true,
    duration: 500,
    offset: 13,
  };

  return (
    <nav className={`navbar ${sticky ? 'dark-nav' : ''}`}>
      {/* Logo */}
      <div className="nav-left">
        <img
          src={logo}
          alt="Logo"
          className="logo"
          onClick={() => window.location.reload()}
          style={{ cursor: 'pointer' }}
        />
      </div>

      {/* Menu */}
      <div className="nav-center">
        <ul ref={menuRef} className={mobileMenu ? 'menu open' : 'menu'}>
          <li><Link to="hero" smooth={true} duration={500} offset={-80} onClick={closeMenu}>Home</Link></li>
          <li><Link to="snowcones" smooth={true} duration={500} offset={-37} onClick={closeMenu}>Sno Balls</Link></li>
          <li><Link to="gallery" smooth={true} duration={500} offset={-90} onClick={closeMenu}>Group Inquiries</Link></li>
          <li><Link to="about" smooth={true} duration={500} offset={-100} onClick={closeMenu}>About</Link></li>

          {/* only shown inside mobile slide-out */}
          <li className="mobile-only">
            <Link to="contact" className="btn" {...scrollProps} onClick={closeMenu}>
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* Desktop contact + hamburger */}
      <div className="nav-right">
        <Link to="contact" className="btn desktop-only" {...scrollProps}>
          Contact Us
        </Link>
        <img
          src={menu_icon}
          alt="Menu Icon"
          className="menu-icon"
          onMouseDown={e => e.stopPropagation()} 
          onClick={toggleMenu}
        />
      </div>
    </nav>
  );
};

export default Navbar;
