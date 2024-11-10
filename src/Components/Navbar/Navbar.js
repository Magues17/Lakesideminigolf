import React, { useEffect, useState } from 'react'
import './Navbar.css' 
import logo from '../../assets/churchlogo.png'
import menu_icon from '../../assets/edusity/menu-icon.png'
import { Link } from "react-scroll"


const Navbar = () => {

    const [sticky, setSticky] = useState(false);

    useEffect(()=>{
      window.addEventListener('scroll', ()=>{
        window.scrollY > 700 ? setSticky(true) : setSticky(false);
    })
    },[]);

    const[mobileMenu, setMobileMenu] = useState(false);

    const toggleMenu = ()=>{
      mobileMenu? setMobileMenu(false) : setMobileMenu(true);
    }

  return (

    <nav className={`container ${sticky? 'dark-nav' : ''}`}> 
        <img src={logo} alt='' className='logo'/>
        <ul className={mobileMenu?"":"hide-mobile-menu"}>
            <li><Link to="hero" smooth={true} offset={0} durtion={500}>Home</Link></li>
            <li><Link to="program" smooth={true} offset={-260} durtion={500}>Programs</Link></li>
            <li><Link to="about" smooth={true} offset={-150} durtion={500}>About Church</Link></li>
            <li><Link to="church" smooth={true} offset={-260} durtion={500}>Gallery</Link></li>
            <li><Link to="testimonials" smooth={true} offset={-260} durtion={500}>Testimonials</Link></li>
            <li><Link to="contact" smooth={true} offset={-260} durtion={500} className='btn'>Contact Us</Link></li>
        </ul>
        <img src={menu_icon} alt=''className='menu-icon' onClick={toggleMenu}/>
    </nav>

  )
}
export default Navbar