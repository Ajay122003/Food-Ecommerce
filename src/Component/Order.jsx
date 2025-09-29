import React, { useState } from 'react';
import "bootstrap-icons/font/bootstrap-icons.css";
import { useNavigate } from 'react-router-dom';

const Order = ({ cartItems, setCartItems }) => {
  const [user, setUser] = useState({ name: '', phone: '', address: '' });
  const [note, setNote] = useState('');
  const navigate=useNavigate();
  

  const updateQuantity = (id, change) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
      )
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 30;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + gst;

  const Orderbook = () => {
    
    if (!user.name || !user.phone || !user.address) {
      alert('Please fill all delivery details');
      return;
    }
     navigate('/payment', {
    state: {cartItems,user,subtotal,gst,total}
     })
  };
  const removeFromCart = (id) => {
  setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Your Order</h2>

      {cartItems.map(item => (
        <div key={item.id} className="card mb-3 p-3 shadow-sm">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <img src={item.img} alt={item.name} width="100" className="rounded me-3" />
              <div>
                <h5>{item.name}</h5>
                <p>Price: ₹{item.price}</p>
                <div className="d-flex align-items-center gap-2">
                  <button className="btn btn-outline-danger" onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="btn btn-outline-success" onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(item.id)}> Remove</button>
                </div>
              </div>
            </div>
            <h5 className="text-end">₹{item.price * item.quantity}</h5>
          </div>
        </div>
      ))}

      <div className="mb-4">
        <label className="form-label">Special Instructions</label>
        <textarea
          className="form-control"
          rows="2"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g., No onion, extra spicy"
        ></textarea>
      </div>

      <div className="mb-4">
        <h5> Delivery Info</h5>
        <input className="form-control mb-2" placeholder="Name" value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Phone" value={user.phone} onChange={e => setUser({ ...user, phone: e.target.value })} />
        <input className="form-control" placeholder="Address" value={user.address} onChange={e => setUser({ ...user, address: e.target.value })} />
      </div>

      <div className="card p-3 bg-light mb-4">
        <h5> Order Summary</h5>
        <p>Subtotal: ₹{subtotal}</p>
        <p>Delivery: ₹{delivery}</p>
        <p>GST (5%): ₹{gst}</p>
        <hr />
        <h5>Total: ₹{total}</h5>
        <button className="btn btn-danger rounded-pill mt-3" onClick={Orderbook}>PLACE ORDER</button>
      </div>
    </div>
  );
};

export default Order;
