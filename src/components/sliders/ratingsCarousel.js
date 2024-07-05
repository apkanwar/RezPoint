import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";


export default function RatingsCarousel(props) {
    const [data, setData] = useState([]);
    const [overallRating, setOverallRating] = useState(5);

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const response = await fetch(props.api);
            if (!response.ok) {
                throw new Error('Failed to Fetch Data');
            }
            const { data } = await response.json();
            setData(data);

            let sum = 0;
            for (let x = 0; x < data.length; x++) {
                sum += data[x].Rating;
            }
            setOverallRating(sum / data.length);
            console.log('Fetched Data!');
        } catch (error) {
            console.error('Error Fetching Data:', error);
        }
    };

    var SliderSettings = {
        autoFill: true,
        speed: 120,
    };

    function formatDate(string) {
        var options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(string).toLocaleDateString([], options);
    }

    function getRatingInStars(count) {
        const arr = [];
        for (let i = 0; i < 5; i++) {
            if (i < count) {
                arr.push(
                    <svg className="w-6 h-6 text-yellow-300 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                );
            } else {
                arr.push(
                    <svg className="w-6 h-6 ms-1 text-gray-300 dark:text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                );
            }
        }
        return arr;
    }

    return (
        <section>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-row justify-between font-jSans font-semibold my-4 mx-8 items-center dark:text-artic-blue">
                    <h1 className="text-2xl uppercase">
                        My Ratings
                    </h1>
                    <h2 className="text-lg">
                        {overallRating} / 5
                    </h2>
                </div>
                <Marquee {...SliderSettings}>
                    {data.map(({ AuthorName, ProfileImage, Time, Rating }) => (
                        <div key={AuthorName} className="border-2 mx-8 flex flex-col gap-5 bg-white border-bmo-blue rounded-lg p-10 min-w-[20rem] max-w-xs lg:max-w-md lg:min-w-[28rem] max-h-[180px] min-h-[180px]">
                            <div className="flex flex-row items-center gap-4">
                                <Image src={ProfileImage} alt={'ReviewsImage_' + AuthorName} width={56} height={56} />
                                <div className="font-headings">
                                    <h2 className="font-semibold text-lg">{AuthorName}</h2>
                                    <h4 className="text-sm text-bmo-blue">{formatDate(Time)}</h4>
                                </div>
                            </div>
                            <div className="flex items-center">
                                {getRatingInStars(Rating)}
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    )
}