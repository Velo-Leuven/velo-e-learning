 import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
const procedureData = {
  "Change Front Wheel": {
    difficulty: "Medium",
    time: "10 minutes",

    tools: [
      "Steeksleutel (15 mm)",
      "Verstelbare moersleutel",
      "Bandenlichters",
      "Werkhandschoenen",
    ],

    steps: [
      {
        number: 1,
        title: "Voorbereiding de fiets",
        instruction:
          "Zet de fiets op stabiele plek en verzamel nodige greedschap.",
        image: `${import.meta.env.BASE_URL}/media/wheel/fw1.jpeg`,
      },
      {
        number: 2,
        title: "Voorwiel verwijderen",
        instruction:
          "Maak de asmoeren los met een sleutel en haal het voorwiel eruit.",
        warning:
          "Make sure the brake is completely released before removing the wheel.",
          image: `${import.meta.env.BASE_URL}/media/wheel/fw2.jpeg`,
      },
      {
        number: 3,
        title: "Nieuw voorwiel plaatsen",
        instruction:
          "Zet het nieuwe voorwiel in de vork en plaats de as en draai de moeren vast.",
           image: `${import.meta.env.BASE_URL}/media/wheel/fw3.jpeg`,
      },
      {
        number: 4,
        title: "Remove the wheel",
        instruction:
          "Carefully remove the front wheel from the fork. Avoid damaging the brake or other components.",
      },
      {
        number: 5,
        title: "Install the new wheel",
        instruction:
          "Place the new wheel correctly between the fork legs and insert the axle.",
      },
      {
        number: 6,
        title: "Tighten the axle",
        instruction:
          "Tighten the axle using the correct torque specified for this bicycle.",
        warning:
          "Do not overtighten the axle. Always follow the manufacturer's torque specification.",
      },
      {
        number: 7,
        title: "Check the brake",
        instruction:
          "Reconnect the brake and check that the brake pads are correctly aligned with the rim or disc.",
      },
      {
        number: 8,
        title: "Final safety check",
        instruction:
          "Spin the wheel and check that it rotates freely. Check the brake and make sure the wheel is securely installed.",
      },
    ],
   video: `${import.meta.env.BASE_URL}media/administrations/fh/`,
  },

  "Change Rear Wheel": {
    difficulty: "Advanced",
    time: "20 minutes",

    tools: [
      "Allen key",
      "Torque wrench",
      "Chain tool",
      "Bike repair stand",
    ],

    steps: [
      {
        number: 1,
        title: "Prepare the bike",
        instruction:
          "Place the bicycle securely on the repair stand and make sure it cannot move.",
          image: `${import.meta.env.BASE_URL}/media/wheel/front-wheel-step1.jpg`,
      },
      {
        number: 2,
        title: "Release the rear brake",
        instruction:
          "Release the rear brake before removing the rear wheel.",
          image: `${import.meta.env.BASE_URL}/media/wheel/front-wheel-step1.jpg`,
      },
      {
        number: 3,
        title: "Shift the gear",
        instruction:
          "Shift the chain to the smallest rear sprocket to make wheel removal easier.",
      },
      {
        number: 4,
        title: "Remove the rear wheel",
        instruction:
          "Loosen the axle and carefully remove the wheel while guiding the chain away from the cassette.",
      },
      {
        number: 5,
        title: "Install the new wheel",
        instruction:
          "Position the new wheel correctly and make sure the chain sits correctly on the sprocket.",
      },
      {
        number: 6,
        title: "Tighten the axle",
        instruction:
          "Tighten the axle according to the manufacturer's recommended torque.",
      },
      {
        number: 7,
        title: "Check gears and brakes",
        instruction:
          "Check that the wheel rotates correctly and that the gears and brake work properly.",
      },
      {
        number: 8,
        title: "Final safety check",
        instruction:
          "Perform a complete safety check before returning the bicycle to the customer.",
      },
    ],
    video: `${import.meta.env.BASE_URL}media/administrations/fh/`,
  },
};

