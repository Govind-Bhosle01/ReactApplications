import React, { useRef, useState } from 'react';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';
import jsPDF from 'jspdf';
import domtoimage from 'dom-to-image';

function GenerateBill() {
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    diagnosis: '',
    consultationFee: '',
    medicineCharges: '',
    labCharges: ''
  });

  const [bill, setBill] = useState(null);
  const billRef = useRef();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:9090/api/billing/generate', formData);
      setBill(response.data);
    } catch (error) {
      console.error('Error generating bill:', error);
    }
  };

  // ✅ Use contentRef instead of content callback
  const printBill = useReactToPrint({
    contentRef: billRef,
    documentTitle: 'Patient_Bill',
    removeAfterPrint: true
  });

  const handleDownloadPDF = () => {
    if (!billRef.current) {
      console.error('Cannot generate PDF: bill content not available');
      return;
    }

    domtoimage.toPng(billRef.current)
      .then((dataUrl) => {
        const pdf = new jsPDF();
        const imgProps = pdf.getImageProperties(dataUrl);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('Patient_Bill.pdf');
      })
      .catch((error) => {
        console.error('PDF generation failed:', error);
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">🧾 Generate Patient Bill</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {['patientName', 'doctorName', 'diagnosis'].map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            placeholder={field.replace(/([A-Z])/g, ' $1')}
            value={formData[field]}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded"
          />
        ))}
        {['consultationFee', 'medicineCharges', 'labCharges'].map((field) => (
          <input
            key={field}
            type="number"
            name={field}
            placeholder={field.replace(/([A-Z])/g, ' $1')}
            value={formData[field]}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded"
          />
        ))}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Generate Bill
        </button>
      </form>

      {bill && (
        <>
          <div className="mt-6 p-4 bg-gray-100 rounded-lg" ref={billRef}>
            <div className="text-center mb-4">
              <h2 className="text-2xl font-bold text-blue-800">🏥 Healthcare+</h2>
              <p className="text-sm text-gray-600">Your trusted care partner</p>
            </div>

            <h3 className="text-lg font-semibold text-green-700 mb-2">✅ Bill Generated</h3>
            <p><strong>Patient:</strong> {bill.patientName}</p>
            <p><strong>Doctor:</strong> {bill.doctorName}</p>
            <p><strong>Diagnosis:</strong> {bill.diagnosis}</p>
            <p><strong>Consultation Fee:</strong> ₹{bill.consultationFee}</p>
            <p><strong>Medicine Charges:</strong> ₹{bill.medicineCharges}</p>
            <p><strong>Lab Charges:</strong> ₹{bill.labCharges}</p>
            <p><strong>Total:</strong> ₹{bill.totalAmount}</p>
            <p><strong>Date:</strong> {bill.billingDate}</p>
          </div>

          <div className="mt-4 flex gap-4 justify-center">
            <button
              onClick={printBill}
              className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition"
            >
              🖨️ Print Bill
            </button>
            <button
              onClick={handleDownloadPDF}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
            >
              📄 Download PDF
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default GenerateBill;
