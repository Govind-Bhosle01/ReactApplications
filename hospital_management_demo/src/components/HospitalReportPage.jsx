// HospitalReportPage.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto'; // enables chart.js support
import DoctorTable from './DoctorTable';

function HospitalReportPage() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
  });

  const [appointmentsTrend, setAppointmentsTrend] = useState([]);

  useEffect(() => {
    // Mock API call — replace with real endpoint
    axios.get('http://localhost:9090/api/hospital/stats')
      .then(response => {
        setStats(response.data.summary);
        setAppointmentsTrend(response.data.trends);
      })
      .catch(err => console.error('📉 Error fetching stats:', err));
  }, []);

  const chartData = {
    labels: appointmentsTrend.map(data => data.month),
    datasets: [
      {
        label: 'Appointments',
        data: appointmentsTrend.map(data => data.count),
        backgroundColor: '#3b82f6',
      }
    ]
  };

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-white min-h-screen">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">🏥 Hospital Statistics Report</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Total Patients</h2>
          <p className="text-3xl text-blue-600 font-bold">{stats.totalPatients}</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Total Doctors</h2>
          <p className="text-3xl text-blue-600 font-bold">{stats.totalDoctors}</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Appointments</h2>
          <p className="text-3xl text-blue-600 font-bold">{stats.totalAppointments}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">📈 Monthly Appointment Trend</h2>
        <Bar data={chartData} />
      </div>

      <DoctorTable/>
      
    </div>
  );
}

export default HospitalReportPage;
