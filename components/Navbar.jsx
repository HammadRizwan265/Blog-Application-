"use client";
import Link from "next/link";
import { Button } from "./ui/button";
export default function Navbar() {
    return (
        <nav className="flex gap-10 h-15 bg-blue-600 justify-between items-center">
            <h1 className="text-white font-sans text-3xl">
                HammadsBlog
            </h1>
            <ul className="flex gap-5 justify-center items-center p-4 ">
                <li><Link href="home/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> Home</Button></Link></li>
                <li><Link href="about/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> About</Button></Link></li>        
                <li><Link href="blogs/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> Blogs</Button></Link></li>
                <li><Link href="contact-us/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> Contact-us</Button></Link></li>
            </ul>
            <ul className="flex gap-5 justify-center items-center p-4">
                <li><Link href="Auth/Login/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> Login </Button></Link></li>
                <li><Link href="Auth/SignUp/page.jsx"> <Button className="bg-amber-50 text-zinc-950"> Sign Up </Button></Link></li>
            </ul>
        </nav>
    );  

}

