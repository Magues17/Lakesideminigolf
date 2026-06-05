import React, { useEffect, useState, useRef } from 'react';
import './Navbar.css';
import logo from '../../assets/Lakeside/logo.jpg';
import fbIcon from '../../assets/Lakeside/facebook.png';
import instaIcon from '../../assets/Lakeside/instagram.png';
import { Link, scrollSpy } from 'react-scroll';
import { useScrollDirection } from '../../hooks/useScrollDirection';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const menuRef = useRef(null);
  const scrollDirection = useScrollDirection();
  const navHidden = scrollDirection === 'down' && !mobileMenu;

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

  // initialize react-scroll spy so the active section is detected on first load
  useEffect(() => {
    scrollSpy.update();
  }, []);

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
    <nav className={`navbar ${sticky ? 'dark-nav' : ''} ${navHidden ? 'navbar--hidden' : ''}`}>
      {/* Logo */}
      <div className="nav-left">
        <div
          className="nav-logo-card"
          onClick={() => window.location.reload()}
          style={{ cursor: 'pointer' }}
        >
          <img
            src={logo}
            alt="Lakeside Mini Golf"
            className="nav-logo-img"
          />
        </div>
      </div>

      {/* Menu */}
      <div className="nav-center">
        <ul ref={menuRef} className={mobileMenu ? 'menu open' : 'menu'}>
          <li><Link to="hero" spy={true} activeClass="active" smooth={true} duration={500} offset={-80} onClick={closeMenu}>Home</Link></li>
          <li><Link to="snowcones" spy={true} activeClass="active" smooth={true} duration={500} offset={-37} onClick={closeMenu}>Sno Balls</Link></li>
          <li><Link to="gallery" spy={true} activeClass="active" smooth={true} duration={500} offset={-90} onClick={closeMenu}>Group Inquiries</Link></li>
          <li><Link to="about" spy={true} activeClass="active" smooth={true} duration={500} offset={-100} onClick={closeMenu}>About</Link></li>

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
        <div className="nav-social desktop-only">
          <a
            href="https://www.facebook.com/LakesideMiniGolf"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Facebook"
          >
            <img src={fbIcon} alt="" />
          </a>
          <a
            href="https://www.instagram.com/lakesideminigolf"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Instagram"
          >
            <img src={instaIcon} alt="" />
          </a>
        </div>
        <Link to="contact" className="btn desktop-only" {...scrollProps}>
          Contact Us
        </Link>
        <button
          type="button"
          className={`hamburger ${mobileMenu ? 'hamburger--open' : ''}`}
          onMouseDown={e => e.stopPropagation()}
          onClick={toggleMenu}
          aria-label={mobileMenu ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenu}
        >
          <span className="hamburger__line" />
          <span className="hamburger__line" />
          <span className="hamburger__line" />
        </button>
      </div>

      {mobileMenu && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setMobileMenu(false)}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

export default Navbar;
