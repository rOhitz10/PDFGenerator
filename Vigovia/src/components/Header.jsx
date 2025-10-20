export default function Header({data}){
  return (
    <div className="pt-6 px-8">
      
      <div className="flex justify-center rounded-t-xl">
        <img src="/images/Logo.png" alt="Logo" />
      </div>

      
      <div className="rounded-2xl bg-gradient-to-r from-[#4BA1EB] to-[#936FE0] p-4 mt-6 text-white shadow text-center flex flex-col justify-center items-center">
        <p className="font-semibold text-4xl mb-4">Hi, <span className="font-semibold">{data.greetName}</span>!</p>
        <h1 className="text-4xl font-bold mb-4">{data.destination} Itinerary</h1>
        <p className="mt-1 text-2xl opacity-90">{data.durationText}</p>
        <div className="w-[240px] flex justify-between mt-4">
          <img src="/images/Vector.png" alt="Aeroplane" />
          <img src="/images/Hotel.png" alt="Hotel" />
          <img src="/images/Vector.svg" alt="Beat" />
          <img src="/images/bxs_taxi.svg" alt="Taxi" />
          <img src="/images/card.png" alt="card" />
        </div>
      </div>

      
      <div className="border border-[#541C9C] rounded-2xl px-6 py-4 mt-6 shadow-sm">
  <div className="grid grid-cols-5 gap-4">
    {[
      { k: "Departure From", v: data.departFrom },
      { k: "Departure", v: data.departure },
      { k: "Arrival", v: data.arrival },
      { k: "Destination", v: data.destination },
      { k: "No. Of Travellers", v: data.travellers }
    ].map((x, i) => (
      <div key={i}>
        <p className="text-sm font-bold">{x.k} :</p>
        <p className="text-gray-700">{x.v}</p>
      </div>
    ))}
  </div>
</div>

    </div>
  )
}
