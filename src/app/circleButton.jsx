export default function CircleButton({ isSelected, onClick }) {

    return (
        <button
            onClick={onClick}
            className="group flex items-center gap-4 cursor-pointer focus:outline-none"
        >
            <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center transition-all">
                <div className={`rounded-full animate-in zoom-in duration-200 ${isSelected ? "w-3 h-3 bg-[#3cb4ac] " : "w-0 h-0"}`}></div>
            </div>
        </button>
    )
}