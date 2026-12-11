import React from "react";
import { FaSearch, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import mainLogo from "../../assets/bookMyScreen.png";

const Header = () => {
  return (
    <div className="w-full text-sm bg-white">

      {/* Top Nav Bar */}
      <div className="px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center py-3">

          {/* Left Part */}
          <div className="flex items-center space-x-4">

            {/* Logo */}
            <Link to="/">
              <img
                src={mainLogo}
                alt="logo"
                className="h-8 object-contain cursor-pointer"
              />
            </Link>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                className="border border-gray-300 rounded px-4 pr-8 py-1.5 w-[400px] text-sm outline-none focus:border-red-500"
              />

              <FaSearch className="absolute right-2 top-2.5 text-gray-500" />
            </div>
          </div>

          {/* Right Part */}
          <div className="flex items-center space-x-6">

            {/* Location */}
            <div className="text-sm font-medium cursor-pointer">
              Kolkata &nbsp; ▼
            </div>

            {/* User Profile */}
            <Link
              to="/profile/1"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <div className="bg-gray-100 rounded-full p-2">
                <FaUser className="text-gray-600" />
              </div>

              <span className="text-sm font-medium">
                Hi, Krish Prajapati
              </span>
            </Link>

          </div>
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <div className="bg-[#f0f0f0] px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center py-2.5">

          {/* Left Navigation */}
          <div className="flex items-center space-x-5 text-gray-800">
            <Link to="/movies">Movies</Link>
            <Link to="/stream">Stream</Link>
            <Link to="/events">Events</Link>
            <Link to="/plays">Plays</Link>
            <Link to="/sports">Sports</Link>
            <Link to="/activities">Activities</Link>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center space-x-5 text-xs text-gray-700">
            <Link to="/list-your-show">ListYourShow</Link>
            <Link to="/corporates">Corporates</Link>
            <Link to="/offers">Offers</Link>
            <Link to="/gift-cards">Gift Cards</Link>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Header;