import { FaArrowRightLong } from "react-icons/fa6"

const Risk = () => {
    return (
        <section className="px-4 sm:px-6 lg:px-10 py-16">

            <div className="relative max-w-7xl mx-auto min-h-86 flex items-center justify-between">

                {/* الخلفيات */}
                <div className="absolute w-full h-full rounded-4xl bg-[#0C96E2] rotate-2"></div>
                <div className="absolute w-full h-full rounded-4xl bg-[#583FBC] z-10"></div>

                {/* الخطوط */}
                <div className="absolute w-full h-full top-5 z-20">
                    <img src="/MY-portfolio/assets/img/LInesRisk.svg" alt="" className="w-full h-full object-cover rounded-4xl" />
                </div>

                {/* المحتوى */}
                <div className="
                    relative z-30
                    text-white
                    flex flex-col lg:flex-row
                    items-center justify-between
                    w-full
                    px-6 sm:px-10 lg:px-14
                    py-10 lg:py-12
                    gap-6 lg:gap-0
                ">

                    {/* النص */}
                    <div className="max-w-xl text-center lg:text-left">
                        <h2 className="
                            font-semibold
                            text-2xl sm:text-3xl lg:text-5xl
                        ">
                            Try me out, risk free!
                        </h2>

                        <p className="mt-2.5 text-sm sm:text-base">
                            If you’re not happy with the design after the first draft,
                            I’ll refund your deposit, <span className="font-bold">no questions asked</span>
                        </p>
                    </div>

                    {/* الزر */}
                    <a
                        href="#contact"
                        className="
                            flex items-center gap-3
                            bg-[#0C96E2]
                            px-6 py-3
                            rounded-md
                            text-white
                            transition-all duration-300
                            hover:scale-105
                        "
                    >
                        Contact
                        <FaArrowRightLong />
                    </a>

                </div>

            </div>
        </section>
    )
}

export default Risk