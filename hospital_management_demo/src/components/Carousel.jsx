import React, { useState } from 'react';

const images = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0w-3h9qLm9d2AaAoa8OmyYEM26NwOOl6KkA&s',
  'https://www.shutterstock.com/image-photo/online-medical-records-document-management-system-2474238103',
  'https://www.berxi.com/wp-content/uploads/2024/05/nurse-helping-patient-hosptial-blue-scrubs.jpg',
];

 function Carousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="overflow-hidden h-64 rounded-lg">
        <img
          src={images[current]}
          alt={`Slide ${current}`}
          className="w-full h-full object-cover transition duration-500 ease-in-out"
        />
      </div>
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-full"
      >
        ◀
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-full"
      >
        ▶
      </button>
    </div>
  );
}

export default Carousel;