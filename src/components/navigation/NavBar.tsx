import { cn } from "@/lib/utils";

export default function NavBar() {
    return (
        <header className={
            cn("fixed top-0 flex items-center bg-foreground shadow-md",
            "px-8 z-50 h-[65px] w-full",
        )}>
            <nav className="flex justify-between items-center w-full">
                <h1 className="text-2xl">
                    Myo 
                    <span className="text-primary"> Anatomy</span>
                </h1>
                <div>H</div>
            </nav>
        </header>
    )
}