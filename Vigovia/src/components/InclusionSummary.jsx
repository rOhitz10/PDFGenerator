export default function InclusionSummary({ rows }) {
  const headers = ["Category", "Count", "Details", "Status / Comments"];

  return (
    <section className="mt-8 px-8">
      <h2 className="text-xl font-bold">
        Inclusion <span className="text-[#680099]">Summary</span>
      </h2>

      {/* Outer Wrapper */}
      <div className="mt-4 flex gap-2 rounded-3xl overflow-hidden">
        {headers.map((header, colIndex) => (
          <div
            key={colIndex}
            className={`flex flex-col ${
              colIndex === 0
                ? "flex-[1.2]" // Category slightly wider
                : colIndex === 1
                ? "w-24" // Count narrower
                : colIndex === 2
                ? "flex-[1.5]" // Details wider
                : "flex-[1.3]" // Status/Comments medium width
            }`}
          >
            {/* Header */}
            <div className="bg-[#2B0A57] mb-1 text-white text-center font-semibold text-sm py-3 rounded-t-3xl">
              {header}
            </div>

            {/* Rows */}
            <div className="bg-[#F9F1FF] flex-1 rounded-b-3xl">
              {rows.map((r, rowIndex) => (
                <div
                  key={rowIndex}
                  className="text-center text-sm text-gray-800 px-3 flex items-center justify-center first:border-t-0"
                  style={{ height: "70px" }} // fixed height for equal alignment
                >
                  {colIndex === 0 && r.category}
                  {colIndex === 1 && r.count}
                  {colIndex === 2 && (
                    <p className="whitespace-pre-line leading-snug text-center">
                      {r.details}
                    </p>
                  )}
                  {colIndex === 3 && (
                    <p className="whitespace-pre-line leading-snug text-center">
                      {r.status}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-sm mt-3 leading-relaxed">
        <span className="font-semibold">Transfer Policy (Refundable Upon Claim):</span><br /> If any transfer is delayed beyond 15 minutes,
        please raise a complaint immediately to our support team to initiate a refund claim.
      </p>
    </section>
  );
}
