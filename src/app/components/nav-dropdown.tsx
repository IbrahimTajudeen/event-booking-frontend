'use client';
import { useState } from "react";
import Link from "next/link";

interface DropChild{
    text: string;
    url: string;
}

interface NavDropDwonProps{
    text: string;
    isDrop: boolean;
    children?: DropChild[];
}

export default function NavDropDwon({ text, isDrop, children } : NavDropDwonProps){
    const [drop, setDrop] = useState(isDrop ? true : false);
    const toggleDrop = () => setDrop(!drop)

    return(
        <div className="relative w-full bg-green-400">
            <button className="block w-full p-3 text-left text-[13px] bg-yellow-300" onClick={toggleDrop} >{text}</button>
            <div className={drop ? 'block' : 'hidden'}>
                {children?.map((e, i) => (
                    <div key={i} className="relative">
                        <Link href={'' + e.url + ''} className="py-3 pl-8 -pr-2 border-b-1 cursor-pointer border-gray-200 font-bold text-[13px] text-shadow-gray-500 block " >{e.text}</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}