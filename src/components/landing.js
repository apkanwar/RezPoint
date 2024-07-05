import { useState, useEffect } from "react";
import Link from "next/link";

export default function LandingPage() {
    const [modules, setModules] = useState([]);

    useEffect(() => {
        fetchModules();
    }, []);

    const fetchModules = async () => {
        try {
            const response = await fetch('/api/modules');
            if (!response.ok) {
                throw new Error('Failed to Fetch Data');
            }
            const { data } = await response.json();
            setModules(data);
        } catch (error) {
            console.error('Error Fetching Data:', error);
        }
    };

    return (
        <div className="flex flex-row min-h-screen max-h-screen gap-8 max-w-7xl justify-center m-auto">
            <div className="flex flex-col gap-4 my-28 mx-14 overflow-y-scroll text-center">
                {modules.map((link) => (
                    <Link key={link.name} href={link.link} className="min-w-0 flex-grow-0">
                        <div className="py-8 px-32 rounded-lg bg-grey-black dark:bg-white dark:hover:bg-gray-300 hover:bg-eazy-main-75 hover:border-grey-black border-[6px] dark:hover:border-eazy-main-100 border-eazy-main-100">
                            <h2 className="text-lg font-headings font-semibold text-white dark:text-custom-black">{link.name}</h2>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="dark:hidden m-auto">
                <img className="max-w-3xl" src="rezpointLogo-dark.png" alt="RezPoint Logo" />
            </div>
            <div className="hidden dark:block m-auto">
                <img className="max-w-3xl" src="rezpointLogo-light.png" alt="RezPoint Logo" />
            </div>
        </div>
    )
}