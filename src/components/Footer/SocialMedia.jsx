import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { TbBrandGithubFilled } from 'react-icons/tb'

const SocialMedia = () => {

    const socal = [
        { icon: <FaFacebookF />, link: "https://www.facebook.com/share/18GRjBG74Z/?mibextid=wwXIfr" },
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/in/saria-moulki-721b50402?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
        { icon: <FaInstagram />, link: "https://www.instagram.com/saria_moulki?igsh=MWx3ZWExODV0ZnpwMg%3D%3D&utm_source=qr" },
        { icon: <TbBrandGithubFilled />, link: "https://github.com/saria-m11" }
    ]

    return (
        <div className='flex items-center gap-3'>

            {socal.map((app, index) => (
                <a
                    key={index}
                    href={app.link}
                    target="_blank"
                    className='
                        w-9 h-9
                        flex items-center justify-center
                        bg-[#0C96E2]
                        text-white
                        rounded-full
                        hover:scale-110 transition
                    '
                >
                    {app.icon}
                </a>
            ))}

        </div>
    )
}

export default SocialMedia