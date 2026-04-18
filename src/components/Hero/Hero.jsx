import React from 'react'

const Hero = ({ id }) => {
    return (
        <section id={id} className='relative overflow-hidden'>

            {/* Background */}
            <div className="absolute inset-0 flex items-center justify-center">
                <img
                    src="/MY-portfolio/assets/img/Lines.png"
                    alt="lines"
                    className="hidden md:block w-full object-cover object-left"
                />

                <div className="absolute inset-0">
                    <img
                        src="/MY-portfolio/assets/img/Blur.png"
                        alt="Blur"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Content */}
            <div className='
                relative z-10
                pt-28 sm:pt-32
                px-4 sm:px-6 lg:px-10
                pb-16 lg:pb-24
                flex flex-col lg:flex-row
                items-center justify-between
                gap-10 lg:gap-0
                max-w-7xl mx-auto
            '>

                {/* Text */}
                <div className='max-w-xl text-center lg:text-left'>
                    <h1 className='
                        text-3xl sm:text-3xl md:text-4xl lg:text-5xl
                        text-primary font-normal leading-snug
                    '>
                        HEY!{" "}
                        <span className='font-bold'>
                            I’m Saria, Frontend Developer
                        </span>
                    </h1>

                    <p className='
                        text-sm sm:text-base
                        text-[#43495B] mt-3 mb-6
                        dark:text-white
                    '>
                        Agency-quality Webflow websites with the personal touch of a freelancer.
                    </p>

                    <a
                        href="/MY-portfolio/assets/pdf/Saria_Moutaz_Moulki_Modern_CV.pdf"
                        download
                        className='
                        inline-block
                        px-6 py-3
                        rounded-md
                        text-primary
                        bg-white dark:bg-[#0C96E299]
                        cursor-pointer
                        hover:text-[#0C96E2]
                        hover:scale-105 transition'
                    >
                        Download Cv
                    </a>
                </div>

                {/* Image */}
                <div className='
                    relative
                    w-[260px] sm:w-[320px] md:w-[380px] lg:w-[430px]
                    h-[260px] sm:h-[320px] md:h-[380px] lg:h-[440px]
                    flex items-center justify-center
                '>

                    {/* Circle */}
                    <img
                        src="/MY-portfolio/assets/img/Circle.png"
                        alt="circle"
                        className="absolute w-full"
                    />

                    {/* Photo */}
                    <img
                        src="/MY-portfolio/assets/img/MYphoto.png"
                        alt="personal"
                        className="
                        absolute
                        top-1/2 left-1/2
                        -translate-x-1/2 -translate-y-1/2
                        h-[110%] w-[80%]
                        object-contain
                        z-10"
                    />

                    {/* Squares */}
                    <img
                        src="/MY-portfolio/assets/img/squers.svg"
                        alt="squares"
                        className="
                            absolute
                            z-20"
                    />
                </div>

            </div>
        </section>
    )
}

export default Hero