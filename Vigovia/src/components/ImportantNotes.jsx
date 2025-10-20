export default function ImportantNotes({ rows }) {
  const headers = ["Point", "Details"];

  return (
    <section className="mt-8 px-8">
      <h2 className="text-xl font-bold">
        Important <span className="text-[#680099]">Notes</span>
      </h2>

      {/* Outer Wrapper */}
      <div className="mt-4 flex gap-2 rounded-3xl overflow-hidden">
        {headers.map((header, colIndex) => (
          <div
            key={colIndex}
            className={`flex flex-col ${
              colIndex === 1 ? "flex-[2]" : "flex-1"
            }`}
          >
            {/* Header */}
            <div className="bg-[#2B0A57] mb-1 text-white text-center font-semibold text-sm py-3 rounded-t-3xl">
              {header}
            </div>

            {/* Rows */}
            <div className="bg-[#F9F1FF] flex-1 rounded-b-3xl py-2">
              {rows.map((r, rowIndex) => (
                <div
                  key={rowIndex}
                  className="text-center text-sm text-gray-800 px-4 my-1 flex items-center justify-center first:border-t-0"
                  style={{ height: "50px" }} // fixed height for alignment
                >
                  {colIndex === 0 && r.point}
                  {colIndex === 1 && (
                    <p className="whitespace-pre-line leading-snug text-center px-8 text-sm">
                      {r.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
