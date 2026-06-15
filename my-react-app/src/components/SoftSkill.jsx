import React from "react";
import { Users, CheckCircle } from "lucide-react";

function SoftSkill() {
  const skills = [
    "Problem solving",
    "Teamwork",
    "Decision making",
    "Communication",
    "Multi-tasking",
    "Attention to Detail",
    "Leadership",
  ];

  return (
    <div className="flex-1 w-full max-w-md bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.15)] ">
      
      {/* Heading */}
      <div className="mb-6 flex items-center gap-3">
        <Users className="h-7 w-7 text-blue-600" />

        <div className="text-[18px] font-semibold text-[#1c1c1c] tracking-[0.5px]">
          SOFT SKILLS
        </div>
      </div>

      {/* Skills List */}
      <div className="flex flex-col gap-4">
        {skills.map((skill, index) => (
          <div key={index} className="flex items-center gap-3">
            
            {/* Icon */}
            <CheckCircle className="h-5 w-5 text-blue-600" />

            {/* Text */}
            <p className="text-[16px] font-medium text-gray-700">
              {skill}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SoftSkill;