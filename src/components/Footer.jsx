import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Name */}
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">SPAREGO</h2>
          <p className="text-sm">
            Your trusted source for quality spare parts and accessories.  
            Built for reliability and speed.
          </p>

          {/* Optional social icons */}
          <div className="flex gap-4 mt-4">
            <FaFacebookF className="hover:text-red-600 cursor-pointer" />
            <FaTwitter className="hover:text-red-600 cursor-pointer" />
            <FaInstagram className="hover:text-red-600 cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-red-600 cursor-pointer">Home</li>
            <li className="hover:text-red-600 cursor-pointer">Shop</li>
            <li className="hover:text-red-600 cursor-pointer">About</li>
            <li className="hover:text-red-600 cursor-pointer">Blog</li>
            <li className="hover:text-red-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2">
            <li className="hover:text-red-600 cursor-pointer">Account</li>
            <li className="hover:text-red-600 cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-red-600 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-red-600 cursor-pointer">Terms of Use</li>
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Get in Touch</h3>
          <p>Email: support@sparego.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Timing: Mon–Sat 9:00 AM – 6:00 PM</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm">
        <p>© 2025 SpareGo. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
