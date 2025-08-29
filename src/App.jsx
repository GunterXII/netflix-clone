import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/Home/home.jsx";
import Login from "./pages/login/login.jsx";
import Player from './pages/player/player';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from "./firebase";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // CSS necessario per i toast

const App = () => {
  const navigate = useNavigate();

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    const path = window.location.pathname;

    if (!user && path !== "/login") {
      // Se non loggato e non siamo già su login, reindirizza
      navigate("/login");
    }

    // Se loggato, non forziamo mai la home,
    // così il Player o altre pagine possono essere visitate
  });

  return () => unsubscribe();
}, [navigate]);


  return (
    <div>
      {/* Container per i toast notifiche */}
      <ToastContainer
        position="top-right"
        autoClose={3000}  // chiude automaticamente dopo 3 secondi
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      {/* Rotte principali dell'app */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/player/:id" 
          element={<Player />} 
        /> {/* 
          /player/ è statico
          :id è dinamico (URL parameter)
          Esempio: /player/123 o /player/movie-45
        */}
      </Routes>
    </div>
  );
}

export default App;
