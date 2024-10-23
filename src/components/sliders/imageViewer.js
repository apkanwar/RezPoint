import { useEffect, useState } from 'react';
import { Carousel, IconButton } from "@material-tailwind/react";
import Image from 'next/image'

export default function ImageViewer() {
    const data = [{
        id: 1,
        ImageLink: "https://images.unsplash.com/photo-1562107383-999fee2d5772?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }, {
        id: 2,
        ImageLink: "https://images.unsplash.com/photo-1547743803-bbba9d982c9e?q=80&w=2969&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }, {
        id: 3,
        ImageLink: "https://images.unsplash.com/photo-1535278750545-741e4f118cd9?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }, {
        id: 4,
        ImageLink: "https://images.unsplash.com/photo-1526451874919-c3cc8c8f304d?q=80&w=2969&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }, {
        id: 5,
        ImageLink: "https://images.unsplash.com/reserve/B6PfiQ8QoSzmsZYOCkSB__DSC0530-1.jpg?q=80&w=2967&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }, {
        id: 6,
        ImageLink: "https://images.unsplash.com/photo-1526451734058-ba0973bc958a?q=80&w=2969&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }]

    return (
        <div className='flex m-8 xl:m-0 xl:w-[45%]'>
            <Carousel className='rounded-2xl relative h-fit'
                navigation={({ setActiveIndex, activeIndex, length }) => (
                    <div className="absolute bottom-6 left-2/4 z-50 flex -translate-x-2/4 gap-2 bg-artic-blue py-2 px-3 rounded-full">
                        {new Array(length).fill("").map((_, i) => (
                            <span
                                key={i}
                                className={`block h-1 cursor-pointer rounded-2xl transition-all content-[''] ${activeIndex === i ? "w-8 bg-custom-black" : "w-4 bg-eazy-main-50"
                                    }`}
                                onClick={() => setActiveIndex(i)}
                            />
                        ))}
                    </div>
                )}
                prevArrow={({ handlePrev }) => (
                    <IconButton
                        variant="text"
                        color="white"
                        size="lg"
                        onClick={handlePrev}
                        className="!absolute bottom-0 left-4 -translate-y-2/4 bg-eazy-main-75 hover:bg-eazy-main-100"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                            />
                        </svg>
                    </IconButton>
                )}
                nextArrow={({ handleNext }) => (
                    <IconButton
                        variant="text"
                        color="white"
                        size="lg"
                        onClick={handleNext}
                        className="!absolute bottom-0 !right-4 -translate-y-2/4 bg-eazy-main-75 hover:bg-eazy-main-100"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </IconButton>
                )}
            >
                {data.map(({ id, ImageLink }) => (
                    <Image key={id} src={ImageLink} height={1471} width={982} alt={`SampleImage${id}`} priority={true} />
                ))}
            </Carousel>
        </div>
    )
}