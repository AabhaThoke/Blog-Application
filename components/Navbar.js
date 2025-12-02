//"use client";

import React from 'react'
// components/Navbar.js
import Link from 'next/link';
import { Button } from "@/components/ui/button"

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

import { ModeToggle } from './ui/theme-btn';

// import { useState } from 'react';

const Navbar = () => {
    // const [isOpen, setIsOpen] = useState(false);

    // const toggleMenu = () => {
    //     setIsOpen(!isOpen);
    // };

    return (
        <nav className="p-4 bg-background/50 sticky top-0  backdrop-blur border-b z-10">
            <div className="container mx-auto flex justify-between items-center">
                <Link href={"/"}><div className="text-30px font-bold">
                    MyBlog
                </div></Link>

                <div className="hidden md:flex space-x-4 items center">
                    <Link href="." className="px-4 py-2 hover:scale-105 hover:font-semibold transition-transform duration-300">Home</Link>
                    <Link href="/about" className="px-4 py-2 hover:scale-105 hover:font-semibold transition-transform duration-300">About</Link>
                    <Link href="/dummy" className="px-4 py-2 hover:scale-105 hover:font-semibold transition-transform duration-300">Blog</Link>
                    <Link href="./contact" className="px-4 py-2 hover:scale-105 hover:font-semibold transition-transform duration-300">Contact</Link>

                    <div className="flex justify-between items-center">
                        <Link href="/login"><Button className="mx-1" variant="outline" >Login</Button></Link>
                        <Link href="/register"><Button className="mx-1" variant="outline">SignUp</Button></Link>
                        <ModeToggle />
                    </div>
                </div>

                <div className="md:hidden">

                    <Sheet>
                        <SheetTrigger>


                            <svg className='w-6 h-6' fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                {<path strokeLinecap='round' strokeLinejoin='round' strokeWidth="2" d="M4 6h16M4 12h16m-76h7">
                                </path>}
                            </svg>

                        </SheetTrigger>
                        {/* <ModeToggle/> */}
                        <span className='mx-4'>
                            <ModeToggle />
                        </span>
                        {/* </button> */}
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>MyBlog</SheetTitle>
                                <SheetDescription>
                                    <div className="flex flex-col gap-5">
                                        <Link href="/." className="px-4 py-2 hover:scale-105 hover:semibold" >Home</Link>
                                        <Link href="/about" className="px-4 py-2 hover:scale-105 hover:underlined">About</Link>
                                        <Link href="/dummy" className="px-4 py-2 hover:scale-105 hover:underlined">Blog</Link>
                                        <Link href="./contact" className="px-4 py-2 hover:scale-105 hover:underlined">Contact</Link>

                                        <div>
                                            <Button className="mx-1 text-xs" variant="outline">Login</Button>
                                            <Button className="mx-1 text-xs" variant="outline">SignUp</Button>
                                        </div>


                                    </div>
                                </SheetDescription>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                </div>


            </div>



        </nav>
    );
};

export default Navbar;

// complete content of this file.Add sufficient content to make it a complete blog convert it i a good format by adding heading tags and other properties to look gook




