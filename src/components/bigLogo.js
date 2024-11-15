import styles from "@/styles/imageShine.module.css";

export default function BigLogo() {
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
        <div className="flex max-w-7xl mx-auto pt-24 pb-8">
            <div className={`dark:hidden mx-auto xl:m-auto ${styles.shine}`}>
                <img className="max-w-sm xl:max-w-3xl" src="rezpointLogo-dark.png" alt="RezPoint Logo" />
            </div>
            <div className="hidden dark:block mx-auto xl:m-auto">
                <img className="max-w-sm xl:max-w-3xl" src="rezpointLogo-light.png" alt="RezPoint Logo" />
            </div>
        </div>
    )
}