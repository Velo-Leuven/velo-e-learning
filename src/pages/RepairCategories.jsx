 import React, { useState } from "react";
import WheelProcedures from "./WheelProcedures";
import BrakeCityBike from "./BrakeCityBike";
import GearCityBike from "./GearCityBike";
import ChainCityBike from "./ChainCityBike";
import TireCityBike from "./TireCityBike";
import LightsCityBike from "./LightsCityBike";
import Navbar from "../components/Navbar";

const repairCategories = [
  {
    id: 1,
    name: "Wielen",
    icon: "🔧",
  },
  {
    id: 2,
    name: "Remmen",
    icon: "🛑",
  },
  {
    id: 3,
    name: "Versnelling",
    icon: "⚙️",
  },
  {
    id: 4,
    name: "Ketting",
    icon: "⛓️",
  },
  {
    id: 5,
    name: "Banden",
    icon: "🛞",
  },
  {
    id: 6,
    name: "Lichten",
    icon: "💡",
  },
];

function RepairCategories({
  admin,
  onBack,
  onHomeClick,
  onAdministrationClick,
  onTechnicalTrainingClick,
  onTechnicalForTalentClick,
}) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Select a repair category
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  // Return to the repair categories
  const handleBack = () => {
    setSelectedCategory(null);
  };

  // Open Wheel procedures
  if (selectedCategory?.name === "Wielen") {
    return (
      <WheelProcedures
        admin={selectedCategory}
        onBack={handleBack}
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        biketype={admin}
      />
    );
  }

  // Open Brake procedures
  if (selectedCategory?.name === "Remmen") {
    return (
      <BrakeCityBike
        admin={selectedCategory}
        onBack={handleBack}
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        
      />
    );
  }

  // Open Gear procedures
  if (selectedCategory?.name === "Versnelling") {
    return (
      <GearCityBike
        admin={selectedCategory}
        onBack={handleBack}
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
       
      />
    );
  }

  // Open Chain procedures
  if (selectedCategory?.name === "Ketting") {
    return (
      <ChainCityBike
        admin={selectedCategory}
        onBack={handleBack}
         onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        
      />
    );
  }

  // Open Tire procedures
  if (selectedCategory?.name === "Banden") {
    return (
      <TireCityBike
        admin={selectedCategory}
        onBack={handleBack}
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        
      />
    );
  }

  // Open Lights procedures
  if (selectedCategory?.name === "Lichten") {
    return (
      <LightsCityBike
        admin={selectedCategory}
        onBack={handleBack}
         onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        
      />
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12"
      style={{
        backgroundImage: `url("${import.meta.env.BASE_URL}/bgtt1.jpg")`,
      }}
    >
      <Navbar
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        activePage="Technical Training"
      />

      <div className="mx-auto max-w-5xl">
        {/* Back button */}
        <button
          type="button"
          onClick={onBack}
          className="mb-8 flex cursor-pointer items-center gap-2 rounded-lg bg-gray-800 px-5 py-3 text-white transition hover:bg-gray-700"
        >
          ← Terug naar Technische Training
        </button>

        {/* Header */}
        <div className="mb-12 text-center">
          {admin?.image && (
            <div className="flex h-full w-full items-center justify-center">
              <img
                src={admin.image}
                alt={admin.name}
                className="h-57 w-89 rounded-lg object-cover shadow-lg"
              />
            </div>
          )}

          <h1 className="mt-4 text-4xl font-bold text-red-500">
            {admin?.name || "Repair Categories"}
          </h1>

          <p className="mt-4 text-2xl font-bold text-white font-serif tracking-wide background-clip-text  bg-gradient-to-r from-red-200 to-pink-800">
            Wat wil je repareren?
          </p>
        </div>

        {/* Repair categories */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {repairCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => handleCategoryClick(category)}
              className="group flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-95"
            >
              <span className="text-5xl transition group-hover:scale-110">
                {category.icon}
              </span>

              <span className="mt-5 text-xl font-semibold text-gray-800">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RepairCategories;