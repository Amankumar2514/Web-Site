import React,{useState,useEffect} from "react";
import './Navbar.css'
import Logo from '../assets/svg.svg'
import {Link} from "react-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
const Navbar = () => {

  
  // Mobile Menu
  const [sidenav, setSidenav] = useState(false);

  //Desktop Fixed Menu
   
  const [sticky, setSticky] = useState(false);


    // Mobile Icon
  const barMenu = (<FontAwesomeIcon icon={faBars} className="text-2xl text-white" />);

  // sideNavbar function 

  const sidenavShow = () => {
    setSidenav(!sidenav);
  }

  // Scroll Fixed Navbar Function

  useEffect( () => {
    const handelScroller = () =>{
      setSticky(window.scrollY >20)
    }
    
    window.addEventListener('scroll', handelScroller);
    return () => window.removeEventListener('scroll', handelScroller);
    
  },[]);

  return (
    <>
    <header id="site_header" className={` ${sticky ? "sticky" : ''}`}>
      <div className="container">
        <nav className="navbar" id="Navbar"> 
          <div className="navbar_brand">
            <Link to = "/">
              <img
                src={Logo}
                alt="Logo"
                className="size  h-20 md:h-20 w-auto object-contain text-white"
              />
            </Link>
          </div>
          <div className="navbar_toggle" onClick={sidenavShow}>{barMenu}</div>
          <div className={`menu_items ${sidenav === true ? 'active' :'' }`}>
            <ul>
              <li>
                <Link activeClass ="active" to="home" spy={true} smooth={true}>
                  Home
                </Link>
              </li>
              <li>
                <Link  to="about" spy={true} smooth={true}>
                  About
                </Link>
              </li>
              <li>
                <Link to="services" spy={true} smooth={true}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="blog" spy={true} smooth={true}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="contact" spy={true} smooth={true}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
                </>
  );
};


export default Navbar;
