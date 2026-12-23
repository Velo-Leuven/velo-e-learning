import{a as e,i as t,t as n}from"./index-CMNTCGn8.js";import r from"./TechnicalTraining-DKIi9g6z.js";import i from"./Administration-Cc87Ob3d.js";import{t as a}from"./Navbar-OQtMwX7T.js";import o from"./TechnicalForTalent-DZ2PBwAV.js";var s=e(t(),1),c=n(),l=[{id:1,name:`Administratie`,icon:`📝`},{id:2,name:`Technische Training`,icon:`🔧`},{id:3,name:`Talent Voor Techniek`,icon:`🎓`}];function u(){let[e,t]=(0,s.useState)(null),n=e=>{t(e)},u=()=>{t(null)},d=()=>{let e=l.find(e=>e.name===`Administratie`);t(e)},f=()=>{let e=l.find(e=>e.name===`Technische Training`);t(e)},p=()=>{let e=l.find(e=>e.name===`Talent Voor Techniek`);t(e)};return e&&e.name===`Technische Training`?(0,c.jsx)(r,{onBack:u,onHomeClick:u,onAdministrationClick:d,onTechnicalTrainingClick:f,onTechnicalForTalentClick:p}):e&&e.name===`Talent Voor Techniek`?(0,c.jsx)(o,{onBack:u,onHomeClick:u,onAdministrationClick:d,onTechnicalTrainingClick:f,onTechnicalForTalentClick:p}):e&&e.name===`Administratie`?(0,c.jsx)(i,{onBack:u,onHomeClick:u,onAdministrationClick:d,onTechnicalTrainingClick:f,onTechnicalForTalentClick:p}):(0,c.jsxs)(`div`,{className:`min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12`,style:{backgroundImage:`url("/velo-e-learning/background.jpg")`},children:[(0,c.jsx)(a,{onHomeClick:u,onAdministrationClick:d,onTechnicalTrainingClick:f,onTechnicalForTalentClick:p,activePage:`Home`}),(0,c.jsxs)(`div`,{className:`mx-auto max-w-3xl`,children:[(0,c.jsx)(`div`,{className:`mb-12 text-center`,children:(0,c.jsx)(`p`,{className:`mt-6 text-4xl font-bold text-white font-serif tracking-wide background-clip-text  bg-gradient-to-r from-red-500 to-pink-300`,children:`Wat wil je leren?`})}),(0,c.jsx)(`div`,{className:`grid grid-cols-1 gap-6 sm:grid-cols-1`,children:l.map(e=>(0,c.jsxs)(`button`,{onClick:()=>n(e),className:`\r
                group\r
                flex\r
                min-h-[200px]\r
                flex-col\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                border\r
                border-gray-200\r
                bg-white\r
                p-8\r
                shadow-sm\r
                transition\r
                duration-200\r
                hover:-translate-y-1\r
                hover:shadow-lg\r
                active:scale-95\r
                cursor-pointer\r
              `,children:[(0,c.jsx)(`span`,{className:`text-7xl transition group-hover:scale-110`,children:e.icon}),(0,c.jsx)(`span`,{className:`mt-6 text-2xl font-semibold text-gray-800`,children:e.name})]},e.id))})]})]})}export{u as default};