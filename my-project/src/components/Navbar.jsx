import React from "react";
import {Menu, X} from "lucide-react";
import {useState} from "react";

import { navItems } from "../constants";


const Navbar = () => {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    const toggleNavbar = () => {
        setMobileDrawerOpen(!mobileDrawerOpen)
    };
  return (
    <nav className="sticky top-0 z-50 bg-black py-4 border-b border-white">
      <div className="container px-4 mx-auto flex justify-between items-center">
  {/* Left side - Logo */}
  <div className="flex items-center">
    <img className="h-10 w-10 mr-2" src="logo.png" alt="logo" />
    <span className="text-xl tracking-tight">VitualR</span>
  </div>

  {/* Center - Nav links */}
  <ul className="hidden lg:flex space-x-12">
    {navItems.map((item, index) => (
      <li key={index}>
        <a href={item.href}>{item.label}</a>
      </li>
    ))}
  </ul>

  {/* Right side - Buttons */}
  <div className="hidden lg:flex items-center space-x-6">
    <a href="#" className="py-2 px-3 border rounded-md">
      Sign In
    </a>
    <a
      href="#"
      className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
    >
      Create an account
    </a>
  </div>
  <div className="lg:hidden md:flex flex-col justify-end">
    <button onClick={toggleNavbar}>
        {mobileDrawerOpen ? <X/> : <Menu />}
    </button>
  </div>
</div>
{mobileDrawerOpen && (
    <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center item-center lf:hidden">
        <ul>
            {navItems.map((item, index) => (
                <li key={index} className="py-4">
                    <a href={item.href}>{item.label}</a>
                </li>
            ))}
        </ul>
        <div className="flex space-x-6">
            <a href="#" className="py-2 px-3 border rounded-md">
                Sign In
            </a>
            <a href="#" className="py-2 px-3 rounded-md
            bg-gradient-to-r
            from-orange-500 to-orange-800">
                 Create an account
            </a>
        </div>
    </div>
    
)}

    </nav>
  );
};

export default Navbar;
