import Link from 'next/link';

interface HeaderStateProp{
    toggleNav: () => void;
}

export default function Header({ toggleNav } : HeaderStateProp) {
    return(
        <header className="p-3 flex justify-between gap-1.5 w-full max-h-[10%]">
            <h1 className="text-2xl flex">
                <button onClick={toggleNav}
                 className='cursor-pointer hover:shadow-gray-100 transition-[1s] w-[35px] h-[35px] mr-2.5 p-1 flex gap-1.5 flex-col rounded-[5px] shadow-2xs'>
                    <span className="block rounded-1 bg-blue-600 p-0.5"></span>
                    <span className="block rounded-1 bg-blue-600 p-0.5"></span>
                    <span className="block rounded-1 bg-blue-600 p-0.5"></span>
                </button>
                <span className='font-bold text-blue-600 text-shadow-blue-500'>Event Booking</span>
            </h1>
            <ul className="unstyled mr-1.5">
                <li>
                    <div className='w-[100px] bg-red-200 rounded-l-full rounded-tr-full shadow-2xs'>
                        <div className='w-[35px] h-[35px] p-2 rounded-full bg-gray-100 text-center'>
                            <Link href={'/accounts/login'}>U</Link>
                        </div>
                    </div>
                </li>
            </ul>
        </header>
    )
}