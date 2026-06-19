export default function
    DarkModeToggle({ darkMode, setDarkMode }) {
    return (
        <div className="flex justify-between items-center mt-4 md:mt-0 gap-3">
            <span className={`text-sm font-bold ${darkMode ? "text-[#8c98c6]" : "text-[#63687e]"}`}>
                Dark Mode
            </span>
            <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full p-0.5 transition-all duration-300 flex items-center ${darkMode ? "bg-linear-to-r from-[#378fe6] to-[#3eda82]" : "bg-[#aeb3cb]"
                    }`}
            >
                <div className={`w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${darkMode ? "translate-x-6 bg-[#23273a]" : "translate-x-0 bg-white"
                    }`} />
            </button>
        </div>
    );
}