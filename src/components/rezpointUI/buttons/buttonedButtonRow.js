import Link from "next/link";
import { useState } from "react";

const DetailedButtonRow = ({ buttons, title, description }) => {
    const [hoveredId, setHoveredId] = useState(null);

    const handleMouseEnter = (id) => {
        setHoveredId(id);
    };

    const handleMouseLeave = () => {
        setHoveredId(null);
    };

    return (
        <div className="flex flex-col gap-8 m-4 lg:m-16 lg:mx-48">
            <div className="flex gap-4 flex-col dark:text-white">
                <h2 className="text-5xl font-bold font-headings">
                    {title}
                </h2>
                <p className='font-dText text-lg'>
                    {description}
                </p>
            </div>
            <div className="flex flex-row flex-wrap gap-8 justify-center lg:justify-start">
                {buttons.map(({ id, link, name, color }) => (
                    <Link key={id} href={link} onMouseEnter={() => handleMouseEnter(id)} onMouseLeave={handleMouseLeave}
                        className="transition-all duration-300 rounded-lg p-3 px-8 border-2 font-medium font-dText"
                        style={{
                            backgroundColor: hoveredId === id ? color.backgroundHover : color.background,
                            borderColor: color.border,
                            color: hoveredId === id ? color.textHover : color.text,
                        }}
                    >
                        {name}
                    </Link>
                ))}

            </div>
        </div>
    )
}

export default DetailedButtonRow;