import React, { useEffect, useRef } from 'react';
import "./navbar.css";
import logo from "../../assets/logo.png";
import searchIcon from "../../assets/search_icon.svg";
import bellIcon from "../../assets/bell_icon.svg";
import profileIcon from "../../assets/zoro.jpeg";
import caretIcon from "../../assets/caret_icon.svg";
import { logout } from '../../firebase';

const Navbar = () => {
  const navRef = useRef();

  // Effetto per cambiare lo sfondo della navbar al scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark"); // aggiunge sfondo scuro quando scroll > 80px
      } else {
        navRef.current.classList.remove("nav-dark"); // rimuove sfondo scuro se scroll < 80px
      }
    };

    window.addEventListener("scroll", handleScroll);

    // 🔑 cleanup quando il componente viene smontato
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className='navbar' ref={navRef}>
      {/* Sezione sinistra della navbar */}
      <div className="navbar-left">
        <img src={logo} alt="NETFLIX" />
        <ul>
          <li>Home</li>
          <li>Serie TV</li>
          <li>Film</li>
          <li>Novità e Popolari</li>
          <li>La Mia Lista</li>
          <li>Guarda per Lingua</li>
        </ul>
      </div>

      {/* Sezione destra della navbar */}
      <div className="navbar-right">
        <img src={searchIcon} alt="icona ricerca" className='icons' />
        <p>Bambini</p>
        <img src={bellIcon} alt="icona campanella" className='icons' />
        
        {/* Profilo e menu a tendina */}
        <div className="navbar-profile">
          <img src={profileIcon} alt="icona profilo" className='profile' />
          <img src={caretIcon} alt="icona freccia giù" />
          <div className="dropdown">
            <p onClick={() => { logout(); }}>Esci da Netflix</p> {/* Chiama la funzione logout() per uscire */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
