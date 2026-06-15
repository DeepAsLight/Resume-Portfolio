import React from "react";
import { BriefcaseBusiness } from "lucide-react";
import { useNavigate } from "react-router-dom";

const experiences = [

     {
    id: "ibm-barclays",
    duration: "Feb 2026 -\nPresent",
    company: "IBM",
    role: "Application Developer",
    client: "Barclays",
    location: "Pune, India",
    points: [
      "Worked on BOLT – credit refund project for users.",
      "Worked on ODT project with ReactJS and Redux.",
      "Developed features like Activation / Deactivation logs and service configuration updates.",
    ],
    skills: [
      "ReactJS",
      "Redux",
      "Jest",
      "JavaScript",
      "HTML",
      "CSS3",
      "Cypress",
    ],
  },

  {
    id: "ibm-mercedes",
    duration: "Nov 2024 -\nFeb 2026",
    company: "IBM",
    role: "Application Developer",
    client: "Mercedes Benz",
    location: "Bangalore, India",
    points: [
      "Integrated software components and third-party programs to measure accessibility and functionality.",
      "Provided weekly detailed project reports to keep manager informed on milestones and updates.",
    ],
    skills: [
      "AngularJS",
      "React",
      "HTML5",
      "SCSS",
      "Bootstrap",
      "Material UI",
      "AWS",
      "Agile",
    ],
  },

 
  {
    id: "bewakoof-sde2",
    duration: "Nov 2022 -\nJuly 2023",
    company: "Bewakoof Pvt Ltd",
    role:"Software Development Engineer 2",
    client: "",
    location: "Bangalore, India",
    points: [
      "Worked on wishlist, backInStock, and cart functionalities.",
      "Handled coupon implementation and website performance optimization.",
      "Supported code review, integration, and validation processes.",
    ],
    skills: [
      "ReactJS",
      "Redux",
      "HTML5",
      "SCSS",
      "Webpack",
      "Performance Optimization",
      "Agile",
    ],
  },

    {
    id: "tarento-ola",
    duration: "June 2021 -\nAug 2022",
    company: "Tarento Technologies",
    role: "Software Developer",
    client: "OLA",
    location: "Bangalore, India",
    points: [
      "Built full-stack e-commerce applications using ReactJS.",
      "Integrated APIs and created reusable templates.",
      "Worked on scalable frontend architecture.",
    ],
    skills: [
      "ReactJS",
      "Redux",
      "Thunk",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Git",
      "AWS",
      "Agile",
    ],
  },
  {
    id: "proven-ui-dev",
    duration: "Feb 2021 -\nJune 2021",
    company: "Proven",
    role: "UI Developer",
    client: "",
    location: "Bangalore, India",
    points: [
      "Worked on e-commerce delivery applications.",
      "Designed responsive UI and integrated APIs.",
      "Provided weekly project reports and updates.",
    ],
    skills: [
      "ReactJS",
      "NextJS",
      "VueJS",
      "Vuex",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },

   {
    id: "honeysys-frontend",
    duration: "Nov 2019 -\nFeb 2021",
    company: "Honeysys Pvt Ltd",
    role:" Fullstack frontend developer",
    client: "",
    location: "Bangalore, India",
    points: [
      "Worked on chatbot development using AngularJS.",
      "Built reusable chatbot modules for multiple projects.",
      "Integrated multiple bots into one platform.",
    ],
    skills: [
      "AngularJS",
      "Vue",
      "Vuex",
      "Jest",
      "HTML",
      "CSS3",
      "Cypress",
    ],
  },

];

function TechnicalExperience() {
  const navigate = useNavigate();

  const handleNavigation = (id) => {
    navigate(`/experience/${id}`);
  };

  return (
    <section className="bg-white">
      <div className="p-[20px_20px] shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
        
        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <BriefcaseBusiness className="w-4 h-4 text-blue-700" />

          <div className="text-[18px] font-semibold text-[#1c1c1c] tracking-[0.5px]">
           PROFESSIONAL EXPERIENCE
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
            //   onClick={() => handleNavigation(exp.id)}
              className="
                grid grid-cols-1 md:grid-cols-[120px_30px_1fr]
                gap-2 pb-2 relative
                cursor-pointer group
              "
            >
              {/* Left Date */}
              <div className="text-left md:text-right pt-2">
                <p
                  className="
                    text-blue-600 font-semibold whitespace-pre-line
                    transition-all duration-300
                    group-hover:text-blue-800
                  "
                >
                  {exp.duration}
                </p>
              </div>

              {/* Timeline */}
              <div className="hidden md:flex relative justify-center">
                
                {/* Circle */}
                <div
                  className="
                    w-4 h-4 rounded-full border-4 border-blue-600
                    bg-white z-10 mt-2
                    transition-all duration-300
                    group-hover:scale-125
                    group-hover:border-blue-800
                    group-hover:shadow-lg
                  "
                />

                {/* Line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute top-6 w-[2px] h-full bg-gray-300"></div>
                )}
              </div>

              {/* Card */}
              <div
                className="
                  border border-transparent rounded-xl p-2
                  transition-all duration-300
                  hover:bg-blue-50
                  hover:border-blue-200
                  hover:shadow-xl
                  hover:-translate-y-1
                "
              >
                <h3
                  className="
                  text-left text-blue-700 font-bold text-m
                    transition-colors duration-300
                    group-hover:text-blue-900
                  "
                >
                  {exp.company}
                </h3>

<p className="text-left text-blue-700 text-sm mb-3">
                  {exp.role} 
                </p>
                <p className="text-left text-gray-700 text-sm mb-3">
                  {exp.client && `[Client: ${exp.client}]`} {exp.client && '•'} {exp.location}
                </p>

                <ul className="text-left list-disc ml-5 text-gray-700 text-sm space-y-1">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="
                        px-3 py-1 text-xs rounded-full
                        bg-blue-100 text-blue-700
                        font-medium
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Hover Text */}
                {/* <div
                  className="
                    mt-4 text-sm font-medium text-blue-700
                    opacity-0 translate-y-2
                    transition-all duration-300
                    group-hover:opacity-100
                    group-hover:translate-y-0
                  "
                >
                  Click to view project details →
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechnicalExperience;