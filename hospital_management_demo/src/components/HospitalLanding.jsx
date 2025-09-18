import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock, Star, Calendar, Heart, Shield, Award, ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react';

const HospitalLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentDoctorSlide, setCurrentDoctorSlide] = useState(0);
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    experience: 0,
    awards: 0
  });

  // Animate stats on component mount
  useEffect(() => {
    const animateStats = () => {
      const targets = { patients: 50000, doctors: 150, experience: 25, awards: 100 };
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setStats({
          patients: Math.floor(targets.patients * progress),
          doctors: Math.floor(targets.doctors * progress),
          experience: Math.floor(targets.experience * progress),
          awards: Math.floor(targets.awards * progress)
        });

        if (step >= steps) {
          clearInterval(timer);
          setStats(targets);
        }
      }, increment);
    };

    const timer = setTimeout(animateStats, 500);
    return () => clearTimeout(timer);
  }, []);

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      experience: "15 years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      available: "Mon, Wed, Fri",
      education: "Harvard Medical School"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurologist",
      experience: "12 years",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      available: "Tue, Thu, Sat",
      education: "Johns Hopkins University"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrician",
      experience: "10 years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1594824388853-bf7b5b99b1d7?w=300&h=300&fit=crop&crop=face",
      available: "Mon-Fri",
      education: "Stanford Medical School"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      experience: "20 years",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face",
      available: "Wed, Thu, Fri",
      education: "Mayo Clinic"
    },
    {
      id: 5,
      name: "Dr. Lisa Park",
      specialty: "Dermatologist",
      experience: "8 years",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1638970825571-80faf2fa8a68?w=300&h=300&fit=crop&crop=face",
      available: "Mon, Tue, Thu",
      education: "UCLA Medical Center"
    }
  ];

  const services = [
    { icon: Heart, title: "Cardiology", description: "Complete heart care with advanced diagnostic tools" },
    { icon: Shield, title: "Emergency Care", description: "24/7 emergency services with rapid response" },
    { icon: Award, title: "Surgery", description: "State-of-the-art surgical procedures" },
    { icon: Calendar, title: "Preventive Care", description: "Regular checkups and health screenings" }
  ];

  const nextDoctorSlide = () => {
    setCurrentDoctorSlide((prev) => (prev + 1) % Math.ceil(doctors.length / 3));
  };

  const prevDoctorSlide = () => {
    setCurrentDoctorSlide((prev) => (prev - 1 + Math.ceil(doctors.length / 3)) % Math.ceil(doctors.length / 3));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navbar */}
      {/* <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                MediCare Plus
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
              <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Doctors</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg">
                Book Appointment
              </button>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

      
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Home</a>
                <a href="#doctors" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Doctors</a>
                <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Services</a>
                <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Contact</a>
                <button className="w-full text-left bg-blue-600 text-white px-3 py-2 rounded-lg mt-2">
                  Book Appointment
                </button>
              </div>
            </div>
          )}
        </div>
      </nav> */}
      

      <section id="home" className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Your Health is Our</span>
                <span className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Priority
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience world-class healthcare with our team of expert doctors and cutting-edge medical technology. 
                Your journey to wellness starts here.
              </p>
              
    

              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700 font-medium">24/7 Emergency</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl p-8 transform rotate-3 hover:rotate-1 transition-transform duration-500">
                {/* <img 
                  src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=600&h=500&fit=crop" 
                  alt="Hospital"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                /> */}
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Trusted Care</p>
                    <p className="text-sm text-gray-600">Since 1995</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare services designed to meet all your medical needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">{stats.patients.toLocaleString()}+</div>
              <div className="text-blue-100">Happy Patients</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">{stats.doctors}+</div>
              <div className="text-blue-100">Expert Doctors</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">{stats.experience}+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">{stats.awards}+</div>
              <div className="text-blue-100">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

 

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
              <p className="text-xl text-gray-300 mb-8">
                Ready to take the next step in your healthcare journey? Contact us today.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-300">123 Medical Center Dr, Health City, HC 12345</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p className="text-gray-300">Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-5PM</p>
                  </div>
                </div>
              </div>
            </div>
        
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Heart className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold">MediCare Plus</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2025 MediCare Plus. All rights reserved. | Your health, our commitment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HospitalLanding;