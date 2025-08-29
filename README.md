# Netflix Clone (React + Firebase + TMDB API)

💻 **Descrizione:**  
Clone di Netflix sviluppato in React, con autenticazione tramite Firebase e integrazione con l’API di The Movie Database (TMDB) per mostrare film e trailer dinamicamente.  

⚡ **Caratteristiche principali:**  
- Login e registrazione con email/password tramite Firebase Authentication  
- Accesso a pagine protette (`Home`, `Player`) con rotte dinamiche  
- Slider orizzontale dei film con scroll personalizzato  
- Visualizzazione trailer tramite iframe YouTube  
- Notifiche con `react-toastify`  
- Responsive design e Hero section con pulsanti interattivi  

🎨 **UI e UX:**  
- Navbar che cambia colore durante lo scroll  
- Hero section con immagine principale, titolo e pulsanti Play/Info  
- Card dinamiche per diverse categorie di film  

🔧 **Tecnologie utilizzate:**  
- React (hooks: useState, useEffect, useRef)  
- React Router v6  
- Firebase Authentication e Firestore  
- TMDB API  
- Vite  
- react-toastify  

📚 **Ispirazione:**  
Ispirato al tutorial di **GreatStack**, ma il progetto è stato personalizzato e arricchito con funzionalità extra.

🚀 **Come avviare il progetto localmente:**  
1. Clona il repository:  
```bash
git clone https://github.com/TUO_USERNAME/netflix-clone.git
cd netflix-clone
npm install
Crea un file .env nella root con le tue API key:VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
VITE_TMDB_API_KEY=...
npm run dev
