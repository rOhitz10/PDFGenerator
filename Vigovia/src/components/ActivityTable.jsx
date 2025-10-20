export default function ActivityTable({ rows }) {
  const headers = ["City", "Activity", "Type", "Time Required"];

  return (
    <section className="mt-8 px-8">
      <h2 className="text-xl font-bold">
        Activity <span className="text-[#680099]">Table</span>
      </h2>

      {/* Outer Wrapper */}
      <div className="mt-4 flex gap-2 rounded-3xl overflow-hidden">
        {headers.map((header, colIndex) => (
          <div
            key={colIndex}
            className={`flex flex-col ${
              colIndex === 0
                ? "flex-[1]"
                : colIndex === 1
                ? "flex-[1.5]" // Activity column wider
                : colIndex === 2
                ? "w-28" // Type narrower
                : "flex-[1.2]" // Time Required medium width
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
                  className="text-center text-sm text-gray-800 px-4 flex items-center justify-center first:border-t-0"
                  style={{ height: "70px" }} // fixed height for equal alignment
                >
                  {colIndex === 0 && r.city}
                  {colIndex === 1 && r.activity}
                  {colIndex === 2 && r.type}
                  {colIndex === 3 && r.time}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
