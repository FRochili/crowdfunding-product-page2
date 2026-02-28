"use client"
import { useRouter } from "next/navigation";

export default function ModalThankyou({ setIsThankYouActive, setIsBackProjectButtonActive }) {
    const router = useRouter();

    const handleGotIt = () => {
        //close modals
        setIsThankYouActive(false);
        setIsBackProjectButtonActive(false);

        //refresh page data
        window.location.reload();
    }

    return (
        /* The Dark Overlay */
        <div className="fixed inset-0 z-50 flex justify-center bg-black/50 overflow-y-auto p-6">
            
            {/* The White Modal Box */}
            <div className="relative bg-white w-full max-w-2xl h-fit mx-auto mt-8 p-8 flex flex-col gap-6 rounded-xl z-50 shadow-2xl items-center text-center">
                
                {/* Checkmark Icon */}
                <div className="w-16 h-16 bg-[#3cb4ac] rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                
                <h1 className="text-gray-950 font-bold text-2xl">Thanks for your support!</h1>
                
                <p className="text-gray-500 text-lg">
                    Your pledge brings us one step closer to sharing Mastercraft Bamboo Monitor Riser worldwide. You will get an email once our campaign is completed.
                </p>

                <button 
                    onClick={handleGotIt}
                    className="cursor-pointer bg-[#3cb4ac] hover:bg-[#147a73] text-white font-bold py-3 px-8 rounded-full"
                >
                    Got it!
                </button>
            </div>
        </div>
    )
}
