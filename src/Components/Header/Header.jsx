import React from "react";
import logo from "../../assets/Images/logo.png";

function Header() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="w-full border-b border-gray-300 bg-white">

      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <img src={logo} alt="logo" className="w-24" />
        </div>
        <div className="text-center">
          <h1 className="font-serif text-6xl font-bold leading-none">
            Kathmandu Times
          </h1>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-gray-600">
            Independent Daily Newspaper
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">{currentDate}</p>
        </div>

      </div>

      <div className="w-full">

        <div className="border-t border-gray-400 w-full" />

        <nav className="flex justify-center py-3 border-t border-b border-gray-300">
          <ul className="w-full max-w-4xl flex flex-wrap justify-center gap-x-10 gap-y-2 text-sm font-semibold uppercase tracking-wide">

            <li>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Politics
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Business
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Sports
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Entertainment
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Technology
              </a>
            </li>

          </ul>
        </nav>

        <div className="border-t border-gray-400 w-full" />

      </div>
    </header>
  );
}

export default Header;