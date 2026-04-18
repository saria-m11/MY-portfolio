const Input = () => {

    const inputs = [
        { type: "text", placeholder: "Full Name" },
        { type: "email", placeholder: "Your Email" },
        { type: "text", placeholder: "Phone Number", full: true }
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {inputs.map((input, index) => (
                <input
                    key={index}
                    type={input.type}
                    placeholder={input.placeholder}
                    className={`
                        px-5 py-3
                        border border-[#BEC0BF]
                        hover:border-[#0C96E2]
                        rounded-lg
                        text-[#92929D]
                        w-full
                        cursor-pointer
                        ${input.full ? "sm:col-span-2" : ""}
                    `}
                />
            ))}

        </div>
    )
}

export default Input