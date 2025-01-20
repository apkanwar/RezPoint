import Link from "next/link";
import { useState } from "react";

const ButtonRow = ({ buttons, title }) => {
    const [hoveredId, setHoveredId] = useState(null);

    const handleMouseEnter = (id) => {
        setHoveredId(id);
    };

    const handleMouseLeave = () => {
        setHoveredId(null);
    };

    return (
        <div className="flex flex-col gap-12 items-center justify-center m-4 lg:mt-8 lg:mb-16">
            <h2 className="text-5xl font-bold font-dText dark:text-white text-center">
                {title}
            </h2>
            <div className="flex flex-row gap-8 flex-wrap">
                {buttons.map(({ id, link, name, color }) => (
                    <Link key={id} href={link} onMouseEnter={() => handleMouseEnter(id)} onMouseLeave={handleMouseLeave}
                        className="transition-all duration-300 rounded-lg p-3 px-8 border-2 font-medium font-dText dark:!text-white dark:!border-white dark:hover:!bg-gray-700"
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

export default ButtonRow;