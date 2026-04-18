import { useState } from "react";
import { FiX } from "react-icons/fi";
import { LiLinks } from "./LiLinks";
import { HiMenuAlt3 } from "react-icons/hi";
import IconMode from "./IconMode";

const MenuNav = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className="lg:hidden relative">

            {/* زر المينيو */}
            <button onClick={() => setOpen(!open)}>
                {open 
                    ? <FiX className="dark:text-white cursor-pointer hover:text-[#0C96E2] hover:scale-110" size={30} /> 
                    : <HiMenuAlt3 className="dark:text-white cursor-pointer hover:text-[#0C96E2] hover:scale-110" size={30} />
                }
            </button>

            {/* القائمة */}
            <div
                className={`
                    absolute top-14 right-0
                    w-56 sm:w-64
                    bg-white dark:bg-[#1B2431]
                    shadow-xl rounded-2xl p-5
                    flex flex-col gap-5 z-50
                    transition-all duration-300 ease-in-out
                    ${open 
                        ? "opacity-100 translate-y-0 scale-100" 
                        : "opacity-0 -translate-y-3 scale-95 pointer-events-none"}
                `}
            >
                {LiLinks.map((link) => (
                    <a
                        key={link.to}
                        href={`#${link.to}`}
                        onClick={() => setOpen(false)}
                        className="text-primary text-sm sm:text-base hover:text-[#0C96E2] transition"
                    >
                        {link.text}
                    </a>
                ))}

                <div className="pt-2 border-t border-gray-200 dark:border-gray-600">
                    <IconMode />
                </div>
            </div>
        </div>
    );
};

export default MenuNav;