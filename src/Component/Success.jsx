
import './Success.css'; 
import { useNavigate } from 'react-router-dom';
import React, { useEffect } from 'react';

const Success = () => {
  const navigate = useNavigate();

  useEffect(() => {
    sessionStorage.setItem("visited", "true"); 

    const timer = setTimeout(() => {
      navigate('/home'); 
    }, 2700);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
      <div className="checkmark-circle">
        <div className="checkmark">$</div>
      </div>
      <div className="success-text mt-4">Payment Successful!</div>
    </div>
  );
};
export default Success;
