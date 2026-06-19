export default function SocialCard({ card, darkMode }) {

    const platformStyles = {
        facebook: { border: "bg-[#1d8ff5]" },
        twitter: { border: "bg-[#1dc2f2]" },
        instagram: { border: "bg-gradient-to-r from-[#fdc366] to-[#ee4c77]" },
        youtube: { border: "bg-[#c4032b]" }
    };

    return (
        <div className={`relative pt-1 rounded-md text-center flex flex-col items-center p-6 cursor-pointer transition-all duration-200 ${darkMode
            ? "bg-[#252b42] hover:bg-[#333a56]"
            : "bg-[#f0f3fa] hover:bg-[#e1e4f0]"
            }`}>

            <div className={`absolute top-0 left-0 w-full h-1 rounded-t-md ${platformStyles[card.platform]?.border}`} />

            <div className="flex items-center gap-2 mb-6 mt-2">
                <img src={`/images/icon-${card.platform}.svg`} alt={card.platform} className="w-5 h-5" />
                <span className={`text-xs font-bold ${darkMode ? "text-[#8c98c6]" : "text-[#63687e]"}`}>
                    {card.handle}
                </span>
            </div>

            <span className="text-6xl font-bold tracking-tight mb-1">{card.count}</span>
            <span className={`text-xs tracking-[4px] uppercase mb-6 font-medium ${darkMode ? "text-[#8c98c6]" : "text-[#63687e]"}`}>
                {card.countLabel}
            </span>

            <div className="flex items-center gap-1 text-xs font-bold">
                <img
                    src={card.isUp ? "/images/icon-up.svg" : "/images/icon-down.svg"}
                    alt={card.isUp ? "Subió" : "Bajó"}
                />
                <span className={card.isUp ? "text-[#1db489]" : "text-[#dc414c]"}>
                    {card.todayChange} Today
                </span>
            </div>
        </div>
    );
}