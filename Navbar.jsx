import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
} from "@clerk/clerk-react";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experience", path: "/" },
    { name: "About", path: "/" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {

    // Navbar stays white on all pages except home top
    if (location.pathname !== "/") {
      setIsScrolled(true);
    } else {
      setIsScrolled(window.scrollY > 10);
    }

    const handleScroll = () => {
      if (location.pathname === "/") {
        setIsScrolled(window.scrollY > 10);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white shadow-sm py-4 text-gray-700"
          : "bg-transparent py-6 text-white"
      }`}
    >

      {/* Logo */}
      <Link to="/">
        <img
          src={assets.logo}
          alt="logo"
          className={`h-9 transition duration-500 ${
            isScrolled ? "brightness-0" : ""
          }`}
        />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">

        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className={`group flex flex-col text-sm ${
              isScrolled ? "text-gray-700" : "text-white"
            }`}
          >

            {link.name}

            <span
              className={`h-0.5 w-0 group-hover:w-full transition-all duration-300 ${
                isScrolled ? "bg-black" : "bg-white"
              }`}
            />

          </Link>
        ))}

        <button
          className={`border px-5 py-1.5 rounded-full text-sm transition ${
            isScrolled
              ? "border-gray-300 text-black hover:bg-black hover:text-white"
              : "border-white text-white hover:bg-white hover:text-black"
          }`}
        >
          Dashboard
        </button>

      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">

        <img
          src={assets.searchIcon}
          alt="search"
          className={`h-5 cursor-pointer ${
            isScrolled ? "brightness-0" : ""
          }`}
        />

        {/* Signed Out */}
        <SignedOut>

          <SignInButton mode="modal">

            <button
              className={`px-7 py-2 rounded-full text-sm transition-all duration-300 ${
                isScrolled
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-white text-black hover:bg-gray-200"
              }`}
            >
              Login
            </button>

          </SignInButton>

        </SignedOut>

        {/* Signed In */}
        <SignedIn>

          <UserButton
            afterSignOutUrl="/"
            userProfileMode="modal"
          >
            <UserButton.MenuItems>

              <UserButton.Action
                label="My Bookings"
                labelIcon="📖"
                onClick={() => navigate("/bookings")}
              />

              <UserButton.Action
                label="Dashboard"
                labelIcon="📊"
                onClick={() => navigate("/dashboard")}
              />

            </UserButton.MenuItems>
          </UserButton>

        </SignedIn>

      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden flex items-center">

        <img
          src={assets.menuIcon}
          alt="menu"
          onClick={() => setIsMenuOpen(true)}
          className={`h-4 cursor-pointer ${
            isScrolled ? "brightness-0" : ""
          }`}
        />

      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-8 text-gray-800 transition-all duration-500 z-50 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Close Button */}
        <button
          className="absolute top-5 right-5"
          onClick={() => setIsMenuOpen(false)}
        >

          <img
            src={assets.closeIcon}
            alt="close"
            className="h-5"
          />

        </button>

        {/* Mobile Links */}
        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="text-lg"
          >
            {link.name}
          </Link>
        ))}

        {/* Mobile Signed Out */}
        <SignedOut>

          <SignInButton mode="modal">

            <button className="bg-black text-white px-8 py-2.5 rounded-full">
              Login
            </button>

          </SignInButton>

        </SignedOut>

        {/* Mobile Signed In */}
        <SignedIn>

          <button
            onClick={() => {
              navigate("/bookings");
              setIsMenuOpen(false);
            }}
            className="border px-6 py-2 rounded-full"
          >
            My Bookings
          </button>

          <UserButton afterSignOutUrl="/" />

        </SignedIn>

      </div>

    </nav>
  );
};

export default Navbar;