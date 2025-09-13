import React, { memo } from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <p className="text-sm"> MyCompany. All rights reserved.
        </p>

        <div className="flex gap-4 mt-4 md:mt-0">
          <Link
            to="/"
            className="hover:text-gray-400 transition-colors text-sm"
          >
            Home
          </Link>
          <Link
            to="/users"
            className="hover:text-gray-400 transition-colors text-sm"
          >
            Users
          </Link>
          <Link
            to="/products"
            className="hover:text-gray-400 transition-colors text-sm"
          >
            Products
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
