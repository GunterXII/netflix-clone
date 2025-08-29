import React from 'react';
import "./home.css";
import Navbar from '../../components/navbar/navbar.jsx';
import heroBanner from '../../assets/hero_banner.jpg';
import heroTitle from '../../assets/hero_title.png';
import playIcon from '../../assets/play_icon.png';
import infoIcon from '../../assets/info_icon.png';
import TitleCards from '../../components/titleCards/titleCards.jsx';
import Footer from '../../components/footer/footer.jsx'; // corretto il nome

const Home = () => {
  return (
    <div className='home'>
      {/* Navbar principale */}
      <Navbar/>

      {/* Hero section */}
      <div className="hero">
        <img src={heroBanner} alt="banner principale" className='banner-img'/>
        <div className="hero-caption">
          <img src={heroTitle} alt="titolo principale" className='caption-img'/>
          <p>
            Scoprendo i suoi legami con un antico ordine segreto, un giovane che vive nella moderna Istanbul intraprende una missione per salvare la città da un nemico immortale.
          </p>

          {/* Pulsanti hero */}
          <div className="hero-btns">
            <button className='btn'>
              <img src={playIcon} alt="icona play" />Riproduci
            </button>
            <button className='btn dark-btn'>
              <img src={infoIcon} alt="icona informazioni" />Maggiori Info
            </button>
          </div>

          {/* Card di anteprima principale */}
          <TitleCards/>
        </div>
      </div>

      {/* Altre sezioni di card */}
      <div className="more-cards">
        <TitleCards title="Film di successo" category="top_rated"/>
        <TitleCards title="Solo su Netflix" category="popular"/>
        <TitleCards title="Prossimamente" category="upcoming"/>
        <TitleCards title="Argomenti per te" category="now_playing"/>
      </div>

      {/* Footer */}
      <Footer/>
    </div>
  );
}

export default Home;
