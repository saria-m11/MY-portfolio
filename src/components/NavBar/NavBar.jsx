import LinksNav from './LinksNav'
import MenuNav from './MenuNav'
import IconMode from './IconMode'

const NavBar = () => {
    return (
        <div className='
            fixed z-50 top-4 left-1/2 -translate-x-1/2
            w-[95%] max-w-7xl
            px-4 sm:px-6 lg:px-10
            py-3 sm:py-4
            flex justify-between items-center
            bg-[#ffffffd7] dark:bg-[#1B2431d7]
            shadow-lg rounded-xl backdrop-blur
        '>
            {/* Logo */}
            <p className='font-semibold text-primary text-lg sm:text-xl lg:text-2xl'>
                saria moulki
            </p>

            {/* Desktop Links */}
            <LinksNav />

            {/* Desktop Mode */}
            <div className='hidden lg:flex'>
                <IconMode />
            </div>

            {/* Mobile Menu */}
            <MenuNav />
        </div>
    )
}

export default NavBar