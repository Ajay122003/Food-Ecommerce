import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Booktable() {
  const [user, setUser] = useState({ name: '', phone: '', date: '', time: '', people: '', tabletype: '' });
  const navigate = useNavigate();

const book = (e) => {
   e.preventDefault();
  if (!user.name || !user.phone || !user.date || !user.time || !user.tabletype) {
    alert('Please fill all details');
    return;
  }

  const subtotal = user.people ? parseInt(user.people) * 200 : 0;

  navigate('/tablepayment', {
    state: { user, subtotal }
  });
};

   
  return (
    <div>
      <div  >
       <div className="container bg-white p-5  shadow  rounded mt-5" >
        <h2 className="text-center mb-4">Table Booking </h2>
        <form>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input className="form-control mb-2" placeholder="Name" value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone Number</label>
              <input className="form-control mb-2" placeholder="mobile" value={user.phone} onChange={e => setUser({ ...user, phone: e.target.value })} />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Date</label>
              <input className="form-control mb-2" type='date' placeholder="date" value={user.date} onChange={e => setUser({ ...user, date: e.target.value })} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Time</label>
              <input className="form-control mb-2" type='time' placeholder="time" value={user.time} onChange={e => setUser({ ...user, time: e.target.value })} />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Number of People</label>
              <input className="form-control mb-2" type='number' placeholder="people" value={user.people} onChange={e => setUser({ ...user, people: e.target.value })} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Table Preference</label>
              <select className="form-select" value={user.tabletype} onChange={e => setUser({ ...user, tabletype: e.target.value })}>
                <option value="">Select</option>
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>Private Room</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Special Requests</label>
            <textarea className="form-control" rows="3" placeholder="Any additional info..."></textarea>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary px-5"  onClick={book}>Book Now</button>
          </div>
        </form>
      </div>

      <div className="container mt-5">
        <h4 className="text-center mb-3">Find Us</h4>
        <div className="ratio ratio-16x9">
          <iframe
            src="https://maps.google.com/maps?q=restaurant&t=&z=13&ie=UTF8&iwloc=&output=embed"
            title="Map"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p>&copy; 2025 Foodie's Delight | All Rights Reserved</p>
      </footer>
      </div>
    </div>
  );
}

export default Booktable;
