import React from 'react';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-2xl p-10">
        <h2 className="text-4xl font-bold text-blue-700 mb-4 text-center">Get in Touch</h2>
        <p className="text-gray-700 text-center mb-8">
          We're here to answer your questions and ensure your experience is seamless. Reach out to our team anytime!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-800">
          <div className="bg-blue-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">📞 Phone</h3>
            <p>+91 99999 99999</p>
            <p>Mon – Sat: 9AM – 8PM</p>
          </div>

          <div className="bg-green-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-green-700 mb-2">📧 Email</h3>
            <p>healthcare@health.com</p>
            <p>We reply within 24 hours</p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-yellow-700 mb-2">📍 Address</h3>
            <p>123 Wellness Avenue</p>
            <p>Pune, Maharashtra</p>
          </div>

          <div className="bg-pink-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-pink-700 mb-2">🕒 Working Hours</h3>
            <p>Open Daily</p>
            <p>8AM – 10PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
