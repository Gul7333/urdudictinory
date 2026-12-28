// src/components/Mainnav.tsx
"use client";

// import { usePathname } from "next/navigation";
import SearchBar from "./Searchbar";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/16/solid";

const urduAlphabet = [
  "ا",
  "آ",
  "ب",
  "پ",
  "ت",
  "ٹ",
  "ث",
  "ج",
  "چ",
  "ح",
  "خ",
  "د",
  "ڈ",
  "ذ",
  "ر",
  "ڑ",
  "ز",
  "ژ",
  "س",
  "ش",
  "ص",
  "ض",
  "ط",
  "ظ",
  "ع",
  "غ",
  "ف",
  "ق",
  "ک",
  "گ",
  "ل",
  "م",
  "ن",
  "و",
  "ہ",
  "ھ",
  "ء",
  "ی",
  "ے",
];

export default function MainNav() {
  // const pathname = usePathname();
  const [show, setShow] = useState(false);
  const currentLetter = "";

  //   return (
  // <nav className="relative">
  //   {/* Hidden checkbox toggle */}

  //   <input type="checkbox" id="menu-toggle" className="hidden" />

  //   {/* Navbar */}
  //   <div className="shadow-md sticky top-0 z-50 px-3 p">
  //     <div className="container mx-auto py-3">
  //       <div className="flex items-center justify-between">
  //         <Link href="/" className="text-2xl font-bold font-urdu text-blue-800 dark:text-blue-400">
  //           اردو زبان لغت
  //         </Link>

  //         <label
  //           htmlFor="menu-toggle"
  //           className="p-2 rounded-md text-gray-700 hover:bg-gray-100 cursor-pointer"
  //         >
  //           <svg
  //             className="w-6 h-6"
  //             fill="none"
  //             stroke="currentColor"
  //             viewBox="0 0 24 24"
  //             xmlns="http://www.w3.org/2000/svg"
  //           >
  //             <path
  //               strokeLinecap="round"
  //               strokeLinejoin="round"
  //               strokeWidth={2}
  //               d="M4 6h16M4 12h16M4 18h16"
  //             />
  //           </svg>
  //         </label>
  //       </div>
  //     </div>

  //     {/* Dropdown Menu */}
  //     <div id="dropdown-menu" className="max-h-0 opacity-0 overflow-hidden transition-all duration-300 px-3">
  //       <div className="grid grid-cols-5 gap-2 mt-4 pb-4">
  //         {urduAlphabet.map((letter) => (
  //           <Link
  //             key={letter}
  //             href={`/category/${encodeURIComponent(letter)}`}
  //             className={`text-xl p-2 text-center rounded transition-colors ${
  //               decodeURIComponent(currentLetter) === letter
  //                 ? "bg-blue-600"
  //                 : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200"
  //             }`}
  //           >
  //             {letter}
  //           </Link>
  //         ))}
  //       </div>
  //     </div>

  //     <SearchBar />
  //   </div>

  //   {/* Toggle logic */}
  //   <style>{`
  //     #menu-toggle:checked ~ div #dropdown-menu {
  //       max-height: 1000px;
  //       opacity: 1;
  //     }
  //   `}</style>
  // </nav>
  return (
    <>
      <header
        style={{
          display: "flex",
          justifyContent: "space-around",
          direction: "rtl",
          margin: "10px 20px",
        }}
      >
        <div
          className="logo"
          style={{
            fontSize: 30,
            color: "blue",

          }}
        >
          <a href="/">
          اردو زبان لغت
          
          </a>
        </div>

        <div onClick={() => setShow(!show)}>
          <Bars3Icon className="w-8 h-8" />
        </div>

        <nav
          style={{
            position: "fixed",
            minHeight: "100vh",
            width: "100%",
            zIndex: 99,
            // top: 0,
            // left: 0,
            // right: 0,
            color:"black",

            backgroundColor: "#eee",
            // alignContent: "center",
            display: show ? "grid" : "none",

            gridTemplateColumns: "repeat(5,1fr)",
            gap: 30,
            placeContent: "center",
            // justifyContent: "space-evenly",
            fontSize: 24,
            padding: "40px 40px",
            // transform: show ? "translateX(0)" : "translateX(-100%)",
            // transition: "transform 0.4s ease",
          }}
        >
          {" "}
          <button
            onClick={() => setShow(!show)}
            style={{
              position: "absolute",
              left: 40,
              top: 30,
            }}
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
          {urduAlphabet.map((letter: string) => {
            return (
              <a style={{color: "black"}} key={letter} href={`/category/${encodeURIComponent(letter)}`}>
                {letter}
              </a>
            );
          })}
        </nav>
      </header>
      <div>
        <SearchBar />
        
         {/* <SearchBarWrapper/> */}
      </div>
    </>
  );
}
