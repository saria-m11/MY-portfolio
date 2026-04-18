import { LuCircleArrowOutUpRight } from "react-icons/lu";
import { Link } from "react-router-dom";
import { OLLProjects } from "./ArryaProjects";
import { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const MYProjects = ({ excludeId, slider }) => {

    const filteredProjects = excludeId
        ? OLLProjects.filter(p => p.id !== excludeId)
        : OLLProjects;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setItemsPerView(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerView(2);
            } else {
                setItemsPerView(3);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const nextSlide = () => {
        if (currentIndex < filteredProjects.length - itemsPerView) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    if (!slider) {
        return (
            <div className="flex flex-wrap gap-10 justify-center">
                {filteredProjects.map((project) => (
                    <div key={project.id}
                        className="flex flex-col max-w-92 min-h-80 justify-between text-primary  shadow-lg rounded-xl">
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="w-full min-h-55">
                            <img src={project.src} alt={project.name} className="w-full  object-contain hover:scale-105 transition duration-300" />
                        </a>

                        <div className="flex justify-between items-center p-2">
                            <div>
                                <h3 className="font-semibold text-2xl mb-3">
                                    {project.name}
                                </h3>
                                <p>{project.description}</p>
                            </div>

                            <Link to={`/project/${project.id}`} className="text-[#0C96E2] w-9 h-9">
                                <LuCircleArrowOutUpRight className="w-full h-full" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className=" overflow-hidden">

            <div className="flex justify-end items-center gap-3 mb-5">
                {/* زر السابق */}
                <button onClick={prevSlide} className="  text-[#0C96E2] rounded-full dark:border-[#0C96E2] border p-3 shadow"> <IoIosArrowBack /></button>

                {/* زر التالي */}
                <button onClick={nextSlide} className="   text-[#0C96E2] rounded-full dark:border-[#0C96E2] border p-3  shadow"> <IoIosArrowForward /></button>
            </div>

            {/* السلايدر */}
            <div
                className="flex transition-transform duration-500 p-4"
                style={{
                    transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                }}
            >
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="flex-shrink-0 px-4 text-primary  shadow-lg rounded-xl"
                        style={{ width: `${100 / itemsPerView}%` }}
                    >
                        <div className="flex flex-col min-h-80 justify-between text-primary">

                            <a href={project.url} target="_blank">
                                <img
                                    src={project.src}
                                    className="w-full h-60  object-contain hover:scale-105 transition duration-300"
                                />
                            </a>

                            <div className="flex justify-between items-center mt-4 p-2">
                                <div>
                                    <h3 className="font-semibold text-2xl mb-3">
                                        {project.name}
                                    </h3>
                                    <p>{project.description}</p>
                                </div>

                                <Link to={`/project/${project.id}`} className="text-[#0C96E2] w-9 h-9">
                                    <LuCircleArrowOutUpRight className="w-full h-full" />
                                </Link>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};



export default MYProjects;