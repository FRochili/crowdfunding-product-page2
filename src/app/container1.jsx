export default function Container1({ isBackProjectButtonActive, setIsBackProjectButtonActive}) {
    return (
        <div className="bg-white relative w-4/5 max-w-xl mx-auto -mt-16 mb-8 px-8 py-12 rounded-md z-1 shadow-md">
            <img 
                src="/crowdfunding-product-page-main/images/logo-mastercraft.svg" 
                className="mx-auto -mt-19" 
            />
            <h1 className="text-center text-black font-bold text-2xl mt-4">Mastercraft Bamboo Monitor Riser</h1>
            <p className="text-center text-gray-400 font-semibold text-lg mt-4">A beautifully handcrafted monitor stand to reduce neck and eye strain</p>
            <div className="flex flex-row justify-between items-center mt-4">
                <button className="bg-[#3cb4ac] hover:bg-[#147a73] p-4 px-16 rounded-full font-bold cursor-pointer"
                    onClick={() => setIsBackProjectButtonActive(true)}
                    >Back this project</button>
                <button className="cursor-pointer"><img src="/crowdfunding-product-page-main/images/icon-bookmark.svg" /></button>
            </div>
        </div>
    )
}