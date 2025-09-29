
import React, { useEffect } from 'react';
import './Home.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Offer from "./Offer";
import logoimages from "../assets/image/icon.jpg";
import Navbar from "./Navbar";
import pv1 from '../assets/image/pv-1.jpg';
import pv2 from '../assets/image/pv-2.jpg';
import pv3 from '../assets/image/pv-3.jpg';
import pn6 from '../assets/image/pn-6.jpg';
import pn7 from '../assets/image/pn-7.jpg';
import pn8 from '../assets/image/pn-8.jpg';
import pf1 from '../assets/image/pf-1.jpg';
import pf2 from '../assets/image/pf-2.jpg';
import pf3 from '../assets/image/pf-3.jpg';
import pf4 from '../assets/image/pf-4.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';


const logos = [pv1, pv2, pf1, pf2, pf3, pf4, pn8, pn7, pv3, pn6];


function Home () {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

    
  return (
    <>
    
     <Navbar/>

    <section className="banner-section">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6 banner-content text-center text-md-start mb-4 mb-md-0">
          <h1>SPECIAL OFFER</h1>
          <h2>CHEESE BURGER</h2>
          <p className="my-3 "style={{color:'white'}}>
            Hot, fresh & loaded with cheese — grab your favorite pizza and get another absolutely FREE!  
            Limited time only. Order now and treat yourself!
          </p>
          <a href="#" class="btn btn-danger btn-lg order-btn">ORDER NOW</a>
        </div> 
      </div>
    </div>
  </section>
      
      <div className='text-center my-5 ' data-aos="fade-up">
        <h1>POPULAR FOODS</h1>
        </div>
      <div className="brand-section py-3 mb-5">
      <div className="container">
        <div className="logos">
          <div className="logos-slide">
            {logos.map((logo, idx) => (
              <img
                key={idx}
                src={logo}
                alt=""
                className="logo-img rounded"
              />
            ))}
            {logos.map((logo, idx) => (
              <img
                key={`dup-${idx}`}
                src={logo}
                alt=""
                className="logo-img"
              />
            ))}
          </div>
        </div>
      </div>
    </div>

 

  
     
    <Offer/>

    <div className="footer mt-5 bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          <div className="col">
            <h2 className="fw-bold text-white d-flex align-items-center">
              <img
                src={logoimages}
                alt="Logo"
                className="img-fluid me-2"
                style={{ height: "40px" }}
              />
              Foodie
            </h2>
            <p>Discover culinary delights, recipes and inspiration in our food haven.</p>
            <p><strong>MON - FRI:</strong> 8:00AM - 6:00PM</p>
            <p><strong>SATURDAY:</strong> 9:00AM - 5:00PM</p>
          </div>
          <div className="col">
            <h5 className="text-white">Explore</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Company Profile</a></li>
              <li><a href="#" className="text-light text-decoration-none">About</a></li>
              <li><a href="#" className="text-light text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-light text-decoration-none">Career</a></li>
              <li><a href="#" className="text-light text-decoration-none">Features</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>
          <div className="col">
            <h5 className="text-white">Contact Info</h5>
            <p><i className="bi bi-geo-alt me-2"></i>10th Street, Gandhipuram<br />Tamilnadu - 634578</p>
            <p><i className="bi bi-telephone me-2"></i>+6889085090<br />+7678048958</p>
            <p><i className="bi bi-envelope me-2"></i>foodie@restan.com</p>
          </div>
          <div className="col">
            <h5 className="text-white">Newsletter</h5>
            <p>Join our subscribers list to get the latest news and special offers.</p>
            <div className="input-group mb-2">
              <input type="text" className="form-control" placeholder="Your Email" />
              <button className="btn btn-danger" type="button">Subscribe →</button>
            </div>
            <h6 className="mt-3">Social Media:</h6>
            <div className="social-icons d-flex gap-3 mt-2 fs-5">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <footer className="bg-dark text-white text-center py-3 mt-1 ">
        <p>&copy; 2025 Foodie's Delight | All Rights Reserved</p>
      </footer>
    </>
  );
};

export default Home;
