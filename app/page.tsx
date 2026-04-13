const summaryItems = [
  {
    category: "Reaction",
    score: 80,
    icon: (
      <svg className="text-light-red" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10.833 2.5L2.5 10.833h7.5V17.5l8.333-8.333H10.833V2.5z"/>
      </svg>
    ),
    textColor: "text-light-red",
    bgColor: "bg-[hsla(0,100%,67%,0.05)]",
  },
  {
    category: "Memory",
    score: 92,
    icon: (
      <svg className="text-orangey-yellow" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M5.833 4.167a2.5 2.5 0 10.833 4.167 2.5 2.5 0 00-1.666-4.167zM14.167 4.167a2.5 2.5 0 10.833 4.167 2.5 2.5 0 00-1.666-4.167zM15.833 17.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM4.167 17.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10 20v-1.667a4.167 4.167 0 00-4.167-4.167H4.167zM10 20v-1.667a4.167 4.167 0 014.167-4.167h1.666z"/>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M2.5 5.833v1.667a1.667 1.667 0 001.667 1.667h1.666zM17.5 5.833v1.667a1.667 1.667 0 01-1.667 1.667h-1.666z"/>
      </svg>
    ),
    textColor: "text-orangey-yellow",
    bgColor: "bg-[hsla(39,100%,56%,0.05)]",
  },
  {
    category: "Verbal",
    score: 61,
    icon: (
      <svg className="text-green-teal" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M7.5 10h5M7.5 12.5h2.5M2.5 17.5l2.5-2.5a6.667 6.667 0 119.167 0L17.5 17.5"/>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M7.5 10h5M7.5 12.5h2.5M2.5 17.5l2.5-2.5a6.667 6.667 0 119.167 0L17.5 17.5" opacity="0.5"/>
      </svg>
    ),
    textColor: "text-green-teal",
    bgColor: "bg-[hsla(166,100%,37%,0.05)]",
  },
  {
    category: "Visual",
    score: 73,
    icon: (
      <svg className="text-cobalt-blue" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10 6.667a3.333 3.333 0 103.333 3.333A3.333 3.333 0 0010 6.667z"/>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10 6.667a3.333 3.333 0 103.333 3.333A3.333 3.333 0 0010 6.667z" opacity="0.5"/>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10 3.333C6.667 3.333 3.333 6.667 1.667 10c1.666 3.333 5 6.667 8.333 6.667 3.333 0 6.667-3.333 8.333-6.667-1.666-3.333-5-6.667-8.333-6.667z"/>
      </svg>
    ),
    textColor: "text-cobalt-blue",
    bgColor: "bg-[hsla(234,85%,45%,0.05)]",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex flex-col md:flex-row w-full max-w-[736px] bg-white md:rounded-3xl shadow-xl md:shadow-2xl md:shadow-cobalt-blue/10 overflow-hidden">
        <section className="flex flex-col items-center justify-center bg-gradient-to-b from-light-slate-blue to-light-royal-blue text-center p-8 pb-10 rounded-b-3xl md:rounded-3xl md:w-1/2">
          <h2 className="text-lg md:text-xl text-light-lavender font-medium mb-6">
            Your Result
          </h2>
          
          <div className="flex flex-col items-center justify-center w-36 h-36 md:w-48 md:h-48 rounded-full bg-gradient-to-b from-violet-blue to-persian-blue mb-6 md:mb-8">
            <span className="text-6xl md:text-7xl font-extrabold text-white">76</span>
            <span className="text-sm text-light-lavender opacity-60">of 100</span>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
            Great
          </h3>
          <p className="text-sm md:text-lg text-light-lavender px-4 md:px-10 leading-snug">
            You scored higher than 65% of the people who have taken these tests.
          </p>
        </section>

        <section className="flex flex-col p-8 md:p-10 md:w-1/2">
          <h2 className="text-xl md:text-2xl font-bold text-dark-gray-blue mb-7">
            Summary
          </h2>
          
          <div className="space-y-4 mb-10 flex-grow">
            {summaryItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-xl ${item.bgColor}`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className={`text-base font-medium ${item.textColor}`}>
                    {item.category}
                  </span>
                </div>
                <p className="text-base font-bold text-dark-gray-blue">
                  {item.score} <span className="text-dark-gray-blue/50">/ 100</span>
                </p>
              </div>
            ))}
          </div>
          
          <button className="w-full bg-dark-gray-blue text-white text-base font-bold py-4 rounded-full transition hover:bg-light-royal-blue active:scale-95">
            Continue
          </button>
        </section>

      </div>
    </main>
  );
}