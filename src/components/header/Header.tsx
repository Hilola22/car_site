import React, { memo } from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header className="bg-blue-900 w-full shadow-md">
      <div className="container mx-auto flex justify-between items-center h-16 px-4">
        <Link to="/" className="text-white font-bold text-2xl">
          LOGO
        </Link>
        <nav className="flex gap-6">
          <Link
            to="/"
            className="text-white hover:text-gray-200 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/cars"
            className="text-white hover:text-gray-200 transition-colors"
          >
            Cars
          </Link>
          <Link
            to="/add-car"
            className="text-white hover:text-gray-200 transition-colors"
          >
            Add Car
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default memo(Header);
