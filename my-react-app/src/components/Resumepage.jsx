import React from 'react';
import {
    FaLinkedinIn,
    FaGithub,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaDownload
} from 'react-icons/fa';

function Resumepage() {
    return (
        <div
            className="
                shadow-[0_8px_24px_rgba(0,0,0,0.15)]
                mx-4 sm:mx-6 md:mx-10 lg:mx-12
                mt-[-180px] sm:mt-[-220px] md:mt-[-260px] lg:mt-[-292px]
                bg-white
                rounded-t-[12px]
                overflow-hidden
            "
        >
            {/* HEADER */}
            <div
                className="
                    bg-[linear-gradient(90deg,#0b1320_0%,#0f1d35_50%,#0b1320_100%)]
                    p-5 md:p-6
                    flex
                    flex-col
                    lg:flex-row
                    justify-between
                    gap-4
    lg:gap-8
                    relative
                "
            >
                {/* MOBILE DOWNLOAD ICON */}
                <a
                    href="/_DEEPA.RESUME.pdf"
                    download="Deepa_Resume.pdf"
                    className="
                        absolute
                        top-5
                        right-5
                        sm:hidden
                        text-white
                        hover:text-[#1d7df2]
                        transition-all
                        duration-300
                         z-50
                    "
                    aria-label="Download Resume"
                >
                    <FaDownload size={20} />
                </a>

                {/* LEFT SECTION */}
                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        items-center
                        sm:items-start
                        gap-5
                        text-center
                        sm:text-left
                    "
                >
                    {/* PROFILE IMAGE */}
                    <div
                        className="
                            w-[110px]
                            h-[110px]
                            sm:w-[130px]
                            sm:h-[130px]
                            md:w-[150px]
                            md:h-[150px]
                            lg:w-[170px]
                            lg:h-[170px]
                            rounded-full
                            overflow-hidden
                            border-[4px]
                            border-white
                            shadow-[0_4px_12px_rgba(0,0,0,0.3)]
                            shrink-0
                        "
                    >
                        <img
                            src="/profile.png"
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* INFO */}
                    <div className="text-white">
                        <div
                            className="
                                text-xl
                                sm:text-2xl
                                md:text-[26px]
                                font-medium
                                tracking-[1px]
                                flex
                                justify-center
                                sm:justify-start
                            "
                        >
                            DEEPA KUMARI
                        </div>

                        <p
                            className="
                                text-[#1d7df2]
                                text-base
                                md:text-lg
                                font-normal
                                mt-3
                                md:mt-4
                                flex
                                justify-center
                                sm:justify-start
                            "
                        >
                            Frontend Developer
                        </p>

                        <div className="mt-4 md:mt-5">
                            <div
                                className="
                                    flex
                                    items-center
                                    justify-center
                                    sm:justify-start
                                    gap-2
                                    mb-2
                                    text-sm
                                    md:text-base
                                "
                            >
                                <FaMapMarkerAlt />
                                <span>Poland</span>
                            </div>

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-center
                                    sm:justify-start
                                    gap-2
                                    mb-2
                                    text-sm
                                    md:text-base
                                "
                            >
                                <FaPhoneAlt />
                                <span className="break-all">
                                    +48 780604295 / +91 8073458343
                                </span>
                            </div>

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-center
                                    sm:justify-start
                                    gap-2
                                    text-sm
                                    md:text-base
                                "
                            >
                                <FaEnvelope />
                                <span className="break-all">
                                    kumarideepadev1996@gmail.com
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div
                    className="
                        text-white
                        flex
                        flex-col
                        justify-center
                        text-center
                        lg:text-left
                    "
                >
                    {/* LINKEDIN */}
                    <div
                        className="
                            flex
                            flex-col
                            sm:flex-row
                            items-center
                            gap-3
                            sm:gap-5
                            mb-4
                        "
                    >
                        <div
                            className="
                                hidden
                                md:flex
                                bg-[#0a66c2]
                                p-1
                                rounded-md
                                flex
                                items-center
                                justify-center
                            "
                        >
                            <FaLinkedinIn />
                        </div>

                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                text-white
                                no-underline
                                transition-all
                                duration-300
                                text-sm
                                md:text-base
                                hover:text-[#1d7df2]
                                break-all
                            "
                        >
                            https://www.linkedin.com/in/deepa-kumari
                        </a>
                    </div>

                    {/* GITHUB */}
                    <div
                        className="
                            flex
                            flex-col
                            sm:flex-row
                            items-center
                            gap-3
                            sm:gap-5
                        "
                    >
                         <div
                            className="
                                hidden
                                md:flex"><FaGithub size={24} /></div>

                        <a
                            href="https://github.com/DeepAsLight"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                text-white
                                no-underline
                                transition-all
                                duration-300
                                text-sm
                                md:text-base
                                hover:text-[#1d7df2]
                                break-all
                            "
                        >
                            https://github.com/DeepAsLight
                        </a>
                    </div>
                </div>
            </div>

            {/* ABOUT SECTION */}
            <div
                className="
                    bg-white
                    px-5
                    sm:px-6
                    md:px-7
                    py-5
                    md:py-6
                    border-t
                    border-gray-200
                "
            >
                <div className="flex items-center gap-3 mb-5">
                    <div
                        className="
                            w-7
                            h-7
                            rounded-full
                            border-2
                            border-[#1d7df2]
                            flex
                            items-center
                            justify-center
                            text-[#1d7df2]
                        "
                    >
                        <FaEnvelope size={12} />
                    </div>

                    <div
                        className="
                            text-base
                            md:text-lg
                            font-semibold
                            text-[#1c1c1c]
                            tracking-[0.5px]
                        "
                    >
                        ABOUT ME
                    </div>
                </div>

                <div
                    className="
                        text-sm
                        md:text-[15px]
                        leading-7
                        text-[#4b5563]
                        font-normal
                        text-left
                    "
                >
                    <p>
                        Experienced frontend software developer proficient in
                        ReactJS, VueJS, NextJS, Angular, JavaScript (ES6+),
                        TypeScript, Redux, Webpack, Bootstrap, HTML5, CSS3,
                        CI/CD, Performance Optimization, Git, Agile, and
                        Roadmap with a focus on creating efficient and scalable
                        solutions. Skilled in collaborating within
                        interdisciplinary teams to deliver exceptional user
                        experiences. Passionate about continuous learning and
                        staying updated with the latest technologies. Committed
                        to excellence, problem-solving, and driving positive
                        change through technology. Dedicated to mentoring and
                        sharing knowledge within the tech community. Holding
                        TRC in Poland.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Resumepage;