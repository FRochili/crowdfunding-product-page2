import ModalChoiceCard from "./modalChoiceCard"
import ModalThankyou from "./modalThankyou"

export default function ModalDefault({ isBackProjectButtonActive, setIsBackProjectButtonActive, isThankYouActive, setIsThankYouActive }) {
    if (!isBackProjectButtonActive) return null;

    if (isThankYouActive) {
        return <ModalThankyou setIsThankYouActive={setIsThankYouActive} setIsBackProjectButtonActive={setIsBackProjectButtonActive} />;
    }

    return (
        /* The Dark Overlay */
        <div className="fixed inset-0 z-50 flex justify-center bg-black/50 overflow-y-auto p-6">
            
            {/* Clickable area to close the modal */}
            <div className="fixed inset-0" onClick={() => setIsBackProjectButtonActive(false)} />

            {/* The White Modal Box */}
            <div className="relative bg-white w-full max-w-2xl h-fit mx-auto mt-8 p-8 flex flex-col gap-6 rounded-xl z-50 shadow-2xl">
                
                <div className="flex justify-between items-center">
                    <h1 className="text-gray-950 font-bold text-2xl">Back this project</h1>
                    {/* Add a close button here later if you want */}
                </div>

                <p className="text-gray-500 text-lg">
                    Want to support us in bringing Mastercraft Bamboo Monitor Riser out in the world?
                </p>

                <ModalChoiceCard 
                    setIsThankYouActive={setIsThankYouActive}
                />
            </div>
        </div>
    )
}
