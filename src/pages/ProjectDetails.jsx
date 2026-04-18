import { useParams } from "react-router-dom";
import { useState } from "react";
import { OLLProjects } from "../components/Projectss/ArryaProjects";
import { LuCircleArrowOutUpRight } from "react-icons/lu";
import { FaRegDotCircle } from "react-icons/fa";
import { SlSizeFullscreen } from "react-icons/sl";
import MYProjects from "../components/Projectss/MYProjects";

const ProjectDetails = () => {
    const { id } = useParams();
    const [isOpen, setIsOpen] = useState(false);

    const project = OLLProjects.find(p => p.id === Number(id));

    if (!project) {
        return (
            <div className="p-10 md:p-20 text-center text-xl md:text-2xl">
                Project Not Found
            </div>
        );
    }

    return (
        <section className="w-full">

            {/* MAIN SECTION */}
            <div className="px-4 md:px-10 lg:px-18 pt-24 md:pt-32 lg:pt-42 flex flex-col lg:flex-row gap-10 min-h-[400px]">

                {/* IMAGE */}
                <div className="w-full lg:w-1/2 relative group">
                    <img
                        src={project.src}
                        alt={project.name}
                        className="w-full h-auto object-contain rounded-lg"
                    />

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6 rounded-lg">
                        
                        <button
                            onClick={() => setIsOpen(true)}
                            className="text-white w-10 h-10 md:w-14 md:h-14 hover:scale-125 transition"
                        >
                            <SlSizeFullscreen className="w-full h-full" />
                        </button>

                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white w-10 h-10 md:w-14 md:h-14 hover:scale-125 transition"
                        >
                            <LuCircleArrowOutUpRight className="w-full h-full" />
                        </a>
                    </div>
                </div>

                {/* CONTENT */}
                <div className="w-full lg:w-[572px] flex flex-col gap-6 justify-between">

                    {/* TITLE */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                            <h1 className="text-primary dark:text-white font-semibold text-2xl md:text-3xl">
                                {project.name}
                            </h1>
                            <p className="text-[#A6A6A6] font-medium text-sm md:text-base">
                                {project.time}
                            </p>
                        </div>

                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0C96E2] w-8 h-8 md:w-9 md:h-9"
                        >
                            <LuCircleArrowOutUpRight className="w-full h-full" />
                        </a>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-primary dark:text-white text-sm md:text-base leading-relaxed">
                        {project?.descriptionTOproject}
                    </p>

                    {/* DETAILS */}
                    <div className="flex flex-col gap-3 text-primary dark:text-white text-sm md:text-base">

                        <p>
                            <span className="font-medium">Basic Languages:</span>{" "}
                            {project.languages || "No languages specified"}
                        </p>

                        <p>
                            <span className="font-medium">Framework:</span>{" "}
                            {project.framework || "No framework used"}
                        </p>

                        <p>
                            <span className="font-medium">Libraries:</span>{" "}
                            {project.libraries || "No libraries used"}
                        </p>
                    </div>

                    {/* BUTTON */}
                    <button className="text-white rounded-lg w-full md:w-40 h-12 bg-[#0C96E2] hover:opacity-90 transition">
                        <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Github Repo
                        </a>
                    </button>

                </div>
            </div>

            {/* FULLSCREEN MODAL */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
                    onClick={() => setIsOpen(false)}
                >
                    <img
                        src={project.src}
                        alt={project.name}
                        className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
                    />
                </div>
            )}

            {/* DIVIDER */}
            <div className="flex items-center mt-10 px-4 md:px-10 lg:px-18">
                <hr className="border-dashed border-2 border-[#1D2130] dark:border-white w-full" />
                <FaRegDotCircle className="w-5 h-5 md:w-6 md:h-6 dark:text-white mx-2" />
                <hr className="border-dashed border-2 border-[#1D2130] dark:border-white w-full" />
            </div>

            {/* MORE PROJECTS */}
            <div className="px-4 md:px-10 lg:px-18 py-10">
                <p className="font-medium text-lg md:text-[20px] text-[#0C96E2]">
                    Portfolio
                </p>

                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-primary">
                    The Best <span className="text-[#0C96E2]">Projects</span>
                </h2>

                <MYProjects excludeId={project.id} slider />
            </div>

        </section>
    );
};

export default ProjectDetails;