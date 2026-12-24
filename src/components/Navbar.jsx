
import React, { useState } from "react";
import { supabase } from "../supabase";

function Navbar({
  onHomeClick,
  onAdministrationClick,
  onTechnicalTrainingClick,
  onTechnicalForTalentClick,
  activePage,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
    }
  };

  const handleNavigation = (callback) => {
    callback();
    setMenuOpen(false);
  };

  const navClass = (page) =>
    `block w-full text-left transition cursor-pointer ${
      activePage === page
        ? "text-blue-400"
        : "text-white hover:text-blue-400"
    }`;

  return (
    <nav className="relative mb-8 bg-gray-900 px-4 py-4 text-white font-bold shadow-lg">
      <div className="mx-auto max-w-7xl">

        {/* Logo and Mobile Menu Button */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => handleNavigation(onHomeClick)}
            className="flex items-center gap-2 cursor-pointer"
            aria-label="Go to Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}/logo.jpg`}
              alt="VELO.BE"
              className="h-10 w-auto object-contain"
            />

            <span className="text-base sm:text-xl font-bold">
              E-Learning Platform
            </span>
          </button>

          {/* Desktop Navigation */}
         <div className="hidden lg:flex items-center gap-6 whitespace-nowrap">

            <button
              onClick={onHomeClick}
              className={navClass("Home")}
            >
              Home
            </button>

            <button
              onClick={onAdministrationClick}
              className={navClass("Administration")}
            >
              Administratie
            </button>

            <button
              onClick={onTechnicalTrainingClick}
              className={navClass("Technical Training")}
            >
              Technische Training
            </button>

            <button
              onClick={onTechnicalForTalentClick}
              className={navClass("Technical For Talent")}
            >
              Talent Voor Techniek
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700 cursor-pointer"
            >
              Uitloggen
            </button>

          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
           className="lg:hidden flex flex-col justify-center items-center gap-1.5 p-2 rounded-lg hover:bg-gray-700 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="h-0.5 w-7 bg-white rounded"></span>
            <span className="h-0.5 w-7 bg-white rounded"></span>
            <span className="h-0.5 w-7 bg-white rounded"></span>
          </button>

        </div>

        {/* Mobile Navigation Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 border-t border-gray-700 pt-4 flex flex-col gap-5">

            <button
              onClick={() => handleNavigation(onHomeClick)}
              className={navClass("Home")}
            >
              Home
            </button>

            <button
              onClick={() => handleNavigation(onAdministrationClick)}
              className={navClass("Administration")}
            >
              Administratie
            </button>

            <button
              onClick={() => handleNavigation(onTechnicalTrainingClick)}
              className={navClass("Technical Training")}
            >
              Technische Training
            </button>

            <button
              onClick={() => handleNavigation(onTechnicalForTalentClick)}
              className={navClass("Technical For Talent")}
            >
              Talent Voor Techniek
            </button>

            {/* Mobile Logout */}
            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="w-full rounded-lg bg-red-600 px-4 py-2 text-white text-center transition hover:bg-red-700 cursor-pointer"
            >
              Uitloggen
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
