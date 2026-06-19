import { useState } from "react";
import data from "./data.json";
import SocialCard from "./components/SocialCard";
import OverviewCard from "./components/OverviewCard";
import DarkModeToggle from "./components/DarkModeToggle";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? "bg-[#1d2029] text-white" : "bg-white text-[#1d2029]"
      }`}>

      <div className={`absolute top-0 left-0 w-full h-64 rounded-b-2xl -z-10 transition-colors duration-300 ${darkMode ? "bg-[#20222f]" : "bg-[#f7f9ff]"
        }`} />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <header className="flex flex-col md:flex-row md:justify-between md:items-center border-b md:border-none pb-6 md:pb-0 mb-10 border-gray-300 dark:border-gray-700">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{data.dashboard.title}</h1>
            <p className={`text-sm font-bold ${darkMode ? "text-[#8c98c6]" : "text-[#63687e]"}`}>
              Total Followers: {data.dashboard.totalFollowers.toLocaleString()}
            </p>
          </div>

          <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </header>


        <main>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {data.socialCards.map((card, idx) => (
              <SocialCard key={idx} card={card} darkMode={darkMode} />
            ))}
          </section>

          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? "text-white" : "text-[#63687e]"}`}>
            Overview - Today
          </h2>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.overview.map((item, idx) => (
              <OverviewCard key={idx} item={item} darkMode={darkMode} />
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}