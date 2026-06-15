import React from "react";

import Education from "./Education";
import Acheivemnet from "./Acheivemnet";

function InfoSection() {
  return (
    <section className="bg-white ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

       <Education />
       <div id="achievements" className="scroll-mt-14">
          <Acheivemnet />
        </div>
    
      </div>
    </section>
  );
}

export default InfoSection;