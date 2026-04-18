import SocialMedia from './SocialMedia'

const Footer = () => {
    return (
        <footer className='px-4 sm:px-6 lg:px-10 py-10'>

            <hr className='border-[#BEC0BF]' />

            <div className='
                mt-8
                flex flex-col md:flex-row
                gap-6 md:gap-0
                justify-between
                items-center
                text-primary
            '>

                <p className="text-sm sm:text-base text-center md:text-left">
                    © 2026. All Rights Reserved
                </p>

                <p className="text-sm sm:text-base text-center">
                    Development by Saria
                </p>

                <SocialMedia />

            </div>
        </footer>
    )
}

export default Footer