export default function HotelBooking({ rows }) {
  const headers = ["City", "Check In", "Check Out", "Nights", "Hotel Name"];

  return (
    <section className="mt-8 px-8">
      <h2 className="text-xl font-bold">
        Hotel <span className="text-[#680099]">Bookings</span>
      </h2>

      {/* Outer Wrapper */}
      <div className="mt-4 flex gap-2 rounded-3xl overflow-hidden">
        {headers.map((header, colIndex) => (
          <div
            key={colIndex}
            className={`
              flex flex-col
              ${colIndex === 3 ? "w-24" : ""}      /* Narrow 'Nights' column */
              ${colIndex === 4 ? "flex-[1.5]" : "flex-1"}  /* Wider 'Hotel Name' column */
            `}
          >
            {/* Header */}
            <div className="bg-[#321E5D] mb-1 text-white text-center font-semibold text-sm py-3 rounded-t-3xl">
              {header}
            </div>

            {/* Rows */}
            <div className="bg-[#F9F1FF] flex-1 rounded-b-3xl">
              {rows.map((r, rowIndex) => (
                <div
                  key={rowIndex}
                  className="text-center text-sm text-gray-800 px-2 flex items-center justify-center first:border-t-0"
                  style={{ height: "60px" }} // 👈 fixed row height
                >
                  {colIndex === 0 && r.city}
                  {colIndex === 1 && r.checkIn}
                  {colIndex === 2 && r.checkOut}
                  {colIndex === 3 && r.nights}
                  {colIndex === 4 && (
                    <p className="whitespace-pre-line leading-snug text-center">
                      {r.name}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Notes Section */}
      <ol className="text-sm mt-4 list-decimal pl-5 leading-6">
        <li>All Hotels Are Tentative And Can Be Replaced With Similar.</li>
        <li>Breakfast Included For All Hotel Stays.</li>
        <li>All Hotels Will Be 4★ And Above Category.</li>
        <li>A maximum occupancy of 2 people/room is allowed in most hotels.</li>
      </ol>
    </section>
  );
}
