import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue600">
          MyApp
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li>
            <Link to="/" className="hover:text-blue-500">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-500">
              About
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-blue-500">
              Services
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-500">
              Contact
            </Link>
          </li>

          {user ? (
            <>
              <li className="text-blue-600 font-semibold">
                Hello, {user.firstName}
              </li>
              <li
                className="cursor-pointer text-red-600"
                onClick={handleLogout}
              >
                Logout
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/register" className="hover:text-blue-500">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-500">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white w-full shadow-md flex flex-col gap-4 px-6 pb-6 text-lg font-medium">
          <li>
            <Link onClick={() => setOpen(false)} to="/">
              Home
            </Link>
          </li>
          <li>
            <Link onClick={() => setOpen(false)} to="/about">
              About
            </Link>
          </li>
          <li>
            <Link onClick={() => setOpen(false)} to="/services">
              Services
            </Link>
          </li>
          <li>
            <Link onClick={() => setOpen(false)} to="/contact">
              Contact
            </Link>
          </li>

          {user ? (
            <>
              <li className="text-blue-600 font-semibold">
                Hello, {user.firstName}
              </li>
              <li
                className="text-red-600 cursor-pointer"
                onClick={handleLogout}
              >
                Logout
              </li>
            </>
          ) : (
            <>
              <li>
                <Link onClick={() => setOpen(false)} to="/register">
                  Register
                </Link>
              </li>
              <li>
                <Link onClick={() => setOpen(false)} to="/login">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
