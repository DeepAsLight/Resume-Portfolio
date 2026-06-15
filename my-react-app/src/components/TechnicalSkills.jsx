import React from "react";
import {
  Code2,
  GaugeCircle,
  Cog,
  ShieldCheck,
  RefreshCcw,
  Bug,
  GitBranch,
} from "lucide-react";

const skills = [
  {
    title: "Technical Proficiency",
    percentage: 90,
    icon: <Code2 className="w-4 h-4 text-blue-600" />,
  },
  {
    title: "State Management",
    percentage: 85,
    icon: <RefreshCcw className="w-4 h-4 text-blue-600" />,
  },
  {
    title: "Performance Optimization",
    percentage: 85,
    icon: <GaugeCircle className="w-4 h-4 text-blue-600" />,
  },
  {
    title: "Version Control (Git)",
    percentage: 90,
    icon: <GitBranch className="w-4 h-4 text-blue-600" />,
  },
  {
    title: "CI/CD & Agile",
    percentage: 85,
    icon: <Cog className="w-4 h-4 text-blue-600" />,
  },
  {
    title: "Debugging / Testing",
    percentage: 85,
    icon: <Bug className="w-4 h-4 text-blue-600" />,
  },
];

function TechnicalSkills() {
  return (
    <section className="bg-[#f8f9fb] flex-1">
      <div className="max-w-3xl mx-auto bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] p-4">
        
        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck className="w-6 h-6 text-blue-600" />

          <div className="text-[18px] font-semibold text-[#1c1c1c] tracking-[0.5px]">
            HARD SKILLS
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-5">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                group cursor-pointer
                transition-all duration-300
                hover:scale-[1.01]
              "
            >
              {/* Top Row */}
              <div className="flex items-center justify-between mb-2">
                
                <div className="flex items-center gap-[6px]">
                  <div
                    className="
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  >
                    {skill.icon}
                  </div>

                  <div className="whitespace-nowrap text-[14px] text-gray-700 font-semibold text-base">
                    {skill.title}
                  </div>
                </div>

                <span className="text-gray-700 font-bold text-xs">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-[0.37rem] overflow-hidden">
                <div
                  className="
                    bg-blue-600 h-[0.37rem] rounded-full
                    transition-all duration-700 ease-in-out
                    group-hover:bg-blue-700
                  "
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechnicalSkills;