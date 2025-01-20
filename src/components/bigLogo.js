import styles from "@/styles/imageShine.module.css";
import RezPointBannerLight from '../../public/banner-light.png';
import RezPointBannerDark from '../../public/banner-dark.png';
import Image from "next/image";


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
                <Image className="max-w-sm xl:max-w-3xl" src={RezPointBannerDark} alt="RezPoint Banner Dark" priority={true} />
            </div>
            <div className="hidden dark:block mx-auto xl:m-auto">
                <Image className="max-w-sm xl:max-w-3xl" src={RezPointBannerLight} alt="RezPoint Banner Light" priority={true} />
            </div>
        </div>
    )
}