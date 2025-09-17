import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import '../../styles/components/layout/Header.css';

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = localStorage.getItem("adminAuth") === "true"; // 👈 mismo nombre que en AdminLogin
      setIsLoggedIn(loggedIn);
    };

    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsLoggedIn(false);
    navigate("/"); // redirige al home
  };

  return (
    <header>
      <div className="container">
        <div className="holder d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <img src="/images/logo1.jpg" width="100" alt="Barberia" />
            <p className="h1 ms-3">Barberia</p>
          </div>

          <div className="mb-3">
            {isLoggedIn ? (
              <button onClick={handleLogout} className="btn btn-danger">
                <FontAwesomeIcon icon={faUser} /> Salir
              </button>
            ) : (
              <Link to="/login" className="btn btn-secondary">
                <FontAwesomeIcon icon={faUser} /> Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

