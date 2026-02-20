import { Popover } from '@headlessui/react'
import Link from 'next/link'
import ResumeIcon from '@mui/icons-material/AssignmentInd';
import Image from 'next/image';

export default function OnePageNavbar() {
    return (
        <header className="bg-transparent text-gray-900 w-full dark:text-white">
            <nav className="bg-white dark:bg-midnight-black mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8 shadow-lg rounded-b-md">
                {/* Logo */}
                <div className="flex lg:flex-1">
                    <a href={"#top"}>
                        <Image width={32} height={32} src="/logo.png" alt="" />
                    </a>
                </div>

                {/* Middle Icons */}
                <Popover.Group className="hidden lg:flex gap-x-6 font-semibold leading-6">
                    <a href={"#about"} className="px-3 py-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition ease-in duration-200">
                        About Me
                    </a>
                    <a href={"#reviews"} className="px-3 py-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition ease-in duration-200">
                        Reviews
                    </a>
                    <a href={"#contact"} className="px-3 py-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition ease-in duration-200">
                        Contact
                    </a>
                </Popover.Group>

                {/* Right Buttons */}
                <div className="flex flex-1 justify-end cursor-default gap-4">
                    <Link href='#'>
                        <ResumeIcon fontSize='large' className='hover:bg-gray-200 rounded-full p-1 text-indigo-600 transition ease-in duration-200' />
                    </Link>
                </div>
            </nav>
        </header>
    )
}