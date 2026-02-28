export default function Navbar({ isNavbarActive, setIsNavbarActive }) {
    return (
        <div>
            {/*1. (mobile) button*/}
            <button className="cursor-pointer md:hidden relative z-20" 
                    onClick={() => setIsNavbarActive(!isNavbarActive)}>
                    <img 
                        src={isNavbarActive ? "/crowdfunding-product-page-main/images/icon-close-menu.svg" : "/crowdfunding-product-page-main/images/icon-hamburger.svg"} 
                    />
            </button>
            {/*2. (mobile) overlay*/}
            {isNavbarActive && (
                <div 
                    className="fixed inset-0 w-full h-full z-10 bg-black/50 md:hidden" 
                    onClick={() => setIsNavbarActive(false)} 
                />
            )}
            {/*3. (mobile) navbar*/}
                <div className={`fixed inset-0 bg-white h-fit m-32 p-8 rounded-lg z-20 transition-all duration-300 ease-in-out md:hidden
                    ${isNavbarActive
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-10 pointer-events-none"
                    }
                    `}>
                    <nav className="text-black text-xl font-semibold list-none flex flex-col gap-8">
                        <li className="cursor-pointer hover:text-cyan-700">About</li>
                        <li className="cursor-pointer hover:text-cyan-700">Discover</li>
                        <li className="cursor-pointer hover:text-cyan-700">Get Started</li>
                    </nav>
                </div>
            {/*4. (desktop) navbar*/}
                <nav className="hidden md:flex flex-row gap-8 text-white font-medium list-none">
                    <li className="cursor-pointer hover:underline">About</li>
                    <li className="cursor-pointer hover:underline">Discover</li>
                    <li className="cursor-pointer hover:underline">Get Started</li>
                </nav>
        </div>
    )
}
