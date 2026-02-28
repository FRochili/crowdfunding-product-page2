import CircleButton from "./circleButton"
import { useState } from "react"

export default function ModalChoiceCard( {isThankYouActive,setIsThankYouActive} ) {
    const [selectedCard, setSelectedCard] = useState(null);
    const [pledgeAmounts, setPledgeAmounts] = useState({});
    
    const cardInfo = [
        {
            title: "Pledge with no reward",
            desc: "Choose to support us without a reward if you simply believe in our project. As a backer, you will be signed up to receive products update via email",
        },
        {
            title: "Bamboo Stand",
            pledge: 25,
            desc: "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you’ll be added to a special Backer member list.",
            quota: 101
        },
        {
            title: "Black Edition Stand",
            pledge: 75,
            desc: "You get a Black Special Edition computer stand and a personal thank you. You’ll be added to our Backer member list. Shipping is included.",
            quota: 64
        },
        {
            title: "Mahogany Special Edition",
            pledge: 200,
            desc: "You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You’ll be added to our Backer member list. Shipping is included.",
            quota: 0
        }
    ]

    const handleContinue = async (cardTitle, index) => {
        const currentAmount = pledgeAmounts[index] || (index === 0 ? 1 : cardInfo[index].pledge)
        try {
            const response = await fetch('/api/pledge', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    amount: currentAmount,
                    rewardTitle: cardTitle
                }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log(data.message);
                setIsThankYouActive(true);
            }
        } catch (error) {
            console.error("Error sending pledgge:", error);
        }
    }

    return (
        <div className="flex flex-col">

            {cardInfo.map((card, index) => (
                <div
                    key={index}
                    className={`bg-white border-2 p-6 rounded-3xl mb-8 z-50 
                        ${selectedCard === index ? "border-[#3cb4ac]" : "border-gray-200"}
                        ${card.quota > 0 ? "opacity-100" : "opacity-50 select-none cursor-not-allowed"}
                    `}

                >
                    <div className="flex gap-8">
                        <div className={`flex gap-8 ${card.quota === 0 ? "pointer-events-none opacity-50" : ""}`}>
                            <CircleButton
                            isSelected={selectedCard === index}
                            onClick={() => {
                                if (index !== 3) {
                                    setSelectedCard(index);
                                }
                            }}
                        />
                            <div className="flex flex-col">
                                <h1 className="text-black font-bold text-xl">{card.title}</h1>
                                {index !== 0 && (
                                    <p className={"text-[#3cb4ac] text-xl"}>Pledge ${card.pledge} or more</p>
                                )}
                            </div>
                        </div>
                    </div>
                    <p>{card.desc}</p>
                    {index !== 0 && (
                        <p><span className="text-black font-bold text-3xl mr-4">{card.quota}</span> left</p>
                    )}
                    
                
{selectedCard === index && (
                    <div className="border-t border-gray-300">
                        <p>Enter your pledge</p>
                        <div className="flex justify-between">
                            <div className="p-4 border rounded-full border-gray-300">$<input 
                                type="number" 
                                placeholder={index === 0 ? "1" : card.pledge} 
                                value={pledgeAmounts[index] || (index === 0 ? 1 : card.pledge) || ""}
                                onChange={(e) => {
                                    const value = parseInt(e.target.value) || 0;
                                    setPledgeAmounts({...pledgeAmounts, [index]: value});
                                }}
                                min={index === 0 ? 1 : card.pledge} 
                                className="rounded-full w-16 outline-none" 
                            /></div>
                            <button className={`${index !== 3 ? "cursor-pointer bg-[#3cb4ac] hover:bg-[#147a73]" : "cursor-not-allowed bg-gray-400"} text-white font-bold p-4 rounded-full`}
                                    onClick={() =>handleContinue(card.title, index)}>Continue</button>
                        </div>
                    </div>
                )}
                </div>
            ))}
        </div>
    )
}

/* cV8xHjYmroQb60xg */