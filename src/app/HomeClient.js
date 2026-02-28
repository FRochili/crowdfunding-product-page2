"use client" // This stays here!
import { useState } from "react";
import Header from "./header";
import Container1 from "./container1";
import Container2 from "./container2";
import Container3 from "./container3";
import ModalDefault from "./modalDefault";

export default function HomeClient({ initialStats }) {
  // All your state stays here
  const [isNavbarActive, setIsNavbarActive] = useState(false);
  const [isBackProjectButtonActive, setIsBackProjectButtonActive] = useState(false);
  const [isThankYouActive, setIsThankYouActive] = useState(false);

  return (
    <div className="bg-zinc-50 font-sans">
      <main className="flex w-full flex-col sm:items-start">
        <ModalDefault 
          isBackProjectButtonActive={isBackProjectButtonActive} 
          setIsBackProjectButtonActive={setIsBackProjectButtonActive}
          isThankYouActive={isThankYouActive} 
          setIsThankYouActive={setIsThankYouActive} 
        />
        <Header isNavbarActive={isNavbarActive} setIsNavbarActive={setIsNavbarActive}/>
        <Container1 
          isBackProjectButtonActive={isBackProjectButtonActive} 
          setIsBackProjectButtonActive={setIsBackProjectButtonActive} 
        />
        {/* We pass the stats we got from the server into Container2 */}
        <Container2 initialStats={initialStats} />
        <Container3 />
      </main>
    </div>
  );
}