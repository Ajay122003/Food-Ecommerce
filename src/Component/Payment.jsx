import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('');
  const [showCardModal, setShowCardModal] = useState(false);

  if (!state || !state.cartItems || !state.user) {
    return <div className="container mt-5 text-danger">No order data found!</div>;
  }

  const { cartItems, user, gst, total } = state;
  const delivery = 30;

  const handlePaymentMethodChange = (value) => {
    setPaymentMethod(value);
    if (value === 'Card') setShowCardModal(true);
  };

  const handleCardPay = () => {
    setShowCardModal(false);
    navigate('/success'); 
  };

  return (
    <div className="container mt-5 bg-light p-4 rounded shadow">
      <h4 className="text-danger"> Order Summary</h4>
      {cartItems.map((item, index) => (
        <div className="d-flex justify-content-between" key={index}>
          <span>{item.quantity}x {item.name}</span>
          <span>₹{item.price * item.quantity}</span>
        </div>
      ))}
      <div className="d-flex justify-content-between mt-2">
        <span>Delivery</span><span>₹{delivery}</span>
      </div>
      <div className="d-flex justify-content-between">
        <span>GST</span><span>₹{gst}</span>
      </div>
      <hr />
      <div className="d-flex justify-content-between fw-bold text-danger">
        <span>Total</span><span>₹{total}</span>
      </div>

      <h5 className="text-danger mt-4"> Deliver To</h5>
      <p>{user.name}, {user.address}</p>

      <h5 className="text-danger mt-4"> Payment Method</h5>
      <div className="form-check">
        <input type="radio" name="pay" value="UPI" onChange={(e) => handlePaymentMethodChange(e.target.value)} />
        <label className="form-check-label ms-2">UPI</label>
      </div>
      <div className="form-check">
        <input type="radio" name="pay" value="Card" onChange={(e) => handlePaymentMethodChange(e.target.value)} />
        <label className="form-check-label ms-2">Card</label>
      </div>
      <div className="form-check">
        <input type="radio" name="pay" value="COD" onChange={(e) => handlePaymentMethodChange(e.target.value)} />
        <label className="form-check-label ms-2">Cash On Delivery</label>
      </div>
      <h5 className="text-danger mt-4"> Coupon Code</h5>
      <div className="d-flex gap-2">
        <input type="text" className="form-control" placeholder="Enter Code" />
        <button className="btn btn-outline-danger">Apply</button>
      </div>

      <button className="btn btn-danger w-100 mt-4" onClick={() => {
        if (paymentMethod === 'Card') {
          setShowCardModal(true);
        } else if (paymentMethod) {
          navigate('/success');
        } else {
          alert('Please select a payment method');
        }
      }}>
        Pay ₹{total} Now
      </button>

      
      <Modal show={showCardModal} onHide={() => setShowCardModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Enter Card Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Card Number</Form.Label>
              <Form.Control type="text" placeholder="1234 5678 9012 3456" />
            </Form.Group>
            <Form.Group className="mb-3 d-flex gap-2">
              <div className="w-50">
                <Form.Label>Expiry</Form.Label>
                <Form.Control type="text" placeholder="MM/YY" />
              </div>
              <div className="w-50">
                <Form.Label>CVV</Form.Label>
                <Form.Control type="password" placeholder="123" />
              </div>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCardModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleCardPay}>Pay Now</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Payment;
