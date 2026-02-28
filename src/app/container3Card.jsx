export default function Container3Card() {
    const cardInfo = [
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
    
    return (
        <div>
            <div>
                {cardInfo.map((card, index) => (
                    <div key={index} className={`${card.quota > 0 ? "opacity-100" : "opacity-50 select-none cursor-not-allowed"} text-gray-500 flex flex-col gap-8 border-1 p-4 rounded-3xl mb-8`}>
                        <h1 className="text-black font-bold text-xl">{card.title}</h1>
                        <p className="text-[#3cb4ac] text-xl">Pledge ${card.pledge} or more</p>
                        <p>{card.desc}</p>
                        <p><span className="text-black font-bold text-3xl mr-4">{card.quota}</span> left</p>
                        <button className={`${card.quota > 0 ? "cursor-pointer bg-[#3cb4ac] hover:bg-[#147a73]" : "cursor-not-allowed bg-gray-400"} text-white font-bold p-4 rounded-full`}>Select Reward</button>
                    </div>
                ))}
            </div>
        </div>
    )
}