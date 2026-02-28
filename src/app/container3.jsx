import Container3Card from "./container3Card"

export default function Container3() {
    return (
        <div className="bg-white relative w-4/5 max-w-xl mx-auto mb-8 px-8 py-12 rounded-md z-1 shadow-md flex flex-col gap-8">
            <h1 className="text-gray-950">About this project</h1>
            <p className="text-gray-500">The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform that elevates your screen 
                to a more comfortable viewing height. Placing your monitor at eye level has the potential to improve 
                your posture and make you more comfortable while at work, helping you stay focused on the task at hand.</p>
            <Container3Card />
        </div>
    )
}