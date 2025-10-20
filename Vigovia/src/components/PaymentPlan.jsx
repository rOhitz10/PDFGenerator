export default function PaymentPlan({ data }) {
  const headers = ["Installment", "Amount", "Due Date"];

  return (
    <section className="mt-8 px-8">
      <h2 className="text-xl font-bold">
        Payment <span className="text-[#680099]">Plan</span>
      </h2>

      {/* Summary Cards */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center rounded-md border border-[#541C9C] overflow-hidden">
          <div
            className="w-[220px] relative text-black font-semibold text-md px-8 py-3 flex items-center justify-center bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: "url('/images/shape.png')" }}
          >
            Total Amount
          </div>
          <div className="flex-1 px-4 py-3 text-md text-center text-gray-800">
            {data.totalText}
          </div>
        </div>

        <div className="flex items-center rounded-md border border-[#541C9C] overflow-hidden">
          <div
            className="w-[220px] relative text-black font-semibold text-md px-8 py-3 flex items-center justify-center bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: "url('/images/shape.png')" }}
          >
            TCS
          </div>
          <div className="flex-1 px-4 py-3 text-md text-center text-gray-800">
            {data.tcs}
          </div>
        </div>
      </div>

      {/* Flex-based column layout */}
      <div className="mt-4 flex gap-2 rounded-3xl overflow-hidden">
        {headers.map((header, colIndex) => (
          <div
            key={colIndex}
            className={`flex flex-col ${
              colIndex === 0
                ? "flex-[1.2]" // Installment slightly wider
                : colIndex === 1
                ? "w-32" // Amount narrower
                : "flex-[1.2]" // Due Date medium width
            }`}
          >
            {/* Header */}
            <div className="bg-[#2B0A57] mb-1 text-white text-center font-semibold text-sm py-3 rounded-t-3xl">
              {header}
            </div>

            {/* Rows */}
            <div className="bg-[#F9F1FF] flex-1 rounded-b-3xl">
              {data.installments.map((r, rowIndex) => (
                <div
                  key={rowIndex}
                  className="text-center text-sm text-gray-800 px-4 flex items-center justify-center first:border-t-0"
                  style={{ height: "70px" }} // equal row height
                >
                  {colIndex === 0 && r.name}
                  {colIndex === 1 && r.amount}
                  {colIndex === 2 && r.due}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
