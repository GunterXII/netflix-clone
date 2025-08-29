import React, { useRef, useEffect, useState } from 'react';
import "./titleCards.css";
import cards_data from "../../assets/cards/Cards_data.js";
import { Link } from 'react-router-dom';

// ⚠️ Convenzione: i componenti React iniziano con MAIUSCOLA
const TitleCards = ({ title, category }) => {
  const cardsRef = useRef(); // riferimento al div che contiene le card
  const [apiData, setApiData] = useState([]); // stato per salvare i dati fetchati dall'API

  // Funzione per gestire lo scroll orizzontale con la rotellina del mouse
  function handleWheel(e) {
    e.preventDefault(); // previene lo scroll verticale standard
    cardsRef.current.scrollLeft += e.deltaY * -10; // muove le card orizzontalmente
  }

  // Opzioni per la fetch all'API di TMDB
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYjgyNmU4ZmFmOWRlNzQxZTlhMjVkNjdmZDk1MDZkMiIsIm5iZiI6MTc1NjM3NjkxMC45OTEwMDAyLCJzdWIiOiI2OGIwMmY0ZWEwYzQ5Mjc3NTYzOTBlZDgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.xno8GkFAMKX7PnK-gPN-mbmg1hWIE5d7Zbqv5gJ9TGg'
    }
  };

  useEffect(() => {
    // Fetch dei dati dai film in base alla categoria
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "top_rated"}?language=it-IT&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));

    const currentCards = cardsRef.current;
    currentCards.addEventListener("wheel", handleWheel); // aggiungo scroll orizzontale

    // Cleanup: rimuovo l'event listener quando il componente si smonta
    return () => {
      currentCards.removeEventListener("wheel", handleWheel);
    };
  }, []); // array vuoto = esegui solo al primo render

  return (
    <div className='title-cards'>
      {/* Titolo della sezione, default "Popolari su Netflix" */}
      <h2>{title ? title : "Popolari su Netflix"}</h2>

      {/* Lista orizzontale di card */}
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return (
            <Link 
              to={`/player/${card.id}`} 
              className="card" 
              key={index}
            >
              <img 
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} 
                alt={`Banner del film ${card.original_title}`} 
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default TitleCards;
