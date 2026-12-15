import React, { useState,useEffect } from "react";

import Navbar from "../components/Navbar";

const FactuurMakenData = {
  name: "Factuur Maken(met Klantenreferentie)",

    video: `${import.meta.env.BASE_URL}media/administrations/fm/fmvideo.mp4`,

  steps: [
    {
      number: 1,
      title: "Contact aanmaken",
      instruction:["Eerst: Contact aanmaken. Al gebeurd? ->","Factuur abonnement FPL -> [STEP:5]","Factuur onderdelen -> [STEP:28]","Factuur herstelling -> [STEP:34]"],
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm1.jpeg`,
    },
    {
      number: 2,
      title: "Klik op nieuw",
      instruction:"",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm2.jpeg`,
    },
    {
      number: 3,
      title: "Klik op bedrijf",
      instruction:"",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm3.jpeg`,
    },
    {
      number: 4,
      title: "Vul alles in en klik op het wolkje",
      instruction:"",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm4.jpeg`,
    },
    {
      number: 5,
      title: "Klik op Abonnementen knop",
      instruction:
        <ol className="list-decimal pl-6"> <h1 className="font-bold">Om de factuur te kunnen maken moet het abonnement:
</h1>
            <li>Bevestigd zijn door de klant. Ofwel door het digitaal te tekenen of via bevestiging van de e-mail als de abonnementsofferte naar de e-mail de klant is gestuurd.</li>
            <li>Nog niet afgerekend zijn via de kassa.</li>
           
            
          </ol>,
          warning:["Teurg naar  [STEP:1]"],
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm5.jpeg`,
    },
    {
      number: 6,
      title: "Naam van de klant invullen",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm6.jpeg`,
    },
    {
      number: 7,
      title: "Klik op het abonnement van de klant",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm7.jpeg`,
    },
    {
      number: 8,
      title: "Klik op Factuur Maken knop",
      instruction:
        ".................",
      
      
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm8.jpeg`,
    },

    {
      number: 9,
      title: "Klik op Concept Maken knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm9.jpeg`,
    },

    {
      number: 10,
      title: "Klik op Overig Info knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm10.jpeg`,
    },

    {
      number: 11,
      title: "Geef de Klantenreferentie",
      instruction:
        "....................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm11.jpeg`,
    },

    {
      number: 12,
      title: "Klik op Bevestigen knop",
      instruction:
        ".............",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm12.jpeg`,
    },

    {
      number: 13,
      title: "Klik op Verzenden knop",
      instruction:
        ".................",
        
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm13.jpeg`,
    },

    {
      number: 14,
      title: "Klik op Verzenden knop",
      instruction:
        ".................",
       
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm14.jpeg`,
    },
    {
      number: 15,
      title: "Klik op Kassa knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm15.jpeg`,
    },
    {
      number: 16,
      title: "Klik op Verkoop Hervatten knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm16.jpeg`,
    },
    {
      number: 17,
      title: "Klik op Acties knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm17.jpeg`,
    },
    {
      number: 18,
      title: "Klik op Offerte/Order knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm18.jpeg`,
    },
    {
      number: 19,
      title: "Zoek de naam van de klant",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm19.jpeg`,
    },
    {
      number: 20,
      title: "Klik op Klant info knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm20.jpeg`,
    },
    {
      number: 21,
      title: "Klik op Reken de order af",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm21.jpeg`,
    },
    {
      number: 22,
      title: "Klik op Acties knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm22.jpeg`,
    },
    {
      number: 23,
      title: "Klik op Klantnotitie knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm23.jpeg`,
    },
    {
      number: 24,
      title: "Klik op Toepassen knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm24.jpeg`,
    },
    {
      number: 25,
      title: "Klik op Betaling knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm25.jpeg`,
    },
    {
      number: 26,
      title: "Kies de Betaalmethode en klik op Bevestigen knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm26.jpeg`,
    },
    {
      number: 27,
      title: "Factuur is aangemaakt",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm27.jpeg`,
    },
    {
      number: 28,
      title: "Zoek de klant",
      instruction:
        ".................",
        warning:["Teurg naar  [STEP:1]"],
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm28.jpeg`,
    },
    {
      number: 29,
      title: "Ga naar de zoekbalk",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm29.jpeg`,
    },
    {
      number: 30,
      title: "Scan de barcode van de onderdelen of voer zelf de naam in (bv Catena)",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm30.jpeg`,
    },
    {
      number: 31,
      title: "Klik de hoeveelheid van de onderdelen aan (Hvhd)",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm31.jpeg`,
    },
    {
      number: 32,
      title: "Reken af zoals altijd. Factuur moet aangevinkt zijn. (Dit is normaal al zo). ",
      instruction:
        ".................",
     image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm32.jpeg`,
    },
    {
      number: 33,
      title: "Druk een ontvangstbewijs af als de klant dat wil. De klant krijgt automatisch de factuur per Peppol.",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm33.jpeg`,
    },
    {
      number: 34,
      title: "Klik op Herstellingen knop",
      instruction:
        ".................",
        warning:["Teurg naar  [STEP:1]"],
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm34.jpeg`,
    },
    {
      number: 35,
      title: "",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm35.jpeg`,
    },
    {
      number: 36,
      title: "Klik op Nieuw knop",

      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm36.jpeg`,
    },
    {
      number: 37,
      title: "Vul alles in ",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm37.jpeg`,
    },
    {
      number: 38,
      title: "Neem fiets aan voor herstelling",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm38.jpeg`,
    },
    {
      number: 39,
      title: "De herstelling opzoeken- Scan de herstelfiche hier. Indien fiets direct gemaakt wordt skip naar 40",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm39.jpeg`,
    },
    {
      number: 40,
      title: "Klik op Start herstelling knop",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm40.jpeg`,
    },
    {
      number: 41,
      title: "Klik op klaar",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm41.jpeg`,
    },
    {
      number: 42,
      title: "Ga naar kassa -> klik op offerte -> Vul de naam van het bedrijf in -> Klik op betaling",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm42.jpeg`,
    },
    {
      number: 43,
      title: "Selecteer de betaalwijze -> Klant overschrijving enkel na goedkeuring boekhouding.  ",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm43.jpeg`,
    },
    {
      number: 44,
      title: "Klik op verzenden als klant extra bewijs nodig heeft, de factuur is ook automatisch via PEPPOL",
      instruction:
        ".................",
      image: `${import.meta.env.BASE_URL}/media/administrations/fm/fm44.jpeg`,
    },

  ],
};

function FactuurMaken({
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

  const step = FactuurMakenData.steps[currentStep];

  const handleBack = () => {
    onBack();
  };

  const nextStep = () => {
    if (currentStep < FactuurMakenData.steps.length - 1) {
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
      stepNumber <= FactuurMakenData.steps.length
    ) {
      setCurrentStep(stepNumber - 1);
      setStepInput(stepNumber);
    }
  };


   const renderInstruction = (instruction) => {
    // Support both arrays and normal strings
    const instructions = Array.isArray(instruction)
      ? instruction
      : [instruction];
  
    return (
      <ul className="list-disc pl-6 space-y-2">
        {instructions.map((item, index) => {
          if (typeof item !== "string") {
            return <li key={index}>{item}</li>;
          }
  
          const parts = item.split(/(\[STEP:\d+\])/g);
  
          return (
            <li key={index}>
              {parts.map((part, partIndex) => {
                const match = part.match(/\[STEP:(\d+)\]/);
  
                if (match) {
                  const stepNumber = Number(match[1]);
  
                  return (
                    <button
                      key={partIndex}
                      type="button"
                      onClick={() => goToStep(stepNumber)}
                      className="text-blue-600 underline font-semibold hover:text-blue-800 cursor-pointer"
                    >
                      Step {stepNumber}
                    </button>
                  );
                }
  
                return (
                  <React.Fragment key={partIndex}>
                    {part}
                  </React.Fragment>
                );
              })}
            </li>
          );
        })}
      </ul>
    );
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
            ← Back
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
      max={FactuurMakenData.steps.length}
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
    FactuurMakenData.steps.length,
    Number(stepInput || 1) + 1
  ))}
  className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
>
  +
</button>

  </div>

  <span>/ {FactuurMakenData.steps.length}</span>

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
                  FactuurMakenData.steps.length) *
                100
              }%`,
            }}
          />

        </div>

        {/* Video */}

        {currentStep === 0 && FactuurMakenData.video && (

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
                  src={FactuurMakenData.video}
                  type="video/mp4"
                />

                Your browser does not support video playback.

              </video>

            </div>

          </div>

        )}


         {currentStep === 27 && FactuurMakenData.video && (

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
                  src={`${import.meta.env.BASE_URL}media/administrations/fm/fmovideo.mp4`}
                  type="video/mp4"
                />

                Your browser does not support video playback.

              </video>

            </div>

          </div>

        )}


        {currentStep === 33 && FactuurMakenData.video && (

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
                  src={`${import.meta.env.BASE_URL}media/administrations/fm/fmhvideo.mp4`}
                  type="video/mp4"
                />

                Your browser does not support video playback.

              </video>

            </div>

          </div>

        )}

        {/* Current step */}

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-10">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xl font-bold text-white">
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
              Instructions
            </h3>

            <div className="mt-3 text-lg leading-8 text-gray-600">
             {renderInstruction(step.instruction)}
            </div>

          </div>

          {/* Warning */}

          {step.warning && (

            <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-5">

              <p className="font-semibold text-yellow-800">
                ⚠️ Important
              </p>

              <div className="mt-2 text-yellow-700">
                {renderInstruction(step.warning)}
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
            ← Previous
          </button>

          {currentStep === FactuurMakenData.steps.length - 1 ? (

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

export default FactuurMaken;