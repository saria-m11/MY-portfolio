import React from 'react'
import { FaRegDotCircle } from 'react-icons/fa'
import Skills from './Skills'

const About = ({ id }) => {
    return (
        <section id={id} className="overflow-hidden">

            {/* Line */}
            <div className='flex items-center px-4 sm:px-6 lg:px-10'>
                <hr className='border-dashed border-2 border-[#1D2130] dark:border-white w-full' />
                <FaRegDotCircle className='w-5 h-5 sm:w-6 sm:h-6 mx-2 dark:text-white' />
                <hr className='border-dashed border-2 border-[#1D2130] dark:border-white w-full' />
            </div>

            {/* Content */}
            <div className='
                max-w-7xl mx-auto
                flex flex-col lg:flex-row
                items-center
                justify-between
                gap-10
                pt-12
                px-4 sm:px-6 lg:px-10
                pb-4 lg:pb-6
            '>

                {/* Image */}
                <div className='w-full flex justify-center'>
                    <img
                        src="/MY-portfolio/assets/img/imgAbout.png"
                        alt="about"
                        className='block dark:hidden w-[260px] sm:w-[320px] md:w-[400px] lg:w-[500px]'
                    />
                    <img
                        src="/MY-portfolio/assets/img/AboutDark.png"
                        alt="about dark"
                        className='hidden dark:block w-[260px] sm:w-[320px] md:w-[400px] lg:w-[500px]'
                    />
                </div>

                {/* Text */}
                <div className='max-w-xl text-center lg:text-left'>
                    <h2 className='
                        font-semibold text-primary
                        text-2xl sm:text-3xl lg:text-4xl
                    '>
                        About Me
                    </h2>

                    <p className='
                        text-primary
                        mb-8 mt-4
                        text-sm sm:text-base
                        leading-relaxed
                    '>
                        Hello, I'm Saria Moulki I love building elegant, responsive,
                        and interactive websites using technologies like HTML, CSS,
                        JavaScript, and React. I'm passionate about delivering seamless
                        user experiences and always eager to learn new tools and frameworks.
                    </p>

                    <Skills />
                </div>
            </div>
        </section>
    )
}

export default About