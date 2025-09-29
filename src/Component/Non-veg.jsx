import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import pn1 from '../assets/image/pn-1.jpg';
import pn2 from '../assets/image/pn-2.jpg';
import pn3 from '../assets/image/pn-3.jpeg';
import pn4 from '../assets/image/pn-4.jpg';
import pn5 from '../assets/image/pn-5.jpg';
import pn6 from '../assets/image/pn-6.jpg';
import pn7 from '../assets/image/pn-7.jpg';
import pn8 from '../assets/image/pn-8.jpg';
import pn9 from '../assets/image/pn-9.jpg';
import pn10 from '../assets/image/pn-10.jpg';
import pn11 from '../assets/image/pn-11.jpg';



const Nonveg = ({ addToCart }) => {
  const menuItems = [
    { id: 101, name: 'Chicken Biryani', price: 150, img: pn1 },
    { id: 102, name: 'Mutton Biryani', price: 200, img: pn2 },
    { id: 103, name: 'Chicken 65', price: 100, img: pn3 },
    { id: 104, name: 'Egg Biryani', price: 150, img: pn4 },
    { id: 105, name: 'Fish Biryani', price: 150, img: pn5 },
    { id: 106, name: 'Chicken Mancurian', price: 200, img: pn6 },
    { id: 107, name: 'Chicken Kothu Parotta', price: 120, img: pn7 },
    { id: 108, name: 'Grilled Chicken', price: 450, img: pn8 },
    { id: 109, name: 'Chettinad Chicken Curry', price: 200, img: pn9 },
    { id: 110, name: 'Butter Chicken', price: 180, img: pn10},
    { id: 111, name: 'Mutton curry', price: 200, img: pn11},
  ];

  return (
    <>
    <Navbar/>
    <div className="container mt-5">
      <h2 className="text-center mb-5">Non-Veg Food Items</h2>
      <div className="row g-4">
        {menuItems.map(item => (
          <div key={item.id} className="col-6 col-md-3 col-sm-6">
            <div className="card h-100 shadow-sm">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5>{item.name}</h5>
                <p>₹{item.price}</p>
                <button className="btn btn-outline-success w-100" onClick={() => addToCart(item)}>Add to order</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Nonveg;
