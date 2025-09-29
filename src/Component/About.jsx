import React from 'react';
import './About.css'
import About5 from '../assets/image/About5.jpg';
import About1 from '../assets/image/About1.png';
import About2 from '../assets/image/About2.png';
import About3 from '../assets/image/About3.png';
import About4 from '../assets/image/About4.png';
import cheffs from '../assets/image/cheffs.png';
import Navbar from './Navbar';



function About() {
  return (
    <>
    <Navbar/>
    <div className="bg">
    <div className="container-fluid " >
      <h2 className="text-center mt-3 mb-3">ABOUT</h2>
      <div className="row mx-4 my-4 rounded about-bg align-items-center">
        <div className=" col-md-6  p-3 ">
          <img
            src={About5} 
            alt="Delicious food"
            className="img-fluid rounded "
          />
        </div>
        <div className=" col-md-6  ">
          <p className="fs-5">
            Welcome to <strong>Foodie Delight</strong>, your ultimate destination for mouth-watering meals! 
            From traditional South Indian flavors to modern fast-food cravings, we blend taste with hygiene 
            in every bite. Our chefs cook with love, using fresh farm-picked ingredients daily.
          </p>
          <ul>
            <li>✔ Fresh Ingredients</li>
            <li>✔ Hygiene & Quality</li>
            <li>✔ Friendly Ambience</li>
            <li>✔ Fast Delivery & Great Taste</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="row  mt-5">
          <div className=" col-6 col-md-3 columns p-5 text-center">
              <img
                className="img-fluid  "
                src={About1}
              />
              <strong className="mt-2">FREE SHIPPING ON FIRST ORDER</strong>
              <p>sign up for updates and get free shipping</p>
          </div>

          <div className="col-6 col-md-3  p-5  columns text-center">
              <img
                className="img-fluid  "
                src={About2}
              />
              <strong  className="mt-2">30 MINUTES DELIVERY</strong>
              <p>Everything you order will be quickly delivered to your door</p>
          </div>

          <div className=" col-6 col-md-3 p-5  columns text-center">
            <img
                className="img-fluid "
                src={About3}
              />
              <strong  className="mt-2">BEST QUALITY QUARANTEE</strong>
              <p>We use only the best ingredi - ends to cook the tasty fresh food for you</p>
          </div>

          <div className="col-6 col-md-3  p-5  columns text-center">
            <img
                className="img-fluid  "
                src={About4}
              />
              <strong  className="mt-2">VARIETY OF DISHES</strong>
              <p>In our menu yul'll find a wide variety dishe,desserts,and drinks</p>
          </div>
    </div>
    <h1 className="text-center mt-3">KITCHEN KINGS</h1>
    <div className="row ms-5 me-5 mt-3">
      <div className="col">
         <img
          className="img-fluid  "
          src={cheffs}
        />
       
      </div>
      
    </div>
    </div>

     <footer className="bg-dark text-white text-center py-3 mt-5">
        <p>&copy; 2025 Foodie's Delight | All Rights Reserved</p>
      </footer>
    </>

  );
}

export default About;


