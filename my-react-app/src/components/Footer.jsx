import React from "react";

function Footer() {
  return (
    <footer className="bg-[#0f2238] text-white py-3 sm:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center relative">
        
        <p className="text-gray-300 text-xs sm:text-sm text-center">
          © 2026 Deepa Kumari. All Rights Reserved.
        </p>

        {/* Scroll To Top Button */}
        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Scroll to top"
          className="
            absolute right-3 sm:right-4
            top-1/2 -translate-y-1/2
            bg-blue-600 hover:bg-blue-700
            w-8 h-8 sm:w-9 sm:h-9
            rounded-full
            flex items-center justify-center
            transition duration-300
            shadow-md
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
}

export default Footer;