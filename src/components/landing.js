import WipeButton from "./buttons/wipeButton";

export default function LandingPage() {
    const modules = [
        {
            name: 'Navbar',
            link: '/navbar',
        },
        {
            name: 'Footer',
            link: '/footer',
        },
        {
            name: 'Sliders',
            link: '/sliders',
        },
        {
            name: 'Inputs',
            link: '/inputs',
        }
    ];

    return (
        <div className="flex flex-col-reverse xl:flex-row min-h-screen max-h-screen gap-8 w-screen xl:max-w-7xl justify-center m-auto">
            <div className="flex flex-col gap-4 xl:my-28 mx-auto xl:mx-14 xl:overflow-y-scroll w-1/4">
                {modules.map((link) => (
                    <WipeButton text={link.name} color="eazy-main-100" link={link.link} />
                ))}
            </div>
            <div className="dark:hidden mx-auto xl:m-auto">
                <img className="max-w-sm xl:max-w-3xl" src="rezpointLogo-dark.png" alt="RezPoint Logo" />
            </div>
            <div className="hidden dark:block mx-auto xl:m-auto">
                <img className="max-w-sm xl:max-w-3xl" src="rezpointLogo-light.png" alt="RezPoint Logo" />
            </div>
        </div>
    )
}