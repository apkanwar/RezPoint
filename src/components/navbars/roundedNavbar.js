import { Popover } from '@headlessui/react'
import ResumeIcon from '@mui/icons-material/AssignmentInd';
import Link from 'next/link'

export default function RoundedNavbar() {
    return (
        <div className='transition-none'>
            <header className="bg-white text-custom-black dark:bg-midnight-black dark:text-white rounded-full w-[95vw] m-auto">
                <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
                    {/* Logo */}
                    <div className="flex lg:flex-1">
                        <Link href={"/"}>
                            <img className="h-8 w-auto" src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600" alt="Logo" />
                        </Link>
                    </div>

                    <div className="flex lg:hidden">
                        <Link href={"/"} className='xl:hidden mx-4 my-0 p-2 hover:bg-gray-300 rounded-full'>
                            <ResumeIcon fontSize='large' />
                        </Link>
                    </div>

                    {/* Right Icons */}
                    <Popover.Group className="hidden lg:flex lg:gap-x-14 font-semibold leading-6 text-lg">
                        <div className="relative transition-none">
                            <Link href={"/"} >
                                About
                            </Link>
                        </div>
                        <div className="relative transition-none">
                            <Link href={"/"}>
                                Resume
                            </Link>
                        </div>
                        <div className="relative transition-none">
                            <Link href={"/"}>
                                Contact
                            </Link>
                        </div>
                    </Popover.Group>
                </nav>
            </header >
        </div>
    )
}