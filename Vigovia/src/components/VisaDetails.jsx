export default function VisaDetails({ data }) {
  const cells = [
  { label: "Visa Type", value: "Tourist Visa" },
  { label: "Validity", value: "30 Days" },
  { label: "Processing Date", value: "10 Oct 2025" },
];

  return (
    <section className="mt-8 px-8">
      {/* Heading */}
      <h2 className="text-xl font-bold">
        Visa <span className="text-[#680099]">Details</span>
      </h2>

      {/* Main info box */}
      <div className="mt-4 border border-[#541C9C] rounded-2xl grid grid-cols-1 md:grid-cols-3 text-center">
        {cells.map((c, i) => (
          <div key={i} className="p-6">
            <p className="text-md font-semibold">{c.label} :</p>
            <p className="text-md text-gray-800 mt-1">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <div className="border-t mt-8 pt-8 text-center">
        <p className="text-2xl font-bold tracking-wide">PLAN.PACK.GO!</p>
        <button className="mt-4 bg-[#680099] text-white px-6 py-2 rounded-full hover:bg-[#57197a] transition">
          Book Now
        </button>
      </div>
    </section>
  );
}
