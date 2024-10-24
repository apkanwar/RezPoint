import WipeButton from "./buttons/wipeButton";

export default function LandingPage() {
    const content = [{
        id: '1',
        name: 'Navbar',
        link: '/navbar',
        color: 'eazy-main-100'
    }, {
        id: '2',
        name: 'Footer',
        link: '/footer',
        color: 'eazy-main-100'
    }, {
        id: '3',
        name: 'Sliders',
        link: '/sliders',
        color: 'eazy-main-100'
    }, {
        id: '4',
        name: 'Inputs',
        link: '/inputs',
        color: 'eazy-main-100'
    }];

    return (
        <div className="flex flex-col-reverse xl:flex-row min-h-screen max-h-screen gap-8 w-screen xl:max-w-7xl justify-center m-auto">
            <div className="flex flex-col gap-4 xl:my-28 mx-auto xl:mx-14 xl:overflow-y-scroll lg:w-1/4 overflow-hidden">
                <WipeButton text="Projects" color="plum" link="projects" />
                <hr className="w-full h-0.5 my-4 border-0 rounded bg-gray-600 dark:bg-white mx-auto lg:mx-0" />
                {content.map((link) => (
                    <WipeButton key={link.id} text={link.name} color={link.color} link={link.link} />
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