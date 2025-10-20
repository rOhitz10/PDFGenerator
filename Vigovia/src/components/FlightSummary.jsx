export default function FlightSummary({ items }) {
  return (
    <section className="mt-6 px-8">
      <h2 className="text-xl font-bold">
        Flight <span className="text-[#680099]">Summary</span>
      </h2>

      <div className="mt-4 space-y-3">
        {items.map((f, i) => (
          <div
            key={i}
            className="relative flex items-center rounded-md border border-[#541C9C] overflow-hidden"
          >
            {/* Left section with background image shape */}
            <div
              className="w-[220px] relative text-black font-semibold text-md px-8 py-3 flex items-center justify-center bg-no-repeat bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/shape.png')",
              }}
            >
              {f.date}
            </div>

            {/* Flight info text */}
            <div className="flex-1 px-4 py-3 text-md text-center">
              <span className="font-bold">{f.title}</span>{" "}
              <span className="font-normal text-gray-800">{f.route}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm mt-2">
        Note: All flights include meals, seat choice (excluding XL), and 20kg/25kg checked baggage.
      </p>
    </section>
  );
}
