import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Navbar.css'
import logoimages from "../assets/image/icon.jpg"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "bootstrap-icons/font/bootstrap-icons.css";




const Navbar = () => {
  useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }, []);

 
  return (
     <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow px-3 py-2 w-100" >
       <div className="container-fluid ">
         <Link className="navbar-brand d-flex align-items-center" to="/">
           <img
             src={logoimages}
             alt="Logo"
             className="img-fluid me-2"
             data-aos="flip-up"
             style={{ height: "40px" }}
           />
           <span className="title fw-bold fs-4">Foodie</span>
         </Link>
         <button
           className="navbar-toggler "
           type="button"
           data-bs-toggle="collapse"
           data-bs-target="#navbarSupportedContent"
           aria-controls="navbarSupportedContent"
           aria-expanded="false"
           aria-label="Toggle navigation"
         >
           <span ><i class="bi bi-list"></i></span>
         </button>
         <div className="collapse navbar-collapse" id="navbarSupportedContent">
           <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
             <li className="nav-item pe-5">
               <Link className="nav-link fw-bold" to="/">Home</Link>
             </li>
             <li className="nav-item pe-5">
               <Link className="nav-link fw-bold" to="/about">About</Link>
             </li>
             <li className="nav-item dropdown pe-5">
               <Link
                 className="nav-link dropdown-toggle fw-bold"
                 to="#"
                 id="navbarDropdown"
                 role="button"
                 data-bs-toggle="dropdown"
                 aria-expanded="false"
               >
                 Menu
               </Link>
               <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                 <li>
                   <Link className="dropdown-item" to="/menu/veg">Veg</Link>
                 </li>
                 <li>
                   <Link className="dropdown-item" to="/menu/non-veg">Non-Veg</Link>
                 </li>
                 <li>
                   <Link className="dropdown-item" to="/menu/fast-food">Fast-Food</Link>
                 </li>
               </ul>
             </li>
             <li className="nav-item">
               <Link className="nav-link fw-bold" to="/contact">Contact</Link>
             </li>
           </ul>
            <div className=" text-center pe-3">
             <Link to="/order" className="btn btn-danger rounded-pill"><i class="bi bi-cart"></i></Link>
           </div>
           <div className="d-flex  rounded-pill" style={{border:' none',backgroundColor:' #FFC107',fontSize: '1.1rem',fontWeight: 'bold'}}>
             <Link to="/booktable" className="btn px-4 ">
               BOOK TABLE
             </Link>
           </div>
         </div>
        
       </div>
     </nav>


    
  );
};
export default Navbar;
