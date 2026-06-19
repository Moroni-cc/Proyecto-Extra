export default function OverviewCard({ item, darkMode }) {
    return (
        <div className={`p-6 rounded-md flex flex-col justify-between h-32 cursor-pointer transition-all duration-200 ${darkMode
            ? "bg-[#252b42] hover:bg-[#333a56]"
            : "bg-[#f0f3fa] hover:bg-[#e1e4f0]"
            }`}>

            <div className="flex justify-between items-center">
                <span className={`text-sm font-bold ${darkMode ? "text-[#8c98c6]" : "text-[#63687e]"}`}>
                    {item.metric}
                </span>
                <img src={`/images/icon-${item.platform}.svg`} alt={item.platform} className="w-5 h-5" />
            </div>

            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold leading-none">{item.value}</span>

                <div className="flex items-center gap-1 text-xs font-bold mb-0.5">
                    <img
                        src={item.isUp ? "/images/icon-up.svg" : "/images/icon-down.svg"}
                        alt={item.isUp ? "Incremento" : "Decremento"}
                    />
                    <span className={item.isUp ? "text-[#1db489]" : "text-[#dc414c]"}>
                        {item.change}%
                    </span>
                </div>
            </div>
        </div>
    );
}