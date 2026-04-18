import { IoCallOutline, IoLocationOutline } from 'react-icons/io5'
import { MdOutlineEmail } from 'react-icons/md'

const Details = () => {

    const OllDetails = [
        { icon: <IoCallOutline className='w-6 h-6' />, name: "Call Me", description: "+963932887131" },
        { icon: <MdOutlineEmail className='w-6 h-6' />, name: "Email Me", description: "saria.work.11@gmail.com" },
        { icon: <IoLocationOutline className='w-6 h-6' />, name: "Address", description: "Damascus, Syria" }
    ]

    return (
        <div className='flex flex-col gap-8'>

            {OllDetails.map((detail, index) => (
                <div key={index} className='flex items-center gap-4'>

                    <div className='
                        bg-[#0C96E2]
                        text-white
                        w-12 h-12
                        flex items-center justify-center
                        rounded-md
                    '>
                        {detail.icon}
                    </div>

                    <div>
                        <p className='text-[#92929D] text-sm'>
                            {detail.name}
                        </p>

                        <b className='text-primary font-medium'>
                            {detail.description}
                        </b>
                    </div>

                </div>
            ))}

        </div>
    )
}

export default Details