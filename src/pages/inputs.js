import RoundedButton from "@/components/buttons/roundedButton";
import InputField from "@/components/inputs/htmlInputs";
import TextArea from "@/components/inputs/textarea";
import CheckboxInput from "@/components/inputs/checkbox";
import RangeSlider from "@/components/inputs/rangeSlider";
import { useState } from "react";
import Inputs_Select from "@/components/inputs/select";
import { NextSeo } from "next-seo";

const ShortInputs = [
    { name: 'firstName', type: 'text', placeholder: 'First Name', required: 'Please Enter your First Name' },
    { name: 'lastName', type: 'text', placeholder: 'Last Name', required: 'Please Enter your Last Name' },
];

const LongInputs = [
    { name: 'address', type: 'text', placeholder: 'Company Address' },
];

const TextBoxes = [
    { name: 'randomStuff', type: 'text', placeholder: 'Tell us a little about yourself...', rows: '5' },
];

const Checkboxes = [
    { title: 'Option 1', id: 'O1' },
    { title: 'Option 2', id: 'O2' },
    { title: 'Option 3', id: 'O3' },
    { title: 'Option 4', id: 'O4' },
    { title: 'Option 5', id: 'O5' },
    { title: 'Option 6', id: 'O6' },
    { title: 'Option 7', id: 'O7' },
    { title: 'Option 8', id: 'O8' },
    { title: 'Option 9', id: 'O9' }
];


export default function InputsPage() {
    const [sliderValue, setSliderValue] = useState(4);

    const handleRangeChange = (value) => {
        setSliderValue(value);
    };

    return (
        <div className="p-16 flex flex-col gap-10 my-10">
            <NextSeo
                title="RezPoint UI | Input Designs"
                description='Check out some of the input designs we can create for you. Custom ones can also be desinged and created to spec.'
                canonical='https://www.rezpoint.xyz/inputs'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/inputs',
                    title:
                        "RezPoint UI | Input Designs",
                    description:
                        'Check out some of the input designs we can create for you. Custom ones can also be desinged and created to spec.',
                    images: [
                        {
                            url: '/rezpointLogo-light.png',
                            width: 500,
                            height: 500,
                            alt: 'RezPoint Banner Light',
                            type: 'image/png'
                        }
                    ],
                    siteName: 'RezPoint UI'
                }}
            />

            <div className="bg-white p-8 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid grid-cols-subgrid gap-4 md:col-span-3">
                    <h1 className="text-3xl font-bold font-dText mb-4">Text Inputs</h1>
                </div>
                {ShortInputs.map((info, index) => (
                    <InputField
                        key={index}
                        name={info.name}
                        type={info.type}
                        placeholder={info.placeholder}
                        pattern={info.pattern}
                        required={info.required}
                    />
                ))}

                <div className="grid grid-cols-subgrid gap-4 md:col-span-2">
                    {LongInputs.map((input, index) => (
                        <InputField
                            key={index}
                            name={input.name}
                            type={input.type}
                            placeholder={input.placeholder}
                            pattern={input.pattern}
                            required={input.required}
                        />
                    ))}
                </div>

                <div className="grid grid-cols-subgrid gap-4 md:col-span-3">
                    {TextBoxes.map((input, index) => (
                        <TextArea
                            key={index}
                            name={input.name}
                            placeholder={input.placeholder}
                            required={input.required}
                            rows={input.rows}
                        />
                    ))}
                </div>
            </div>

            <div className="bg-white p-8 rounded-lg flex flex-col gap-8">
                <div className="grid grid-cols-subgrid gap-4 md:col-span-3">
                    <h1 className="text-3xl font-bold font-dText">Checkboxes</h1>
                </div>
                <RangeSlider min={1} max={6} step={1} def={4} onRangeChange={handleRangeChange} />
                <div className="grid grid-cols gap-4">
                    <CheckboxInput inputs={Checkboxes} title="Use the Range Silder Above" size={sliderValue} />
                </div>
            </div>

            <div className="bg-white p-8 rounded-lg flex flex-col gap-8">
                <div className="grid grid-cols-subgrid gap-4 md:col-span-3">
                    <h1 className="text-3xl font-bold font-dText">Other</h1>
                </div>
                <Inputs_Select id={"paymentFrequency"} label={"Payment Frequency"}
                    content={[{ name: 'Daily', value: 365 },
                    { name: 'Weekly', value: 52 },
                    { name: 'Monthly', value: 12 }]}
                />
            </div>

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}