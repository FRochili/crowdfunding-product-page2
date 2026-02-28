export default function ProgressBar({ totalRaised, goal }) {
    const percentage = Math.min((totalRaised / goal) * 100, 100);
    return (
        <div className="w-full bg-gray-100 rounded-full h-3 mt-8 overflow-hidden">
            <div className="bg-[#3cb4ac] h-full rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${percentage}%`}}
            />
        </div>
    )
}