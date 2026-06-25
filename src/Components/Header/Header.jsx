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
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── MAIN MASTHEAD ── */}
        <div className="flex flex-col md:flex-row items-center justify-between py-4 md:py-6 gap-4">
          
          {/* Left — Logo */}
          <div className="flex items-center gap-4">
            <img src={logo} alt="Farmntrade" className="w-14 h-auto" />
            <span className="text-xs uppercase tracking-[0.15em] text-gray-500 font-medium border-l border-gray-300 pl-4">
              Farmntrade
            </span>
          </div>

          {/* Center — Publication title */}
          <div className="text-center">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]">
              Kathmandu <span className="font-bold">Times</span>
            </h1>
            <div className="flex items-center justify-center gap-4 mt-2">
              <span className="text-xs uppercase tracking-[0.15em] text-gray-500 font-medium">
                Quarterly Journal
              </span>
              <span className="w-px h-4 bg-gray-300" />
              <span className="text-xs uppercase tracking-[0.15em] text-gray-500 font-medium">
                Issue 01
              </span>
              <span className="w-px h-4 bg-gray-300" />
              <span className="text-xs uppercase tracking-[0.15em] text-gray-500 font-medium">
                Q2 2026
              </span>
            </div>
          </div>

          {/* Right — Date */}
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">
              {currentDate}
            </p>
            <p className="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mt-0.5">
              Digital Edition
            </p>
          </div>
        </div>

        {/* ── NAVIGATION ── */}
        <div className="relative">
          <div className="w-full h-px bg-gray-200" />

          <nav className="flex justify-center py-3 md:py-4">
            <ul className="flex flex-wrap justify-center items-center gap-x-6 md:gap-x-8 gap-y-2">
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Features
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Interviews
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Technology
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Sustainability
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Policy
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  Data
                </a>
              </li>
              <li className="w-px h-4 bg-gray-300" />
              <li>
                <a 
                  href="#" 
                  className="text-xs md:text-sm uppercase tracking-[0.15em] text-gray-700 hover:text-black transition-colors font-medium hover:font-bold"
                >
                  About
                </a>
              </li>
            </ul>
          </nav>

          <div className="w-full h-px bg-gray-200" />
        </div>

        <div className="w-full h-px bg-gray-200" />
        
      </div>
    </header>
  );
}

export default Header;