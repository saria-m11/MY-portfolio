import { useEffect, useState } from "react";
import { LiLinks} from "./LiLinks";

const LinksNav = () => {
    const [active, setActive] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            let currentSection = "home";
            LiLinks.forEach((link) => {
                const section = document.getElementById(link.to);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    // إذا السكشن قريب من منتصف الشاشة
                    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                        currentSection = link.to;
                    }
                }
            });
            setActive(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        // تشغيل أولي عند التحميل
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {LiLinks.map((link) => (
                <li key={link.to}>
                    <a
                        href={`#${link.to}`}
                        className={`transition-all duration-300 hover:text-[#0C96E2] hover:scale-125  ${active === link.to
                            ? "text-[#0C96E2] font-bold border-b-2 border-[#0C96E2]"
                            : "text-primary dark:text-white"
                            }`}
                    >
                        {link.text}
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default LinksNav;