import React from 'react';
import { useCart } from '../Context/context';
import { NavLink, Link} from 'react-router-dom';
import { Menu, ShoppingCart } from 'lucide-react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Navbar() {
  useGSAP(() => {
    var tl = gsap.timeline();

    tl.from("#navbar", {
      y: -20,
      duration: 0.5,
      delay: 0.2,
      opacity: 0,
    });
    tl.from("#mainH", {
      y: -20,
      duration: 0.5,
      delay: 0.1,
      opacity: 0,
    });
    tl.from("#nav-links", {
      y: -20,
      duration: 0.5,
      delay: 0.1,
      opacity: 0,
      stagger: 0.3,
    });

  }, []);


  const { getTotalItems, toggleCart, toggleSidebar} = useCart();

  const linkStyle ='text-[2vmin] px-3 py-1 rounded-lg transition duration-200 hover:bg-gray-200'
  const activeStyle = 'bg-black text-white'

  return (
    <div id='navbar' className="bg-white px-6 py-3  pl-[3vmin] pr-[3vmin]  mb-[5vmin] sticky top-0 z-5 bg-gradient-to-r from-white via-gray-100 to-white shadow">
      <div className="flex justify-between m-3">
        <div className="flex justify-center items-center sm:hidden ">
          <button onClick={toggleSidebar}>
            < Menu size={22}/>      
          </button>
        </div>

        <Link to='/' id='mainH' className="flex justify-center items-center cursor-pointer text-[3vmin] font-pacifico"><span className='text-xl'>Kohinoor</span><span className="text-red-500 text-xl">Toppings</span></Link>

        <div id='nav-links' className="hidden gap-10 text-[1.8vmin] p-1 lg:flex justify-center items-center font-">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ''}`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ''}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ''}`
            }
          >
            Contact Us
          </NavLink>
        
          <Link to={"/shop"}>
            <button onClick={toggleCart} className="h-[8vmin] w-[8vmin] relative hover:scale-102 transition-transform cursor-pointer">
              <img src="/Cart.png" alt="icon" />{getTotalItems() > 0 && (
              <span className='absolute -bottom-0.5 -left-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold'>
              {getTotalItems()}
              </span>
            )}</button>
          </Link>
        </div>

        <div className="flex justify-center items-center sm:hidden relative">
          <Link to={'/shop'}>
          <button onClick={toggleCart}>
            < ShoppingCart size={22}/>
            {/* <img src="/Shopicon.png" alt="icon" /> */}
              {getTotalItems() > 0 && (
                <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px] '>
                  {getTotalItems()}
                </span>
              )}
          </button>
          </Link>
        </div>
      </div>
    </div>
  );

}
