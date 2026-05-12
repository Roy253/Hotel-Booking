import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-[#F6F9FC] text-gray-500 pt-10 px-6 md:px-16 lg:px-24 xl:px-32">

      <div className="flex flex-wrap justify-between gap-12">

        {/* Left Section */}
        <div className="max-w-80">

          <img
            src={assets.logo}
            alt="logo"
            className="mb-4 h-8 md:h-9 brightness-0"
          />

          <p className="text-sm leading-6">
            Discover your next unforgettable adventure with us.
            We connect you to the world’s best hotels, ensuring
            seamless booking experiences and memorable stays.
          </p>

          <div className="flex items-center gap-4 mt-5">

            <img
              src={assets.instagramIcon}
              alt="instagram-icon"
              className="w-5 h-5 cursor-pointer hover:scale-110 transition"
            />

            <img
              src={assets.facebookIcon}
              alt="facebook-icon"
              className="w-5 h-5 cursor-pointer hover:scale-110 transition"
            />

            <img
              src={assets.twitterIcon}
              alt="twitter-icon"
              className="w-5 h-5 cursor-pointer hover:scale-110 transition"
            />

            <img
              src={assets.linkendinIcon}
              alt="linkedin-icon"
              className="w-5 h-5 cursor-pointer hover:scale-110 transition"
            />

          </div>
        </div>

        {/* Company Links */}
        <div>

          <h3 className="text-lg font-semibold text-gray-800">
            COMPANY
          </h3>

          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>
              <a href="#" className="hover:text-black transition">
                About
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Careers
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Press
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Blog
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Partners
              </a>
            </li>
          </ul>

        </div>

        {/* Support Links */}
        <div>

          <h3 className="text-lg font-semibold text-gray-800">
            SUPPORT
          </h3>

          <ul className="mt-4 flex flex-col gap-2 text-sm">

            <li>
              <a href="#" className="hover:text-black transition">
                Help Center
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Safety Information
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Cancellation Options
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Contact Us
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-black transition">
                Accessibility
              </a>
            </li>

          </ul>

        </div>

        {/* Newsletter */}
        <div className="max-w-80">

          <h3 className="text-lg font-semibold text-gray-800">
            STAY UPDATED
          </h3>

          <p className="mt-4 text-sm leading-6">
            Subscribe to our newsletter for travel inspiration and special offers.
          </p>

          <div className="flex items-center mt-5">

            <input
              type="email"
              placeholder="Your email"
              className="bg-white border border-gray-300 rounded-l-lg h-10 px-4 outline-none w-full"
            />

            <button className="flex items-center justify-center bg-black hover:bg-gray-800 h-10 w-10 rounded-r-lg transition">

              <img
                src={assets.arrowIcon}
                alt="arrow-icon"
                className="w-3 h-3"
              />

            </button>

          </div>

        </div>

      </div>

      <hr className="border-gray-300 mt-10" />

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-5 text-sm">

        <p>
          © {new Date().getFullYear()} Made with ❤️ by Kallol Roy
        </p>

        <ul className="flex items-center gap-5">

          <li>
            <a href="#" className="hover:text-black transition">
              Privacy
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-black transition">
              Terms
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-black transition">
              Sitemap
            </a>
          </li>

        </ul>

      </div>

    </footer>
  )
}

export default Footer