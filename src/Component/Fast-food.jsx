import React from 'react';
import { Link } from 'react-router-dom';
import pf1 from '../assets/image/pf-1.jpg';
import pf2 from '../assets/image/pf-2.jpg';
import pf3 from '../assets/image/pf-3.jpg';
import pf4 from '../assets/image/pf-4.jpg';
import pf5 from '../assets/image/pf-5.jpg';
import pf6 from '../assets/image/pf-6.jpg';
import pf7 from '../assets/image/pf-7.jpg';
import pf8 from '../assets/image/pf-8.jpg';
import pf9 from '../assets/image/pf-9.jpg';
import pf10 from '../assets/image/pf-10.jpg';
import Navbar from './Navbar';


const Fastfood = ({ addToCart }) => {
  const menuItems = [
   { id: 201, name: 'Cheese Burger', price: 150, img: pf1},
   { id: 202, name: 'Veg Pizza', price: 200, img: pf2 },
   { id: 203, name: 'French Fries', price: 100, img: pf3 },
   { id: 204, name: 'Chicken Wrap', price: 150, img: pf4 },
   { id: 205, name: 'Paneer Sandwich', price: 150, img: pf5 },
   { id: 206, name: 'Spicy Tacos', price: 200, img: pf6 },
   { id: 207, name: 'Veg Roll', price: 120, img: pf7 },
   { id: 208, name: 'Grilled Sandwich', price: 450, img: pf8},
   { id: 209, name: 'Chicken Nuggets', price: 200, img:pf9 },
   { id: 210, name: 'Chocolate Donut', price: 180, img: pf10},
   { id: 211, name: 'Garlic Bread', price: 200, img: pf10}
  ];

  return (
    <>
    <Navbar/>
    <div className="container mt-5">
      <h2 className="text-center mb-4">Fast Food Items</h2>
      <div className="row g-4">
        {menuItems.map(item => (
          <div key={item.id} className="col-6 col-sm-6 col-md-3">
            <div className="card h-100 shadow-sm">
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

export default Fastfood;
