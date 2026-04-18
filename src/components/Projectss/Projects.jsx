import { MdArrowOutward } from "react-icons/md"
import { Link } from "react-router-dom"
import MYProjects from "./MYProjects"

const Projects = ({ id }) => {
    return (
        <section id={id} className="py-20 px-4 sm:px-6 lg:px-10">

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">

                {/* Title */}
                <div>
                    <p className="font-medium text-lg sm:text-xl text-[#0C96E2]">
                        Portfolio
                    </p>

                    <h2 className="max-w-xl font-semibold text-2xl sm:text-3xl lg:text-4xl text-primary">
                        My Creative Works Latest{" "}
                        <span className="text-[#0C96E2]">Projects</span>
                    </h2>
                </div>

                {/* Button */}
                <a
                href="https://github.com/saria-m11"
                target="_blank"
                    className="
                        px-6 py-3
                        bg-[#0C96E2]
                        text-white
                        flex items-center gap-2
                        rounded-lg
                        hover:scale-105 transition
                    "
                >
                    View Github
                    <MdArrowOutward />
                </a>

            </div>

            <MYProjects />
        </section>
    )
}

export default Projects