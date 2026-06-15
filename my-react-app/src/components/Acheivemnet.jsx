import React from 'react'
import {
  Trophy,
  Star,
} from "lucide-react";

function Acheivemnet() {
  return (
        <div id="achievements" className="p-5 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] ">
          <div className="flex items-center gap-2 mb-5">
            <Trophy className="text-blue-700 w-5 h-5" />
            <div className="text-[18px] font-semibold text-[#1c1c1c] tracking-[0.5px]">
              ACHIEVEMENTS
            </div>
          </div>

          <div className="space-y-4">
            {[
              "Received Best Addition to team award and Outstanding performer",
              "Received Best Caption creator title in All Hands Event",
              "Secured 2nd place in Code Debugging Event of Compute Society of India (CSI) Event",
            ].map((item, index) => (
              <div key={index} className="flex gap-3  items-start">
                <div class="w-6 min-w-6 flex justify-center">
                  <Star className="w-4 h-4 text-blue-700 mt-1" />
                </div>
                <p className="text-left text-sm text-gray-700 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
  )
}

export default Acheivemnet