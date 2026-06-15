import React from 'react'
import {
  GraduationCap,
  Trophy,
  Star,
  Building2,
  School,
} from "lucide-react";

function Education() {
    return (
        <div id="education" className="p-5 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] ">
            <div className="flex items-center gap-2 mb-5">
                <GraduationCap className="text-blue-700 w-5 h-5" />
                <div className="text-[18px] font-semibold text-[#1c1c1c] tracking-[0.5px]">
                    EDUCATION BACKGROUND
                </div>
            </div>

            <div className="space-y-5 relative border-l-2 border-blue-200 ml-3">
                {/* Item 1 */}
                <div className="relative pl-6">
                    <div className="absolute -left-[14px] top-1 bg-white border-2 border-blue-600 rounded-full p-1">
                        <School className="w-3 h-3 text-blue-700" />
                    </div>

                    <h3 className="text-sm font-semibold text-blue-700 text-left">
                        Bachelor of Engineering - Computer Science
                    </h3>
                    <p className="text-xs text-gray-600 text-left">
                        Visvesvaraya Technological University
                    </p>
                    <p className="text-xs text-gray-500 text-left">
                        Bangalore - 2019, Secured 8.5 / 10 CGPA
                    </p>
                </div>

                {/* Item 2 */}
                <div className="relative pl-6">
                    <div className="absolute -left-[11px] top-1 bg-white border-2 border-blue-600 rounded-full p-1">
                        <Building2 className="w-3 h-3 text-blue-700" />
                    </div>

                    <h3 className="text-sm font-semibold text-blue-700 text-left">
                        Higher Secondary School - XII
                    </h3>
                    <p className="text-xs text-gray-600 text-left">
                        East Point College
                    </p>
                    <p className="text-xs text-gray-500 text-left">
                        Bangalore - 2015, Secured 85%
                    </p>
                </div>

                {/* Item 3 */}
                <div className="relative pl-6">
                    <div className="absolute -left-[11px] top-1 bg-white border-2 border-blue-600 rounded-full p-1">
                        <GraduationCap className="w-3 h-3 text-blue-700" />
                    </div>

                    <h3 className="text-sm font-semibold text-blue-700 text-left">
                        High School - X
                    </h3>
                    <p className="text-xs text-gray-600 text-left">
                        Lake Montfort School
                    </p>
                    <p className="text-xs text-gray-500 text-left">
                        Bangalore - 2013, Secured 9 / 10 CGPA
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Education