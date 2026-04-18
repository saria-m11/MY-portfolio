const Skills = () => {

    const ollSkills = [
        { name: "HTML5", value: 90 },
        { name: "CSS3", value: 85 },
        { name: "Javascript", value: 95 },
        { name: "React", value: 90 }
    ]

    return (
        <div className='flex flex-col gap-6'>

            {ollSkills.map((skill, index) => (
                <div key={index} className='flex flex-col gap-2'>

                    {/* الاسم + النسبة */}
                    <div className="flex justify-between items-center text-sm sm:text-base">
                        <span className="font-semibold text-primary">
                            {skill.name}
                        </span>
                    </div>

                    {/* البار */}
                    <div className="relative w-full bg-[#EDECEC] rounded-md h-2 sm:h-3">

                        {/* progress */}
                        <div
                            className="bg-[#0C96E2] h-full rounded-md relative"
                            style={{ width: `${skill.value}%` }}
                        >

                            {/* 🔥 المؤشر (الدائرة + الرقم) */}
                            <div className="
                                absolute 
                                right-0 
                                -top-8 
                                translate-x-1/2 
                                flex flex-col items-center
                            ">

                                {/* الرقم */}
                                <div className="
                                    bg-[#0C96E2] 
                                    text-white 
                                    text-xs 
                                    px-2 py-1 
                                    rounded-md
                                    shadow-md
                                ">
                                    {skill.value}%
                                </div>

                                {/* الدائرة */}
                                <div className="
                                    w-4 h-4 
                                    border-2 border-[#0C96E2] 
                                    bg-[#EDECEC] 
                                    rounded-full
                                    mt-1
                                "></div>

                            </div>
                        </div>
                    </div>

                </div>
            ))}
        </div>
    )
}

export default Skills