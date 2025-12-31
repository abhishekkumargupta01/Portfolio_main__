import React, { useState } from "react";
import icon_img from "../../src/assets/icon.jpg";
import { Instagram, Twitter, Facebook, Github, Linkedin, MoreVertical } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div id="navbar" className="fixed top-0 left-0 w-full z-50 bg-gray-50 shadow-md">

      <div className="flex justify-between items-center px-6 py-4">


        <p className="text-2xl font-bold text-blue-600">ABHISHEK</p>

  
        <ul className="hidden md:flex gap-10 font-light cursor-pointer">
          <a href="#section">Home</a>
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </ul>


        <div className="hidden md:flex gap-5">
          <a href="https://www.instagram.com/abhishekk_.26/"><Instagram color="blue" size={20} /></a>
          <a href=""><Twitter color="blue" size={20} /></a>
          <a href="https://www.facebook.com/abhishekkr.gupta.5030"><Facebook color="blue" size={20} /></a>
          <a href="https://github.com/abhishekkumargupta01"><Github color="blue" size={20} /></a>
          <a href=""><Linkedin color="blue" size={20} /></a>
        </div>

      
        <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
          <MoreVertical size={28} />
        </div>

      </div>

  
      {open && (
        <div className="md:hidden bg-gray-50 px-6 pb-6 flex flex-col gap-4">

          <a href="#section">Home</a>
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>

          <div className="flex gap-5 pt-3 border-t">
            <Instagram color="blue" size={20} />
            <Twitter color="blue" size={20} />
            <Facebook color="blue" size={20} />
            <Github color="blue" size={20} />
            <Linkedin color="blue" size={20} />
          </div>

        </div>
      )}

    </div>
  );
};

export default Navbar;
