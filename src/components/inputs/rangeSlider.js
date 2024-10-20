import React, { useState } from 'react';

const RangeSlider = ({ min, max, step, def, onRangeChange }) => {
    const [checkboxRange, setCheckboxRange] = useState(def);
    const [rangeValue, setRangeValue] = useState((def - min) / (max - min) * 100);

    function sliderChange(e) {
        const newValue = e.target.value;
        setCheckboxRange(parseInt(newValue, 10));
        setRangeValue((newValue - min) / (max - min) * 100);
        onRangeChange(parseInt(newValue, 10));
    }

    const generateLabels = () => {
        const labels = [];
        for (let i = min; i <= max; i++) {
            const position = ((i - min) / (max - min)) * 100 + '%'; // Calculate position

            labels.push(
                <span
                    key={i}
                    className="font-main font-bold text-[#2d2d2d] absolute -bottom-6"
                    style={{
                        left: position,
                        transform: i === min || i === max ? 'none' : 'translateX(-50%)', // Offset the middle labels
                    }}
                >
                    {i}
                </span>
            );
        }
        return labels;
    };

    return (
        <div className="relative">
            <label htmlFor="labels-range-input" className="sr-only">Labels range</label>
            <input
                id="labels-range-input"
                type="range"
                value={checkboxRange}
                min={min}
                max={max}
                step={step}
                className="w-full h-6 rounded-full appearance-none cursor-pointer bg-gray-500"
                onChange={(e) => sliderChange(e)}
                style={{
                    background: `linear-gradient(to right, #0099FF ${rangeValue}%, #9E9E9E ${rangeValue}%)`,
                }}
            />
            {generateLabels()}

            <style jsx>{`
                input[type='range']::-webkit-slider-thumb {
                    width: 24px;
                    height: 24px;
                    background: #2d2d2d;
                    border: 3px solid #0099FF;
                    border-radius: 50%;
                    appearance: none;
                }
            `}</style>
        </div>
    );
};

export default RangeSlider;
