import React, { useEffect, useState } from 'react';
import "./player.css";
import backArrow from "../../assets/back_arrow_icon.png";
import { useParams, Link } from 'react-router-dom';

const Player = () => {
  const { id } = useParams(); // id del film passato dalla rotta "/player/:id"
  
  // Stato per salvare i dettagli del video
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

  // Opzioni per la fetch all'API di TMDB
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYjgyNmU4ZmFmOWRlNzQxZTlhMjVkNjdmZDk1MDZkMiIsIm5iZiI6MTc1NjM3NjkxMC45OTEwMDAyLCJzdWIiOiI2OGIwMmY0ZWEwYzQ5Mjc3NTYzOTBlZDgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.xno8GkFAMKX7PnK-gPN-mbmg1hWIE5d7Zbqv5gJ9TGg'
    }
  };

  useEffect(() => {
    // Fetch dei video del film specifico
    const fetchVideo = async () => {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=it-IT`, options);
        const data = await response.json();
        if(data.results && data.results.length > 0){
          setApiData(data.results[0]); // prendo solo il primo video disponibile
        } else {
          console.warn("Nessun video trovato per questo film");
        }
      } catch (error) {
        console.error("Errore nel fetch dei video:", error);
      }
    };

    fetchVideo();
  }, [id]);

  return (
    <div className='player'>
      {/* Bottone per tornare alla home */}
      <Link to={"/"}>
        <img src={backArrow} alt="Torna indietro" />
      </Link>

      {/* Video YouTube */}
      {apiData.key ? (
        <iframe
          src={`https://www.youtube.com/embed/${apiData.key}`}
          frameBorder="0"
          width="90%"
          height="90%"
          title="Trailer"
          allowFullScreen
        ></iframe>
      ) : (
        <p>Nessun trailer disponibile</p>
      )}

      {/* Info sul video */}
      <div className="player-info">
        <p>{apiData.published_at ? apiData.published_at.slice(0, 10) : "Data non disponibile"}</p> {/* formato YYYY-MM-DD */}
        <p>{apiData.name || "Titolo non disponibile"}</p>
        <p>{apiData.type || "Tipo non disponibile"}</p>
      </div>
    </div>
  );
}

export default Player;
