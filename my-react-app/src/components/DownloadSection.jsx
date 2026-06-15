import React from 'react'
import { FaDownload } from "react-icons/fa";

function DownloadSection() {
    return (
        <div className='  h-[210px]
    sm:h-[200px]
    md:h-[360px]
    lg:h-[400px] mt-4 mb-8 overflow-hidden bg-gradient-to-r from-[#0072ff] to-[#0057d9]'>

            <div className='inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,white_1px,transparent_1px)] bg-[size:16px_16px]'></div>
                <div className='hidden sm:flex relative z-10 flex justify-between items-start h-full px-10 pt-16 mb-16px'>

                    <div className='text-white text-l font-bold tracking-wide'>
                        Resume
                    </div>

                    <a
                        href="/_DEEPA.RESUME.pdf"
                        download="Deepa_Resume.pdf"
                        className='flex items-center gap-3 border border-white/30 text-white px-5 py-2 backdrop-blur-sm hover:bg-white hover:text-[#0057d9] transition duration-300'
                    >
                        <FaDownload className='text-sm' />
                        <span className='font-semibold text-xs'>
                            Download PDF
                        </span>
                    </a>

                </div>
            </div>
    )
}

export default DownloadSection