import React, { useState } from 'react';
import "./login.css";
import logo from '../../assets/logo.png';
import { login, signUp } from "../../firebase";
import { useNavigate } from "react-router";
import netflix_spinner from "../../assets/netflix_spinner.gif";

const Login = () => {
  const [signState, setSignState] = useState("Sign In"); // stato per capire se siamo in login o registrazione
  const [name, setName] = useState(""); // nome utente (solo per registrazione)
  const [email, setEmail] = useState(""); // email
  const [pwd, setPwd] = useState(""); // password
  const [loading, setLoading] = useState(false); // stato loading spinner
  const navigate = useNavigate(); // hook per navigare tra le pagine

  // Funzione per gestire login / registrazione
  const userAuth = async (e) => {
    e.preventDefault(); // previene il reload del form
    setLoading(true); // mostro lo spinner
    try {
      if (signState === "Sign In") {
        await login(email, pwd); // login
      } else {
        await signUp(name, email, pwd); // registrazione
      }
      navigate("/"); // reindirizzo alla home
    } catch (error) {
      console.error(error);
      alert(error.message); // qui puoi sostituire con toast per un messaggio più bello
    } finally {
      setLoading(false); // nascondo lo spinner
    }
  };

  return (
    <>
      {loading ? (
        <div className="login-spinner">
          <img src={netflix_spinner} alt="Caricamento..." />
        </div>
      ) : (
        <div className='login'>
          <img src={logo} alt="Logo Netflix" className='login-logo' />

          <div className="login-form">
            <h1>{signState === "Sign In" ? "Accedi" : "Registrati"}</h1>

            <form onSubmit={userAuth}>
              {/* Input nome solo per registrazione */}
              {signState === "Sign Up" && (
                <input 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  type="text" 
                  placeholder='Il tuo nome' 
                />
              )}

              <input 
                value={email} 
                type="email" 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder='Email' 
              />
              <input 
                value={pwd} 
                type="password" 
                placeholder='Password' 
                onChange={(e) => setPwd(e.target.value)} 
              />

              <button type="submit">{signState === "Sign In" ? "Accedi" : "Registrati"}</button>

              {/* Sezione aiuto / ricordami */}
              <div className="form-help">
                <div className="remember">
                  <input type="checkbox" id="remember" name="remember" />
                  <label htmlFor="remember">Ricordami</label>
                </div>
                <p>Hai bisogno di aiuto?</p>
              </div>
            </form>

            {/* Switch tra login e registrazione */}
            <div className="form-switch">
              {signState === "Sign In" ? (
                <p>Nuovo su Netflix? <span onClick={() => setSignState("Sign Up")}>Registrati ora</span></p>
              ) : (
                <p>Hai già un account? <span onClick={() => setSignState("Sign In")}>Accedi ora</span></p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
