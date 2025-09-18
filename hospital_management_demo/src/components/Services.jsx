import React, { useEffect, useState } from 'react';
import hospitalServices from '../staticData/hospitalServices';

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    setServices(hospitalServices.hospitalServices);
  }, []);

  return (
    <div className="w-full py-10 px-6">
      <h2 className="text-3xl font-bold text-indigo-600 mb-10 text-center">Our Services</h2>
      <div className="flex flex-col space-y-10">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center bg-white shadow-md rounded-md overflow-hidden md:space-x-6"
            >
              {isEven ? (
                <>
                  <div className="md:w-1/2 w-full">
                    <video className="w-full h-full object-cover" autoPlay muted loop>
                      <source src={service.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="md:w-1/2 w-full p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.serviceName}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="md:w-1/2 w-full p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.serviceName}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </div>
                  <div className="md:w-1/2 w-full">
                    <video className="w-full h-full object-cover" autoPlay muted loop>
                      <source src={service.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Services;
