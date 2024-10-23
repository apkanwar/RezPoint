import { useEffect, useRef, useState } from "react"
import Image from 'next/image'
import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from "@heroicons/react/24/outline";

export default function InformationSteps() {
    const data = [
        {
            id: 1,
            title: 'Step 1',
            image: '/Stag.svg',
            info: 'A deer or true deer is a hoofed ruminant ungulate of the family Cervidae. It is divided into subfamilies Cervinae and Capreolinae.',
            prevStep: 3,
            nextStep: 2
        },
        {
            id: 2,
            title: 'Step 2',
            image: '/Bear.svg',
            info: 'Bears are carnivoran mammals of the family Ursidae. They are classified as caniforms, or doglike carnivorans. Although only eight species of bears are extant, they are widespread throughout most of the Northern Hemisphere.',
            prevStep: 1,
            nextStep: 3
        },
        {
            id: 3,
            title: 'Step 3',
            image: '/Rabbit.svg',
            info: "Rabbits are small mammals in the family Leporidae, which is in the order Lagomorpha. The European rabbit, Oryctolagus cuniculus is the ancestor of the world's hundreds of breeds of domestic rabbit.",
            prevStep: 2,
            nextStep: 1,
        }
    ]
    const [stepCount, setStepCount] = useState(1);
    const componentRef = useRef(null);
    const changeStepCount = async (value) => {
        setStepCount(value)
    }

    useEffect(() => {
        const handleKeyDown = async (event) => {
            if (document.activeElement === componentRef.current) {
                if (event.key === 'ArrowRight') {
                    const nextStep = data.find(step => step.id === stepCount)?.nextStep;
                    if (nextStep) {
                        setStepCount(nextStep);
                    }
                } else if (event.key === 'ArrowLeft') {
                    const prevStep = data.find(step => step.id === stepCount)?.prevStep;
                    if (prevStep) {
                        setStepCount(prevStep);
                    }
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [data, stepCount]);

    return (
        <section className="m-8 xl:m-0 xl:max-w-[50%] xl:w-full ">
            <div className="border-4 bg-red-50 rounded-2xl border-eazy-main-100 outline-none" ref={componentRef} tabIndex={0} >
                {data.map((step) =>
                    step.id === stepCount ? (
                        <div key={step.stepCount} className="flex flex-col p-10">
                            <div className="text-5xl font-numbers font-semibold">
                                {step.title}
                            </div>
                            <div className="m-auto my-4 min-h-[250px] max-h-[250px] justify-center flex">
                                <Image src={step.image} alt={`Step ${step.stepCount} Image`} width={200} height={250} />
                            </div>
                            <div className="text-xl font-dText text-start xl:mx-12 xl:my-8 min-h-[125px] xl:max-h-[125px]">
                                {step.info}
                            </div>
                            <div className="flex flex-row justify-between mx-4 mt-12 pb-4">
                                <div className="w-12 text-eazy-main-100 hover:text-eazy-main-90" onClick={() => changeStepCount(step.prevStep)}>
                                    <ArrowLeftCircleIcon />
                                </div>
                                <div className="w-12 text-eazy-main-100 hover:text-eazy-main-90" onClick={() => changeStepCount(step.nextStep)}>
                                    <ArrowRightCircleIcon />
                                </div>
                            </div>
                        </div>
                    ) : null
                )}
            </div>
        </section>
    )
}