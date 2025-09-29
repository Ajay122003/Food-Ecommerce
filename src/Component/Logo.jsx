
import { useNavigate } from 'react-router-dom';
import React, { useEffect } from 'react';
import './Logo.css';
import logoimages from "../assets/image/icon.jpg";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Logo = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 2300,
      once: true,
    });

    sessionStorage.setItem("visited", "true");

    const timer = setTimeout(() => {
      navigate('/home');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="logo-container">
      <img
        src={logoimages}
        className="logo"
        alt="Logo"
        data-aos="flip-up"
      />
      <h1 className="logo-heading" data-aos="fade-left">Welcome to foodie!</h1>
    </div>
  );
};

export default Logo;
