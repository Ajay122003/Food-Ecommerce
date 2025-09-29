import { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar'
import { Route, Routes ,Navigate } from 'react-router-dom'
import About from './Component/About'
import Contact from './Component/Contact'
import Veg from './Component/Veg'
import Home from './Component/Home'
import Booktable from './Component/Booktable'
import Nonveg from './Component/Non-veg'
import Fastfood from './Component/Fast-food'
import Order from './Component/Order'
import Logo from './Component/Logo'
import Payment from './Component/Payment'
import Tablepayment from './Component/Tablepayment'

import Success from './Component/Success'




  const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems(prev => {
      const exists = prev.find(p => p.id === item.id);
      if (exists) {
        return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };
 
   
  return (
    <>
    
      <Routes>
        <Route path="/" element={<Logo/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="Menu/veg" element={<Veg addToCart={addToCart}/>}/>
        <Route path="Menu/Non-veg" element={<Nonveg addToCart={addToCart}/>}/>
        <Route path="Menu/Fast-food" element={<Fastfood addToCart={addToCart}/>}/>
        <Route path="/order" element={<Order  cartItems={cartItems} setCartItems={setCartItems} />} />
        <Route path="/payment" element={<Payment />}/>
        <Route path="/tablepayment" element={<Tablepayment />}/>
        <Route path="/success" element={<Success />}/>
        <Route path="booktable" element={<Booktable/>}/>
      </Routes>

    </>
  )
}

export default App
