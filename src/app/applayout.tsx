'use client'
import Header from '@components/header';
import Nav from '@components/nav';
import React from 'react';
import { useState } from 'react';

export default function AppLayout({ children } : {children : React.ReactNode}) {
    const [isNavOpen, setIsNavOpen] = useState(true);

    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    }

    const closeNav = () => {
        setIsNavOpen(false)
    }

    return(
        <div className='flex bg-white h-screen'>
          <Nav isOpen={isNavOpen} closeNav={closeNav} />
          <div className='w-screen h-screen px-2 pb-2'>
            <Header toggleNav={toggleNav} />
            <main className='rounded-[20px] bg-gray-100 min-h-[91%] w-full p-4 border border-gray-300'>
              {children}
            </main>
          </div>
        </div>
    );
}