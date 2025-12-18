import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center space-y-5">
        {/* Logo */}
        <h2 className="text-2xl font-bold">
          <span className="text-blue-600">Auction</span>
          <span className="text-yellow-500">Gallery</span>
        </h2>

        {/* Tagline */}
        <p className="text-sm text-gray-600">Bid. Win. Own.</p>

        {/* Navigation */}
        <ul className="flex flex-wrap justify-center gap-6 text-sm text-gray-700">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Auctions</li>
          <li className="hover:text-blue-600 cursor-pointer">Categories</li>
          <li className="hover:text-blue-600 cursor-pointer">How it works</li>
        </ul>

        {/* Copyright */}
        <p className="text-xs text-gray-500 pt-4 text-center">
          © 2025 AuctionHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