function ProcedureDetail({ procedure, admin, onBack, onHomeClick, onAdministrationClick,onTechnicalTrainingClick,onTechnicalForTalentClick , biketype,}) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }, []); 

  const data = procedureData[procedure.name];

  const step = data.steps[currentStep];

  const nextStep = () => {
    if (currentStep < data.steps.length - 1) {
      setCurrentStep(currentStep + 1);
     
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      
    }
  };
  const handleTechnicalTrainingNavigation = () => {
    setSelectedProcedure(null);
    if (onTechnicalTrainingClick) onTechnicalTrainingClick();
  };

  return (
  <div
      className="min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12"
      
       style={{ backgroundImage: `url("${import.meta.env.BASE_URL}/bgtt.jpg")` }}
    >
      
 <Navbar
        onHomeClick={onHomeClick}
        onAdministrationClick={ onAdministrationClick}
        onTechnicalTrainingClick={handleTechnicalTrainingNavigation}
        onTechnicalForTalentClick={onTechnicalForTalentClick}
        activePage="Technical Training"
      />
      {/* Top bar */}
      <div className="border-b bg-white">

        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">

          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-lg bg-gray-800 px-5 py-3 text-white transition hover:bg-gray-700 cursor-pointer"
          >
            ← Back
          </button>

          <span className="text-sm text-gray-500">
            {currentStep + 1} / {data.steps.length}
          </span>

        </div>

      </div>

      <main className="mx-auto max-w-4xl px-6 py-10">

        {/* Procedure header */}
        <div className="text-center">

          <div className="text-6xl">
            🚲
          </div>

          <h1 className="mt-5 text-4xl font-bold text-red-600">
            {procedure.name}
          </h1>

          <p className="mt-3 text-3xl font-bold text-yellow-600">
            {biketype.name}
          </p>

        </div>

        {/* Information */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">

          <div className="rounded-xl bg-white p-5 text-center shadow-sm">
            <p className="text-sm text-gray-500">
              Difficulty
            </p>

            <p className="mt-2 font-semibold">
              {data.difficulty}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 text-center shadow-sm">
            <p className="text-sm text-gray-500">
              Estimated time
            </p>

            <p className="mt-2 font-semibold">
              ⏱ {data.time}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 text-center shadow-sm">
            <p className="text-sm text-gray-500">
              Progress
            </p>

            <p className="mt-2 font-semibold">
              {Math.round(
                ((currentStep + 1) / data.steps.length) * 100
              )}
              %
            </p>
          </div>

        </div>

        {/* Progress bar */}
        <div className="mt-8 h-3 overflow-hidden rounded-full bg-gray-200">

          <div
            className="h-full rounded-full bg-gray-800 transition-all duration-300"
            style={{
              width: `${
                ((currentStep + 1) / data.steps.length) * 100
              }%`,
            }}
          />

        </div>

        {/* Video */}
        {/* Instructional Video */}
{currentStep === 0 && data.video && (
  <div className="mt-10">
    
    <h2 className="mb-4 text-xl font-semibold text-red-600">
      🎥 Instructional Video
    </h2>

    <div className="overflow-hidden rounded-2xl bg-black shadow-lg">
      <video
        controls
        className="w-full"
      >
        <source
          src={data.video}
          type="video/mp4"
        />

        Your browser does not support video playback.
      </video>
    </div>

  </div>
)}

        {/* Tools */}
        {currentStep === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">

            <h2 className="text-xl font-semibold">
              🔧 Tools Required
            </h2>

            <ul className="mt-4 space-y-3">

              {data.tools.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <span>✓</span>
                  {tool}
                </li>
              ))}

            </ul>

          </div>
        )}

        {/* Current step */}
        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-10">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-xl font-bold text-white">
              {step.number}
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              {step.title}
            </h2>

          </div>
          {/* Image placeholder */}

          {step.image && (
            <div className="mt-8 overflow-hidden rounded-xl">
                <img
                src={step.image}
                alt={step.title}
                className="w-full object-cover"
                />
                </div>
            )}

          {/* Instruction */}
          <div className="mt-8">

            <h3 className="text-lg font-semibold">
              Instructions
            </h3>

            <p className="mt-3 text-lg leading-8 text-gray-600">
              {step.instruction}
            </p>

          </div>

          {/* Warning */}
          {step.warning && (
            <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-5">

              <p className="font-semibold text-yellow-800">
                ⚠️ Important
              </p>

              <p className="mt-2 text-yellow-700">
                {step.warning}
              </p>

            </div>
          )}

        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between gap-4">

          <button
            onClick={previousStep}
            disabled={currentStep === 0}
            className="
              rounded-xl
              border
              border-gray-300
              bg-white
              px-6
              py-4
              font-semibold
              disabled:cursor-not-allowed
              disabled:opacity-40
              cursor-pointer
            "
          >
            ← Previous
          </button>

          {currentStep === data.steps.length - 1 ? (

            <button
              onClick={() => alert("Procedure completed!")}
              className="
                rounded-xl
                bg-gray-900
                px-8
                py-4
                font-semibold
                text-white
                hover:bg-gray-700
                cursor-pointer
              "
            >
              ✓ Complete Procedure
            </button>

          ) : (

            <button
              onClick={nextStep}
              className="
                rounded-xl
                bg-gray-900
                px-8
                py-4
                font-semibold
                text-white
                hover:bg-gray-700
                cursor-pointer
              "
            >
              Next →
            </button>

          )}

        </div>

      </main>

    </div>
  );
}

export default ProcedureDetail;