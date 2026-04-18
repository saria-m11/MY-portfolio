import MYExperience from './MYExperience'

const Education = ({ id }) => {
    return (
        <section id={id} className='relative overflow-hidden py-20'>

            {/* Background LEFT BOTTOM CORNER */}
            <img
                src="/MY-portfolio/assets/img/Education-bgL.svg"
                alt="Education"
                className="
                    absolute bottom-0 left-0
                    w-24 sm:w-28 md:w-36 lg:w-44
                    opacity-100
                    pointer-events-none
                "
            />

            {/* Background RIGHT TOP CORNER */}
            <img
                src="/MY-portfolio/assets/img/Education-bgR.svg"
                alt="Education"
                className="
                    absolute top-0 right-0
                    w-24 sm:w-28 md:w-36 lg:w-44
                    opacity-100
                    pointer-events-none
                "
            />

            {/* Title */}
            <p className='text-[#0C96E2] font-medium text-lg sm:text-xl text-center'>
                Education and Experience
            </p>

            <h1 className='
                font-semibold text-[#282938] dark:text-white
                text-2xl sm:text-3xl lg:text-4xl
                text-center mt-2
            '>
                Education & Experience
            </h1>

            {/* Content */}
            <MYExperience />
        </section>
    )
}

export default Education