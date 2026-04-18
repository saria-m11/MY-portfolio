import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    showBtn && (
      <button
        onClick={scrollToTop}
        className="
          fixed bottom-20 right-8 
          bg-[#0C96E2] 
          text-white 
          p-4 
          cursor-pointer
          rounded-2xl 
          shadow-lg 
          hover:scale-110 
          transition duration-300
          z-50
        "
      >
        <FaArrowUp />
      </button>
    )
  );
};

export default ScrollToTop;