const MYExperience = () => {

    const experiences = [
        {
            name: "Experience Designer",
            description: "As a user experience designer, I work on creating easy and seamless digital experiences. I focus on understanding user needs and transforming them into clear and attractive interfaces."
        },
        {
            name: "Frontend Developer",
            description: "A front-end developer specializing in building modern applications and websites using advanced technologies, transforming designs into fast, responsive interfaces."
        }
    ]

    return (
        <div className='
            max-w-7xl mx-auto
            px-4 sm:px-6 lg:px-10
            mt-12
            flex flex-col lg:flex-row
            gap-10 lg:gap-20
        '>

            {experiences.map((experience, index) => (
                <div key={index} className='flex gap-5 lg:gap-8'>

                    {/* Timeline */}
                    <div className='flex flex-col items-center'>
                        <div className='
                            w-4 h-4
                            bg-[#0C96E2]
                            rounded-full
                        '></div>

                        <div className='
                            w-px
                            h-full
                            bg-[#0C96E2]
                            border-dashed
                            mt-2
                        '></div>
                    </div>

                    {/* Content */}
                    <div className='flex flex-col gap-3'>
                        <h1 className='
                            text-[#344054] dark:text-white
                            font-medium
                            text-lg sm:text-xl lg:text-2xl
                        '>
                            {experience.name}
                        </h1>

                        <p className='
                            text-[#98A2B3]
                            text-sm sm:text-base
                            leading-relaxed
                        '>
                            {experience.description}
                        </p>
                    </div>

                </div>
            ))}

        </div>
    )
}

export default MYExperience