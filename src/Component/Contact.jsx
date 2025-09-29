import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import logoimages from "../assets/image/icon.jpg";


 function Contact() {
           
  return (
    <>
    <div className="py-5 bg-light" id="contact">
      <div className="container">
        <span className="mt-5"><i class="bi bi-arrow-left-circle"></i></span>
        <h2 className="text-center mb-4">Contact Us</h2>
        <p className="text-center mb-5">
          We'd love to hear from you! Please reach out with any questions or feedback.
        </p>
        <div className="row mb-4">
          <div className="col col-md-6">
            <iframe
              src="https://maps.google.com/maps?q=restaurant&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Map"
            ></iframe>
          </div>
          <div className="col col-md-6 ">
            <h5> Address</h5>
            <p>10th Street, Gandhipuram Tamilnadu - 634578</p>

            <h5> Phone</h5>
            <p>+91 98765 43210</p>

            <h5> Email</h5>
            <p>foodie@restan.com</p>

            <h5> Opening Hours</h5>
            <p>Mon - Sun: 8:00 AM to 9:00 PM</p>

            <div className="mt-3">
              <a href="#" className="me-3 text-decoration-none"> Facebook</a>
              <a href="#" className="me-3 text-decoration-none"> Instagram</a>
              <a href="#" className="text-decoration-none"> Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="row container">
          <div className="col col-md-12">
            <h4 className="mb-3">Send Us a Message</h4>
            <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label for="name" class="form-label">Your Name</label>
                <input type="text" class="form-control" id="name" placeholder="Enter your name" required />
              </div>
              <div className="col-md-6 mb-3">
                <label for="email" class="form-label">Email Address</label>
                <input type="email" class="form-control" id="email" placeholder="Enter your email" required />
              </div>
            </div>

            <div className="mb-3">
              <label for="message" class="form-label">Message</label>
              <textarea class="form-control" id="message" rows="4" placeholder="Write your message..." required></textarea>
            </div>

            <div className="text-center">
              
              <button type="submit" class="btn btn-primary px-4"> Send Message</button>
            </div>
          </form>
          </div>
        </div>
      </div>
    </div>

    <div className="footer mt-3 bg-dark text-light pt-5 pb-4">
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
    
    
     <footer className="bg-dark text-white text-center py-3 mt-1">
        <p>&copy; 2025 Foodie's Delight | All Rights Reserved</p>
      </footer>
    </>
  );
}

export default Contact