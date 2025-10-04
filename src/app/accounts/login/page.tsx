'use client';

import { useState } from 'react'
import './page.tsx.css';

export default function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
        const res = await fetch("http://localhost:3100/auth/login", {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
            setMessage(data.message);
        } catch (err) {
            setMessage("Something went wrong");
        }
    };



    return(
        <div className="flex flex-column gap-1.5 relative justify-center items-center h-screen bg-blue-400">
            
            <form onSubmit={handleSubmit} className="p-[50px] md:w-1/3 sm:w-1/2 shadow-2xl bg-white border-y-indigo-200 rounded-2xl">
                <h1 className='text-center p-5 mb-3 md:text-3xl uppercase sm:text-2xl'>Sign in to your account</h1>
                <fieldset className="border-2 mb-5 rounded-[10px] focus-within:border-green-500 group focus-within:first:text-green-500 overflow-hidden">
                    <legend className="ml-7 p-0 m-0 text-[1.2em] bg-white text-black group-focus-within:first:text-green-500">Email:</legend>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="py-2 px-5 border-0 outline-0 text-[1.2em] block w-full placeholder:text-gray-400" placeholder='Enter email eg: example@mail.com' required />
                </fieldset>

                <fieldset className="border-2 mb-4 rounded-[10px] focus-within:border-green-500 group focus-within:first:text-green-500 overflow-hidden">
                    <legend className="ml-7 p-0 m-0 text-[1.2em] bg-white text-black group-focus-within:first:text-green-500">Password:</legend>
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="py-2 px-5 border-0 outline-0 text-[1.2em] block w-full" placeholder='Enter password eg: *********' required />
                </fieldset>
                <div className="p-5 text-center w-full">
                    <button type='submit' className='w-1/2 rounded-[10px] border-2 p-2 text-white hover:scale-[0.9] cursor-pointer duration-75 bg-blue-400 text-2xl'>Login</button>
                </div>
                
            </form>

            {message && <p className="p-2 border-grey-300 rounded-[10px] text-sm text-gray-600 bottom-0">{message}</p>}

        </div>
    );
}