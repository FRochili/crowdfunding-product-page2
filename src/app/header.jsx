import Navbar from "./navigation"

export default function Header({ isNavbarActive, setIsNavbarActive }) {
    return (
        <div className="relative w-full h-[300px]">
            <picture className="absolute inset-0 z-0">
                <source media="(min-width:768px)" srcSet="/crowdfunding-product-page-main/images/image-hero-desktop.jpg" />
                <img src="/crowdfunding-product-page-main/images/image-hero-mobile.jpg" className="object-cover w-full h-full" />
            </picture>
            <div className="relative flex justify-between items-start p-8 md:px-32">
                <img className="relative" src="/crowdfunding-product-page-main/images/logo.svg" />
                <Navbar isNavbarActive={isNavbarActive} setIsNavbarActive={setIsNavbarActive} />
            </div>
        </div>
    )
}