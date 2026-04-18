import React, { useEffect, useState } from 'react'
import { FaMoon } from 'react-icons/fa'
import { FiSun } from 'react-icons/fi';

const IconMode = () => {
    const [darkMode, setDarkMode] = useState(false);

    // عند التغيير يضيف/يحذف كلاس dark
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <button
            onClick={() => setDarkMode(!darkMode) }
            className='hover:scale-125 cursor-pointer'
        >
            {darkMode ? <FiSun className="dark:text-white" /> : <FaMoon />}
        </button>
    );
};

export default IconMode
