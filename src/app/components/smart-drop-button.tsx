'use client';
import { useState, useEffect } from "react";

interface SmartProps{
    defaultValue: string;
    tailClass?: string;
    colorScheme?: string[];
    options?: string[];
}

export default function SmartDropButton({ defaultValue, tailClass, colorScheme, options } : SmartProps){
    const [isButtonOpen, setIsButtonOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(defaultValue);
    const [selectedColor, setColor] = useState(defaultValue);

    const toggleOpen = () => setIsButtonOpen(!isButtonOpen)
    const setOption = (option: string, color: string) => {
        toggleOpen();
        setSelectedOption(option);
        setColor(color);
    }

    useEffect(() => {
        if(colorScheme?.length != options?.length || !options?.includes(defaultValue))
            throw new Error('Inconsistency in props')

        setColor((colorScheme ?? ['bg-gray-200'])[options.findIndex((e) => e.toLowerCase() == defaultValue.toLowerCase())])
    }, [])

    return (
        <button className={`${selectedColor} ${tailClass} rounded-sm relative p-0 cursor-pointer hover:bg-green-400`}>
            <span className="block px-5 py-1 w-full" onClick={toggleOpen}>{selectedOption}</span>
            <div className={`${isButtonOpen ?  'block' : 'hidden'} w-full max-w-full absolute z-[100] bg-white p-0 overflow-hidden rounded-b-[10px] shadow-2xs`}>
                {options?.map((e, i) => (
                    <button
                        key={i}
                        className={`${i != options?.length - 1 ? 'border-b-[1px] border-gray-300' :  ''} hover:bg-gray-200 p-3 block text-center m-0 w-full cursor-pointer`}
                        onClick={() =>
                            setOption(
                                e,
                                (colorScheme ?? ['bg-gray-200'])[
                                    options.findIndex(
                                        (opt) => opt.toLowerCase() == defaultValue.toLowerCase()
                                    )
                                ]
                            )
                        }
                    >
                        {e}
                    </button>
                ))}
            </div>
        </button>
    );
}