import { Fab } from "@mui/material";
import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useState } from 'react'
import { Email, Add, Close } from '@mui/icons-material';
import Image from "next/image";

export default function FAB() {
    let [isOpen, setIsOpen] = useState(false)

    function closeModal() {
        setIsOpen(false)
    }

    function openModal() {
        setIsOpen(true)
    }

    return (
        <>
            <Fab onClick={openModal} aria-label="add" className="top-5 left-5 fixed bg-eazy-main-100 hover:bg-eazy-main-90">
                <Add />
            </Fab>

            <div className="tep-5 left-5 fixed">
                <Transition appear show={isOpen} as={Fragment}>
                    <Dialog as="div" className="relative z-10" onClose={closeModal}>
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-black/25" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center p-4 text-center">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                        <div className="flex flex-row justify-between items-center">
                                            <h3 className="text-2xl font-medium leading-6 text-gray-900 font-headings">
                                                Contact Me Today
                                            </h3>
                                            <div onClick={closeModal} className="cursor-pointer">
                                                <Close style={{ fontSize: 28 }} className="bg-eazy-main-100 hover:bg-eazy-main-90 rounded p-1" />
                                            </div>
                                        </div>
                                        <div className="mt-6 flex flex-row items-center gap-3">
                                            <div className="flex flex-col text-custom-black gap-4 dark:text-white">
                                                <Email style={{ fontSize: 28, color: '#FFC000' }} className="mr-2" />
                                                <Image src={'/discord.svg'} width={'28'} height={'28'} alt='Discord Icon' />
                                            </div>
                                            <div className="mt-1 flex flex-col text-gray-500 font-semibold gap-4 dark:text-white">
                                                <a href={""} className='group transition duration-300 w-fit'>
                                                    Email Us
                                                    <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-gray-500"></span>
                                                </a>
                                                <a href={"https://discord.gg/KfbTxkkpxd"} target="_blank" className='group transition duration-300 w-fit'>
                                                    Message us on Discord
                                                    <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-gray-500"></span>
                                                </a>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    )
}