import React, { useState,useEffect } from "react";

import Navbar from "../../components/Navbar";

const fietsProducerenData = {
  name: "Fiets Produceren",

  
   video: `${import.meta.env.BASE_URL}media/administrations/hfp/hfpvideo.mp4`,
  steps: [
    {
      number: 1,
      title: "Klik op Produceren Fietsen",
      
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp1.jpeg`,   
    },

    {
      number: 2,
      title: "Klik op Openen",
      
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp2.jpeg`,
    },

    {
      number: 3,
      title: "Klik op Nieuw knop",
      
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp3.jpeg`,
    },

    {
      number: 4,
      title: "Typ bij product 'Verhuur FPA' en klik op het product",
     
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp4.jpeg`,
    },

    {
      number: 5,
      title: "Klik op Bevestigen knop",
     
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp5.jpeg`,
    },

    {
      number: 6,
      title: "Klik op Produceer alles knop",
     
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp6.jpeg`,
    },

    {
      number: 7,
      title: "Klik op Ok",
     

      
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp7.jpeg`,
    },
     {
      number: 8,
      title: "Vul de gegevens in ",
      instruction: <ol className="list-decimal list-inside text-lg leading-8 text-gray-600">
        <h1 className="text-xl font-bold text-gray-800">Vul deze gegevens in:</h1>
        <li>Sleutelnummer</li>
        <li>Fietsnummer</li>
        <li>Frame kleur</li>
        <li>Merk</li>
        <li>Geslacht</li>
      </ol>,

      
      image: `${import.meta.env.BASE_URL}/media/administrations/hfp/hfp8.jpeg`,
    }
  ],
};

function FietsProduceren({
  icon,
  admin,
  onBack,
  onHomeClick,
  onAdministrationClick,
  onTechnicalTrainingClick,
   onTechnicalForTalentClick,
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepInput, setStepInput] = useState(currentStep + 1);
   useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []); 

  const step = fietsProducerenData.steps[currentStep];

  const handleBack = () => {
    onBack();
  };

  const nextStep = () => {
    if (currentStep < fietsProducerenData.steps.length - 1) {
      const next = currentStep + 1;

      setCurrentStep(next);
      setStepInput(next + 1);

     
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      const previous = currentStep - 1;

      setCurrentStep(previous);
      setStepInput(previous + 1);

     
    }
  };

  const goToStep = (stepNumber) => {
    if (
      stepNumber >= 1 &&
      stepNumber <= fietsProducerenData.steps.length
    ) {
      setCurrentStep(stepNumber - 1);
      setStepInput(stepNumber);
    }
  };

  return (
     <div
  className="min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12"
  style={{ backgroundImage: `url("${import.meta.env.BASE_URL}/bgfh.jpg")` }}
>

      {/* Navbar */}

      <Navbar
        onHomeClick={onHomeClick}
        onAdministrationClick={onAdministrationClick}
        onTechnicalTrainingClick={onTechnicalTrainingClick}
         onTechnicalForTalentClick={onTechnicalForTalentClick}
          activePage="Administration"
      />

      {/* Top bar */}

      <div className="border-b bg-gray-50">

        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">

          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-lg bg-gray-800 px-5 py-3 text-white transition hover:bg-gray-700 cursor-pointer"
          >
            ← Terug naar Administratie
          </button>

         <div className="flex items-center gap-2 text-sm text-gray-500">

  <div className="flex items-center rounded border border-gray-300 overflow-hidden">

    {/* Minus button */}
   <button
  type="button"
  onClick={() => goToStep(Math.max(
    1,
    Number(stepInput || 1) - 1
  ))}
  className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
>
  −
</button>

    {/* Number input */}
    <input
      type="number"
      min="1"
      max={fietsProducerenData.steps.length}
      value={stepInput}
      onChange={(e) => setStepInput(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          goToStep(Number(stepInput));
        }
      }}
      onBlur={() => {
        goToStep(Number(stepInput));
      }}
      className="w-12 py-1 text-center border-x border-gray-300 outline-none"
    />

    {/* Plus button */}
    <button
  type="button"
  onClick={() => goToStep(Math.min(
    fietsProducerenData.steps.length,
    Number(stepInput || 1) + 1
  ))}
  className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
>
  +
</button>

  </div>

  <span>/ {fietsProducerenData.steps.length}</span>

</div>

          

        </div>

      </div>

      <main className="mx-auto max-w-4xl px-6 py-10">

        {/* Header */}

        <div className="text-center">

          <div className="text-6xl">
            {icon}
          </div>

          {admin && (
            <h1 className="mt-5 text-4xl font-bold text-red-500">
              {admin.name}
            </h1>
          )}

        </div>

        {/* Progress bar */}

        <div className="mt-8 h-3 overflow-hidden rounded-full bg-gray-200">

          <div
            className="h-full rounded-full bg-gray-800 transition-all duration-300"
            style={{
              width: `${
                ((currentStep + 1) /
                  fietsProducerenData.steps.length) *
                100
              }%`,
            }}
          />

        </div>

        {/* Video */}

        {currentStep === 0 && fietsProducerenData.video && (

          <div className="mt-10">

           

            <div className="overflow-hidden rounded-2xl bg-black shadow-lg">

              <video
                controls
                className="w-full"
              >

                <source
                  src={fietsProducerenData.video}
                  type="video/mp4"
                />

                uw browser ondersteunt de video tag niet.

              </video>

            </div>

          </div>

        )}

        {/* Current step */}

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-10">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center shrink-0 justify-center rounded-full bg-gray-900 text-xl font-bold text-white">
              {step.number}
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              {step.title}
            </h2>

          </div>

          {/* Image */}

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
             {step.instruction && step.instruction !== "" ? "Instructies:" : ""}
            </h3>

            <div className="mt-3 text-lg leading-8 text-gray-600">
              {step.instruction}
            </div>

          </div>

          {/* Warning */}

          {step.warning && (

            <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-5">

              <p className="font-semibold text-yellow-800">
                ⚠️ Belangrijk
              </p>

              <div className="mt-2 text-yellow-700">
                {step.warning}
              </div>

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
            ← Vorige
          </button>

          {currentStep === fietsProducerenData.steps.length - 1 ? (

            <button
              onClick={() => onBack()}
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
              ✓ Voltooi Procedure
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
              Volgende →
            </button>

          )}

        </div>

      </main>

    </div>
  );
}

export default FietsProduceren;