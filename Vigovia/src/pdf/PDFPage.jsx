import Header from "../components/Header";
import DayCard from "../components/DayCard";
import FlightSummary from "../components/FlightSummary";
import HotelBooking from "../components/HotelBooking";
import ImportantNotes from "../components/ImportantNotes";
import ScopeOfService from "../components/ScopeOfService";
import InclusionSummary from "../components/InclusionSummary";
import ActivityTable from "../components/ActivityTable";
import PaymentPlan from "../components/PaymentPlan";
import VisaDetails from "../components/VisaDetails";
import Footer from "../components/Footer";
import TermsAndConditions from "../components/TermsAndConditions";

export default function PDFPage({data}){
  return (
    <div 
      className="bg-white text-gray-900 p-6 w-full" 
      id="pdf-content"
      style={{ paddingBottom: '60px' }} // Reserve space for footer
    >
      <Header data={data.header} />
      {data.days.map((d,i)=> <DayCard key={i} data={d} index={i} />)}
      <FlightSummary items={data.flights} />
      <HotelBooking rows={data.hotels} />
      <ImportantNotes rows={data.notes} />
      <ScopeOfService rows={data.services} />
      <InclusionSummary rows={data.inclusions} />
      <ActivityTable rows={data.activities} />
      <TermsAndConditions />
      <PaymentPlan data={data.payments} />
      <VisaDetails data={data.visa} />
      <Footer data={data.footer} />
    </div>
  )
}