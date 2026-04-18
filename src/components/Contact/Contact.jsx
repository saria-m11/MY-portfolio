import Details from './Details'
import Input from './Input'

const Contact = ({ id }) => {
    return (
        <section id={id} className='px-4 sm:px-6 lg:px-10 py-20'>

            {/* Title */}
            <div className='text-center lg:text-left'>
                <p className='text-[#0C96E2] font-medium'>
                    Contact
                </p>

                <h2 className='font-semibold text-2xl sm:text-3xl lg:text-4xl text-primary'>
                    Let’s Discuss Your{" "}
                    <span className='text-[#0C96E2]'>Contact</span>
                </h2>
            </div>

            {/* Content */}
            <div className='
                flex flex-col lg:flex-row justify-between
                gap-12 lg:gap-20
                mt-14
            '>

                <Details />

                <div className='flex flex-col gap-6 w-full max-w-2xl'>

                    <Input />

                    <textarea
                        placeholder='Message'
                        className='
                            w-full
                            px-6 py-4
                            h-32 sm:h-40
                            border border-[#BEC0BF]
                            hover:border-[#0C96E2]
                            cursor-pointer
                            rounded-lg
                            text-[#92929D]
                            resize-none
                        '
                    />

                    <button className='
                        bg-[#0C96E2]
                        text-white
                        rounded-lg
                        px-6 py-3
                        w-fit
                        cursor-pointer
                        hover:scale-105 transition
                    '>
                        Send Message
                    </button>

                </div>

            </div>

        </section>
    )
}

export default Contact