import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import {
    headerSection,
    connectingSection,
} from "../assets/mocks/HeaderData";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div
            className="
                fixed
                top-0
                left-0
                w-full
                z-[9999]
            "
        >
            <div
                className="
                    max-w-[1125px]
                    mx-auto
                    bg-[#0053AE]
                    text-white
                    border-b
                    border-gray-300
                    shadow-md
                "
            >
                {/* Header Row */}
                <div
                    className="
                        flex
                        items-center
                        justify-between
                        px-4
                        sm:px-6
                        md:px-10
                        py-4
                    "
                >
                    {/* LEFT SIDE ICONS */}
                    <div
                        className="
                            flex
                            items-center
                            gap-5
                            sm:gap-6
                            text-lg
                            sm:text-xl
                        "
                    >
                        {connectingSection.map((item, i) => {
                            const IconComponent = item.icon;

                            return (
                                <a
                                    key={i}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cursor-pointer hover:opacity-80 transition"
                                    aria-label={item.alt}
                                >
                                    <IconComponent />
                                </a>
                            );
                        })}
                    </div>

                    {/* Desktop Menu */}
                    <div
                        className="
                            hidden
                            md:flex
                            items-center
                            gap-6
                            lg:gap-8
                            text-xs
                            lg:text-sm
                            font-semibold
                        "
                    >
                        {headerSection.map((item, i) => (
                            <a
                                key={i}
                                href={`#${item.route}`}
                                className="
                                    cursor-pointer
                                    hover:text-gray-200
                                    transition
                                    whitespace-nowrap
                                "
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-xl"
                        aria-label="Toggle Menu"
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                <div
                    className={`
                        md:hidden
                        overflow-hidden
                        transition-all
                        duration-300
                        ${
                            menuOpen
                                ? "max-h-96 border-t border-blue-400"
                                : "max-h-0"
                        }
                    `}
                >
                    <div className="bg-[#00489a]">
                        {headerSection.map((item, i) => (
                            <a
                                key={i}
                                href={`#${item.route}`}
                                onClick={() => setMenuOpen(false)}
                                className="
                                    block
                                    px-6
                                    py-4
                                    text-sm
                                    font-medium
                                    border-b
                                    border-blue-400
                                    hover:bg-[#003d82]
                                    transition
                                "
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;