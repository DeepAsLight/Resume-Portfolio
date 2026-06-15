import React from "react";
import Header from "./Header";
import DownloadSection from "./DownloadSection";
import Resumepage from "./Resumepage";
import Footer from "./Footer";
import InfoSection from "./InfoSection";
import TechnicalExperience from "./TechnicalExperience";
import TechnicalSkills from "./TechnicalSkills";
import SoftSkill from "./SoftSkill";

function Mainpage() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />

      <div id="about" className="scroll-mt-14">
        <DownloadSection />
        <Resumepage />
      </div>

      <div
        id="experience"
        className="scroll-mt-14 mx-4 sm:mx-6 md:mx-10 lg:mx-12 my-5"
      >
        <TechnicalExperience />
      </div>

      <div id="education" className="scroll-mt-14 mx-4 sm:mx-6 md:mx-10 lg:mx-12 my-5">
        <InfoSection />
      </div>

      <div
        id="skills"
        className="
        scroll-mt-14
          flex flex-col lg:flex-row
          gap-4
          mx-4 sm:mx-6 md:mx-10 lg:mx-12
          my-5
          items-stretch
        "
      >
        <TechnicalSkills />
        <SoftSkill />
      </div>

      <div id="achievements" className="scroll-mt-34"></div>

      <Footer />
    </div>
  );
}

export default Mainpage;