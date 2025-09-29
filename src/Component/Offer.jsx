import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Offer.css'
import "bootstrap-icons/font/bootstrap-icons.css";



function Offer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 326,
    hours: 11,
    minutes: 44,
    seconds: 26,
  });

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours -= 1;
            } else {
              hours = 23;
              if (days > 0) {
                days -= 1;
              } else {
                clearInterval(countdown);
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  return (
    <>
      <div className="row  w-100 text-center  offer-bg">
        <div className="col-12 d-flex flex-column justify-content-center align-items-center">
          <p className="text-warning fw-bold">
            <i className="bi bi-bag-fill"></i> SPECIAL OFFER <i className="bi bi-bag-fill"></i>
          </p>
          <h2 className="fw-bold mb-4">Get 30% Discount Every Item</h2>

          <div className="d-flex  gap-4 mb-4">
            {['days', 'hours', 'minutes', 'seconds'].map((unit, idx) => (
              <div key={idx} className="bg-warning text-dark p-3 rounded">
                <h3 className="mb-0">{timeLeft[unit]}</h3>
                <small className="text-uppercase">{unit}</small>
              </div>
            ))}
          </div>

          <button className="btn btn-danger px-4 py-2">
            ORDER NOW <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
      </>
  );
}

export default Offer;
