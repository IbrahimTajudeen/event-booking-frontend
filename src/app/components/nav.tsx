import NavDropDwon from "./nav-dropdown";


interface NavStateProps{
    isOpen : boolean;
    closeNav : () => void;
}

export default function Nav({ isOpen, closeNav } : NavStateProps) {
    return (
        <div className={`${isOpen ? 'block' : 'hidden'} nav relative  max-w-[250px] min-w-[250px] h-full bg-white p-1 border-r-1 border-gray-200`} >    
            <div className='p-2 bg-gray-100 m-0 text-[13px]'>
                <div className='rounded-[5px] h-[80px] bg-white border-gray-100 shadow-2xs p-2 m-0'>
                <div className='flex gap-1 justify-between m-0'>
                    <div className='p-2'>
                    <p className='text-[14px] mb-1'>Hi! <span className="font-bold">XeroBug</span></p>
                    <p className="text-gray-500 text-[11px]">Super Admin</p>
                    </div>
                    <div className="rounded-full bg-green-200 p-5 h-[60px] w-[60px] text-center">
                    P
                    </div>
                </div>
                </div>
            </div>

            <ul className='mt-3'>
                <li>
                <div className='hover:bg-blue-100'>
                    <NavDropDwon text="Events" isDrop={false}>
                        {[
                            {text: 'Text', url: '/events'}
                        ]}
                    </NavDropDwon>
                    <NavDropDwon text="Events" isDrop={false}>
                        {[
                            {text: 'Text', url: '/events'}
                        ]}
                    </NavDropDwon>
                    <NavDropDwon text="Events" isDrop={false}>
                        {[
                            {text: 'Text', url: '/events'}
                        ]}
                    </NavDropDwon>
                    <NavDropDwon text="Events" isDrop={false}>
                        {[
                            {text: 'Text', url: '/events'}
                        ]}
                    </NavDropDwon>
                </div>
                </li>
            </ul>
        </div>
    )
}