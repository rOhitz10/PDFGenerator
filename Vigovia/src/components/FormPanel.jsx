export default function FormPanel({ form, setForm, generatePDF }) {
  // 🔹 Header updates
  const updateHeader = (k, v) =>
    setForm((p) => ({ ...p, header: { ...p.header, [k]: v } }));

  // 🗓️ Days
  const addDay = () =>
    setForm((p) => ({
      ...p,
      days: [
        ...p.days,
        {
          label: `Day ${p.days.length + 1}`,
          dateText: "",
          subtitle: "",
          morning: "",
          afternoon: "",
          evening: "",
        },
      ],
    }));

  const removeDay = (i) =>
    setForm((p) => ({
      ...p,
      days: p.days.filter((_, idx) => idx !== i),
    }));

  // ✈️ Flights
  const addFlight = () =>
    setForm((p) => ({
      ...p,
      flights: [...p.flights, { date: "", title: "", route: "" }],
    }));

  const updateFlight = (i, key, value) => {
    const updated = [...form.flights];
    updated[i][key] = value;
    setForm((p) => ({ ...p, flights: updated }));
  };

  // 🏨 Hotels
  const addHotel = () =>
    setForm((p) => ({
      ...p,
      hotels: [
        ...p.hotels,
        { city: "", checkIn: "", checkOut: "", nights: "", name: "" },
      ],
    }));

  const updateHotel = (i, key, value) => {
    const updated = [...form.hotels];
    updated[i][key] = value;
    setForm((p) => ({ ...p, hotels: updated }));
  };

  // 💰 Payment
  const updatePayment = (i, key, value) => {
    const updated = [...form.payments.installments];
    updated[i][key] = value;
    setForm((p) => ({
      ...p,
      payments: { ...p.payments, installments: updated },
    }));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4 text-vigoviaPurple">
        Enter Itinerary Details
      </h2>

      {/* 🧾 Tour Overview */}
      <div className="grid md:grid-cols-5 gap-4 mb-4">
        <input
          className="border rounded px-3 py-2"
          placeholder="Name"
          value={form.header.greetName}
          onChange={(e) => updateHeader("greetName", e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Destination"
          value={form.header.destination}
          onChange={(e) => updateHeader("destination", e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Departure Date"
          value={form.header.departure}
          onChange={(e) => updateHeader("departure", e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Arrival Date"
          value={form.header.arrival}
          onChange={(e) => updateHeader("arrival", e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="No. of Travellers"
          value={form.header.travellers}
          onChange={(e) => updateHeader("travellers", e.target.value)}
        />
      </div>

      {/* 🗓️ Day Planner Section */}
      <h3 className="text-lg font-semibold mb-2 text-vigoviaPurple">
        Daily Activity Planner
      </h3>
      {form.days.map((day, i) => (
        <div key={i} className="border rounded-lg p-4 mb-4 bg-gray-50">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-semibold">{day.label}</h4>
            <button
              onClick={() => removeDay(i)}
              className="text-red-500 text-sm"
            >
              ✕ Remove
            </button>
          </div>

          <input
            className="border rounded px-3 py-2 w-full mb-2"
            placeholder="Date (e.g., 27th November)"
            value={day.dateText}
            onChange={(e) => {
              const updated = [...form.days];
              updated[i].dateText = e.target.value;
              setForm((p) => ({ ...p, days: updated }));
            }}
          />
          <input
            className="border rounded px-3 py-2 w-full mb-2"
            placeholder="Subtitle (e.g., Arrival & City Tour)"
            value={day.subtitle}
            onChange={(e) => {
              const updated = [...form.days];
              updated[i].subtitle = e.target.value;
              setForm((p) => ({ ...p, days: updated }));
            }}
          />
          <textarea
            className="border rounded px-3 py-2 w-full mb-2"
            rows={2}
            placeholder="Morning Activities"
            value={day.morning}
            onChange={(e) => {
              const updated = [...form.days];
              updated[i].morning = e.target.value;
              setForm((p) => ({ ...p, days: updated }));
            }}
          />
          <textarea
            className="border rounded px-3 py-2 w-full mb-2"
            rows={2}
            placeholder="Afternoon Activities"
            value={day.afternoon}
            onChange={(e) => {
              const updated = [...form.days];
              updated[i].afternoon = e.target.value;
              setForm((p) => ({ ...p, days: updated }));
            }}
          />
          <textarea
            className="border rounded px-3 py-2 w-full"
            rows={2}
            placeholder="Evening Activities"
            value={day.evening}
            onChange={(e) => {
              const updated = [...form.days];
              updated[i].evening = e.target.value;
              setForm((p) => ({ ...p, days: updated }));
            }}
          />
        </div>
      ))}
      <button
        onClick={addDay}
        className="bg-vigoviaPurple text-white px-4 py-2 rounded mb-6"
      >
        + Add Day
      </button>

      {/* ✈️ Flights */}
      <h3 className="text-lg font-semibold mb-2 text-vigoviaPurple">Flights</h3>
      {form.flights.map((f, i) => (
        <div key={i} className="grid md:grid-cols-3 gap-3 mb-2">
          <input
            className="border rounded px-3 py-2"
            placeholder="Date"
            value={f.date}
            onChange={(e) => updateFlight(i, "date", e.target.value)}
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Flight Title"
            value={f.title}
            onChange={(e) => updateFlight(i, "title", e.target.value)}
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Route"
            value={f.route}
            onChange={(e) => updateFlight(i, "route", e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addFlight}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        + Add Flight
      </button>

      {/* 🏨 Hotels */}
      <h3 className="text-lg font-semibold mb-2 text-vigoviaPurple">Hotels</h3>
      {form.hotels.map((h, i) => (
        <div key={i} className="grid md:grid-cols-5 gap-3 mb-2">
          {["city", "checkIn", "checkOut", "nights", "name"].map((field) => (
            <input
              key={field}
              className="border rounded px-3 py-2"
              placeholder={field}
              value={h[field]}
              onChange={(e) => updateHotel(i, field, e.target.value)}
            />
          ))}
        </div>
      ))}
      <button
        onClick={addHotel}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        + Add Hotel
      </button>

      {/* 💰 Payment Plan */}
      <h3 className="text-lg font-semibold mb-2 text-vigoviaPurple">
        Payment Plan
      </h3>
      {form.payments.installments.map((p, i) => (
        <div key={i} className="grid md:grid-cols-3 gap-3 mb-2">
          <input
            className="border rounded px-3 py-2"
            placeholder="Installment Name"
            value={p.name}
            onChange={(e) => updatePayment(i, "name", e.target.value)}
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Amount"
            value={p.amount}
            onChange={(e) => updatePayment(i, "amount", e.target.value)}
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Due Date"
            value={p.due}
            onChange={(e) => updatePayment(i, "due", e.target.value)}
          />
        </div>
      ))}

      {/* 🧾 Generate PDF */}
      <div className="mt-5">
        <button
          onClick={generatePDF}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          📄 Get Itinerary (PDF)
        </button>
        
      </div>
    </div>
  );
}
