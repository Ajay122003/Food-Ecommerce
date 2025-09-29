 import React from 'react';
import { Link } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";
import pv1 from '../assets/image/pv-1.jpg';
import pv2 from '../assets/image/pv-2.jpg';
import pv3 from '../assets/image/pv-3.jpg';
import pv4 from '../assets/image/pv-4.jpg';
import pv5 from '../assets/image/pv-5.jpg';
import pv6 from '../assets/image/pv-6.jpg';
import pv7 from '../assets/image/pv-7.jpg';
import pv8 from '../assets/image/pv-8.jpg';
import pv9 from '../assets/image/pv-9.jpg';
import pv10 from '../assets/image/pv-10.jpg';
import Navbar from './Navbar';




const Veg = ({ addToCart }) => {
  const menuItems = [
    { id: 1, name: 'Veg Biryani', price: 120, img: pv1 },
    { id: 2, name: 'Veg Pizza', price: 200, img: pv2 },
    { id: 3, name: 'Masala dosa', price: 80, img: pv3 },
    { id: 4, name: 'Veg chilli parotta', price: 100, img: pv4},
    { id: 5, name: 'Sambar Rice', price: 70, img: pv5 },
    { id: 6, name: 'Chappati', price: 100, img: pv6 },
    { id: 7, name: 'Carrot Upma', price: 60, img: pv7 },
    { id: 8, name: 'Paneer dosa', price: 100, img: pv8 },
    { id: 9, name: 'Veg kothu parotta', price: 100, img: pv9 },
    { id: 10, name: 'Onion uthappam', price: 80, img: pv10 },
    { id: 11, name: 'Idiyappam', price: 50, img: '/images/roll.jpg' },
  ];

  return (
    <>
    <Navbar/>
    <div className="container mt-5">
      <h2 className="text-center mb-4">Veg Food Items</h2>
      <div className="row g-4">
        {menuItems.map(item => (
          <div key={item.id} className="col-6 col-sm-6 col-md-3">
            <div className="card h-80 shadow-sm">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5>{item.name}</h5>
                <p>₹{item.price}</p>
                <button className="btn btn-outline-success w-100" onClick={() => addToCart(item)}>Add to Order</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Veg;
