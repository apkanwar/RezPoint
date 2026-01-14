import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowForward, Notes } from "@mui/icons-material";

export default function Collage() {
    const projects = [{
        id: 1,
        title: 'ChoreQuest',
        link: '/projects',
        addLink: '/projects/chorequest/privacy-policy',
        desc: 'ChoresQuest turns everyday chores into a fun adventure for the whole family!\nParents can easily create Daily, Weekly, or One-Time Tasks, assign them to kids, and track progress as they earn rewards for completing their quests.',
        framework: [
            'Swift',
            'Google Firestore',
            'Google Storage',
            'Google Auth'
        ]
    }, {
        id: 3,
        title: 'Ensured Employment Services',
        link: 'https://www.ensuredemployment.com/',
        desc: 'An employment agency that allows for job seekers to submit resumes and employers to submit job openings. It also has a blog fetching articles to be read by the users.',
        framework: [
            'NextJS',
            'Google Firestore',
            'Google Storage'
        ]
    }, {
        id: 4,
        title: 'Ultimate Watchlist',
        link: '/projects',
        addLink: '/projects/ultimate-watchlist/privacy-policy',
        desc: 'Ultimate Watchlist helps you track and organize your TV shows, movies, and anime. You can search titles, add them to your library, and manage your watch progress.',
        framework: [
            'Swift'
        ]
    },{
        id: 2,
        title: 'CADMEN Clinic',
        link: 'https://www.cadmenclinic.ca/',
        desc: 'Toronto’s Best Med Spa Experience. Offering Botox, fillers, laser treatments, and personalized skincare in Toronto for enhancing beauty and addressing your various aesthetic needs.',
        framework: [
            'NextJS',
            'Notion API',
        ]
    }, {
        id: 6,
        title: 'BonzaBoost',
        link: 'https://www.bonzaboost.com/',
        desc: 'A service allowing users to purchase to boosts and other services.',
        framework: [
            'NextJS',
            'Sellix API'
        ]
    },]
    const [dataLeft, setDataL] = useState([]);
    const [dataRight, setDataR] = useState([]);

    useEffect(() => {
        let dataLeft = [], dataRight = [];
        for (let x = 0; x < projects.length; x++) {
            if (projects[x].id % 2 != 0) {
                dataLeft.push(projects[x]);
            } else {
                dataRight.push(projects[x]);
            }
        }
        setDataL(dataLeft);
        setDataR(dataRight);
    }, []);

    return (
        <section id="projectsCard" className="mx-4 xl:mx-auto py-24">
            <div className="mx-auto max-w-5xl flex flex-col">
                <div className="py-8 w-full flex justify-center items-center bg-custom-black dark:bg-gray-300 rounded-xl border-4 border-gold">
                    <p className="font-dText font-semibold text-white dark:text-custom-black text-2xl">
                        PROJECTS OVERVIEW
                    </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-16">
                    <div className="flex flex-col gap-8">
                        {dataLeft.map(({ id, title, desc, link, framework, addLink }) => (
                            <div key={id} value={id} className="flex flex-col gap-8 bg-custom-black rounded-xl p-16 dark:bg-gray-100 border-4 border-gold">
                                <h2 className="font-headings text-3xl text-center font-semibold text-custom-black">{title}</h2>
                                <div className="flex flex-row font-headings gap-3 flex-wrap">
                                    {framework.map(fw => {
                                        return (
                                            <h4 key={fw} className="px-3 py-0.5 rounded-full bg-green-200 hover:bg-green-300 font-dText font-medium"> {fw} </h4>
                                        )
                                    })}
                                </div>
                                <div className="text-lg leading-loose text-white dark:text-custom-black font-dText font-medium whitespace-pre-line">
                                    {desc}
                                </div>
                                <div className="flex flex-row gap-4 justify-end">
                                    {addLink ? (
                                        <Link href={addLink}>
                                            <div className="flex justify-end items-end">
                                                <button className="p-3 rounded-full border-4 border-gold bg-gray-100 hover:bg-gray-600 hover:text-eazy-main-100 text-eazy-main-75 transition ease-in duration-200">
                                                    <Notes fontSize="large" />
                                                </button>
                                            </div>
                                        </Link>
                                    ) : null}
                                    <Link href={link} target="_blank">
                                        <div className="flex justify-end items-end">
                                            <button className="p-3 rounded-full border-4 border-gold bg-gray-100 hover:bg-gray-600 hover:text-eazy-main-100 text-eazy-main-75 transition ease-in duration-200">
                                                <ArrowForward fontSize="large" />
                                            </button>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col gap-8">
                        {dataRight.map(({ id, title, desc, link, framework, addLink }) => (
                            <div key={id} value={id} className="flex flex-col gap-8 bg-custom-black rounded-xl p-16 dark:bg-gray-100 dark:text-custom-black border-4 border-gold">
                                <h2 className="font-headings text-3xl text-center font-semibold text-custom-black">{title}</h2>
                                <div className="flex flex-row font-headings gap-3 flex-wrap">
                                    {framework.map(fw => {
                                        return (
                                            <h4 key={fw} className="px-3 py-0.5 rounded-full bg-green-200 hover:bg-green-300 font-dText font-medium"> {fw} </h4>
                                        )
                                    })}
                                </div>
                                <div className="text-lg leading-loose text-white dark:text-custom-black font-dText font-medium whitespace-pre-line">
                                    {desc}
                                </div>
                                <div className="flex flex-row gap-4 justify-end">
                                    {addLink ? (
                                        <Link href={addLink}>
                                            <div className="flex justify-end items-end">
                                                <button className="p-3 rounded-full border-4 border-gold bg-gray-100 hover:bg-gray-600 hover:text-eazy-main-100 text-eazy-main-75 transition ease-in duration-200">
                                                    <Notes fontSize="large" />
                                                </button>
                                            </div>
                                        </Link>
                                    ) : null}
                                    <Link href={link} target="_blank">
                                        <div className="flex justify-end items-end">
                                            <button className="p-3 rounded-full border-4 border-gold bg-gray-100 hover:bg-gray-600 hover:text-eazy-main-100 text-eazy-main-75 transition ease-in duration-200">
                                                <ArrowForward fontSize="large" />
                                            </button>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}
