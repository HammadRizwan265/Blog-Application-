import {Button} from "./ui/button";
export default function HeroSection() {
    return (
        <section className="flex flex-col justify-center items-center h-screen bg-blue-800 text-white text-center px-4">
            <h1 className="text-5xl font-bold mb-4">Welcome to HammadsBlog</h1>
            <p className="text-lg  mb-8">Your go-to place for insightful articles and updates.</p>
            <Button variant="default" size="lg" className="bg-amber-50 text-zinc-950" >Get Start</Button>
        </section>
    );
}