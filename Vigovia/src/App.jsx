import { useState } from "react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import PDFPage from "./pdf/PDFPage";
import FormPanel from "./components/FormPanel";
import { initialForm } from "./data/sampleData.js";

export default function App() {
  const [form, setForm] = useState(initialForm);

  const PDFGenerator = async () => {
    const input = document.getElementById("pdf-content");
    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
      windowWidth: document.body.scrollWidth,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`${form.header.destination || "Itinerary"}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 text-vigoviaPurple">
          Itinerary Builder (Frontend Only)
        </h1>

      
        <FormPanel form={form} setForm={setForm} generatePDF={PDFGenerator} />

        {/* 🧾 PDF Preview */}
        <div className="mt-6 bg-white rounded-2xl shadow overflow-hidden">
          <PDFPage data={form} />
        </div>
      </div>
    </div>
  );
}
