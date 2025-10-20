export const initialForm = {
  header: {
    greetName: "Rohit Raj",
    destination: "Singapore",
    durationText: "4 Days 3 Nights",
    departFrom: "Mumbai",
    departure: "2025-10-31",
    arrival: "2025-11-01",
    travellers: 4
  },
  days: [
    {
      label: "Day 1",
      dateText: "27th November",
      subtitle: "Arrival In Singapore & City Exploration",
      morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
      afternoon: "Check into your hotel. Visit Marina Bay Sands Sky Park (2-3 Hours). Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      evening: "Explore Gardens by the Bay, including Supertree Grove (3-4 Hours).",
      image: "/images/dummy1.png"
    },
  ],
  flights: [
    { date: "Thu 10 Jan'24", title: "Fly Air India (AX-123)", route: "From Delhi (DEL) To Singapore (SIN)." },
    { date: "Thu 10 Jan'24", title: "Fly Air India (AX-123)", route: "From Delhi (DEL) To Singapore (SIN)." }
  ],
  hotels: [
    { city:"Singapore", checkIn:"2024-02-24", checkOut:"2024-02-24", nights:2, name:"Super Townhouse Oak Vashi Formerly Blue Diamond" },
    { city:"Singapore", checkIn:"2024-02-24", checkOut:"2024-02-24", nights:2, name:"Super Townhouse Oak Vashi Formerly Blue Diamond" },
  ],
  notes: [
  {
    point: "Airlines Standard Policy",
    details:
      "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
  },
  {
    point: "Flight/Hotel Cancellation",
    details:
      "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
  },
  {
    point: "Trip Insurance",
    details:
      "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
  },
  {
    point: "Hotel Check-In & Check Out",
    details:
      "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
  },
  {
    point: "Visa Rejection",
    details:
      "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
  },
],

  services: [
  {
    service: "Flight Tickets And Hotel Vouchers",
    details: "Delivered 3 Days Post Full Payment",
  },
  {
    service: "Web Check-In",
    details: "Boarding Pass Delivery Via Email/WhatsApp",
  },
  {
    service: "Support",
    details: "Chat Support – Response Time: 4 Hours",
  },
  {
    service: "Cancellation Support",
    details: "Provided",
  },
  {
    service: "Trip Support",
    details: "Response Time: 5 Minutes",
  },
],

  inclusions: [
    { category:"Flight", count:2, details:"All flights mentioned", status:"Awaiting Confirmation" },
    { category:"Hotel", count:2, details:"Airport to Hotel • Hotel to Attractions • Day trips if any", status:"Included" },
  ],
  activities: Array.from({length:12}).map(()=>({
    city:"Rio De Janeiro",
    activity:"Sydney Harbour Cruise & Taronga Zoo",
    type:"Airlines Standard",
    time:"2-3 Hours"
  })),
  payments: {
    totalText:"₹ 9,00,000 For 3 Pax (Inclusive Of GST)",
    tcs:"Not Collected",
    installments:[
      { name:"Installment 1", amount:"₹3,50,000", due:"Initial Payment" },
      { name:"Installment 2", amount:"₹4,00,000", due:"Post Visa Approval" },
      { name:"Installment 3", amount:"Remaining", due:"20 Days Before Departure" },
    ]
  },
  visa: { type:"123456", validity:"123456", processing:"123456" },
  footer: { phone:"+91-9504061112", email:"Utkarsh@Vigovia.Com", cin:"U79110KA2024PTC191890" }
}
