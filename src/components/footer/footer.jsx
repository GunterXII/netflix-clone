import React from 'react';
import "./footer.css";
import ytIcon from "../../assets/youtube_icon.png";
import twitterIcon from "../../assets/twitter_icon.png";
import instaIcon from "../../assets/instagram_icon.png";
import facebookIcon from "../../assets/facebook_icon.png";

// Il componente Footer deve iniziare con lettera maiuscola per React
const Footer = () => {
  return (
    <div className='footer'>
      {/* Sezione icone social */}
      <div className="footer-icons">
        <img src={ytIcon} alt="YouTube" />
        <img src={twitterIcon} alt="Twitter" />
        <img src={instaIcon} alt="Instagram" />
        <img src={facebookIcon} alt="Facebook" />
      </div>

      {/* Elenco link informativi tradotti in italiano */}
      <ul>
        <li>Descrizione Audio</li>
        <li>Centro Assistenza</li>
        <li>Carte Regalo</li>
        <li>Centro Media</li>
        <li>Relazioni con gli Investitori</li>
        <li>Offerte di Lavoro</li>
        <li>Termini di Utilizzo</li>
        <li>Privacy</li>
        <li>Avvisi Legali</li>
        <li>Preferenze Cookie</li>
        <li>Informazioni Aziendali</li>
        <li>Contattaci</li>
      </ul>

      {/* Copyright dinamico */}
      <p className='copyright'>
        © 1997-{new Date().getFullYear()} Netflix, Inc.
      </p>
    </div>
  )
}

// Export corretto con la prima lettera maiuscola
export default Footer;
