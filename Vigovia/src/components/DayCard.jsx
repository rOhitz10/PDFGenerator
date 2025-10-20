export default function DayCard({ data, index }) {
  const dummyImages = [
    "/images/dummy1.png",
    "/images/dummy2.png",
    "/images/dummy3.png",
    "/images/dummy4.png",
  ];

  // Pick image automatically based on day index
  const autoImage = dummyImages[index % dummyImages.length];

  return (
    <div className="flex gap-8 py-4 px-8 border-b">
      {/* Left Day Pill */}
      <div className="flex flex-col items-center justify-start mt-8">
        <div className="bg-[#321E5D] text-white font-semibold px-6 py-16 rounded-full flex items-center justify-center h-56 w-10">
          <span className="-rotate-90 whitespace-nowrap">Day {index + 1}</span>
        </div>
      </div>

      {/* Right Content Section */}
      <div className="flex">
        {/* Top Section: Image + Date Info */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <div className="h-28 w-28 rounded-full overflow-hidden border border-gray-200">
            {/* ✅ Always show either dummy or user image */}
            <img
              src={data.image || autoImage}
              alt={`day-${index + 1}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="text-center w-[200px]">
            <p className="text-xl font-bold">{data.dateText}</p>
            <p className="text-sm font-semibold mt-2">{data.subtitle}</p>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="relative mt-8">
          <div className="absolute left-[6px] top-2 bottom-0 w-[4px] bg-[#2F80ED]"></div>

          <div className="flex flex-col gap-2">
            {[{ label: "Morning", text: data.morning },
              { label: "Afternoon", text: data.afternoon },
              { label: "Evening", text: data.evening },
            ].map((s, i) => (
              <div key={i} className="relative flex items-start gap-6">
                {/* Timeline dot */}
                <div className="relative z-10 flex flex-col items-center pt-1">
                  <div className="h-4 w-4 rounded-full border-2 border-[#321E5D] bg-white"></div>
                </div>

                {/* Text content */}
                <div>
                  <p className="font-semibold text-gray-900">{s.label}</p>
                  {s.text
                    .split(". ")
                    .filter(Boolean)
                    .map((t, idx) => (
                      <span key={idx} className="block">
                        • {t}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
