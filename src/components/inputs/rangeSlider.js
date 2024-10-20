import { useState } from 'react';

const RangeSlider = ({ min, max, step, def, onRangeChange }) => {
    const [checkboxRange, setCheckboxRange] = useState(def);
    const [rangeValue, setRangeValue] = useState((def - min) / (max - min) * 100);

    const sliderChange = (e) => {
        const newValue = parseInt(e.target.value, 10);
        if (newValue !== checkboxRange) {
            setCheckboxRange(newValue);
            setRangeValue((newValue - min) / (max - min) * 100);
            onRangeChange(newValue);
        }
    };

    const generateLabels = () => {
        const labels = [];
        for (let i = min; i <= max; i++) {
            const position = ((i - min) / (max - min)) * 100 + '%';
            labels.push(
                <span key={i} className={`font-main font-bold text-[#2d2d2d] absolute start-[${position}] -translate-x-1/2 rtl:translate-x-1/2 -bottom-6`}>
                    {i}
                </span>
            );
        }
        return labels;
    };

    return (
        <div className="relative">
            <style jsx>{`
                input[type='range']::-webkit-slider-thumb {
                    width: 20px;
                    height: 20px;
                    background: #2d2d2d;
                    border: 3px solid #0099FF;
                    border-radius: 50%;
                    appearance: none;
                }
            `} </style>

            
            <label htmlFor="labels-range-input" className="sr-only">Labels range</label>
            <input
                id="labels-range-input"
                type="range"
                value={checkboxRange}
                min={min}
                max={max}
                step={step}
                className="w-full h-5 rounded-full appearance-none cursor-pointer bg-gray-500"
                onChange={(e) => sliderChange(e)}
                style={{
                    background: `linear-gradient(to right, #0099FF ${rangeValue}%, #9E9E9E ${rangeValue}%)`,
                }}
            />
            {generateLabels()}
        </div>
    );
};

export default RangeSlider;
