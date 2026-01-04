import { useState, useEffect } from "react";
import { Menu, X, ChevronLeft, ChevronRight } from "lucide-react";
import logo from "../public/logo.png";

const TahirCoolPoint = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedService, setSelectedService] = useState(null);

  const carouselImages = [
    {
      title: "Expert AC Services",
      desc: "Professional cooling solutions for your comfort",
    },
    {
      title: "Refrigerator Repair",
      desc: "Keep your food fresh with our expert services",
    },
    {
      title: "24/7 Emergency Service",
      desc: "We are here when you need us most",
    },
  ];

  const services = [
    {
      id: 1,
      name: "AC Installation & Repair",
      icon: "❄️",
      desc: "Professional AC services for all tonnage",
      details: [
        "1 Ton AC",
        "1.5 Ton AC",
        "2 Ton AC",
        "3 Ton AC",
        "4 Ton AC",
        "5 Ton AC",
        "6 Ton AC",
        "8 Ton AC",
        "10 Ton AC",
        "12 Ton AC",
      ],
    },
    {
      id: 2,
      name: "Refrigerator Services",
      icon: "🧊",
      desc: "Complete refrigerator repair and maintenance",
      details: [
        "Modern Refrigerators",
        "Old Model Refrigerators",
        "Deep Freezers",
        "Cooling System Repair",
      ],
    },
    {
      id: 3,
      name: "Washing Machine Repair",
      icon: "🌊",
      desc: "Expert washing machine services",
      details: [
        "Automatic Machines",
        "Semi-Automatic Machines",
        "Front Load",
        "Top Load",
      ],
    },
    {
      id: 4,
      name: "Iron Press Services",
      icon: "👔",
      desc: "Iron and pressing machine repair",
      details: [
        "Modern Electric Irons",
        "Steam Irons",
        "Old Model Irons",
        "Industrial Pressing Machines",
      ],
    },
    {
      id: 5,
      name: "Water Cooler Services",
      icon: "💧",
      desc: "Water cooler repair and maintenance",
      details: ["Electric Coolers", "Industrial Coolers", "Home Coolers"],
    },
    {
      id: 6,
      name: "Fan Repair",
      icon: "🌀",
      desc: "All types of fan repair services",
      details: ["Ceiling Fans", "Table Fans", "Exhaust Fans", "Pedestal Fans"],
    },
    {
      id: 7,
      name: "Microwave Repair",
      icon: "📻",
      desc: "Microwave oven repair services",
      details: ["Solo Microwaves", "Grill Microwaves", "Convection Microwaves"],
    },
    {
      id: 8,
      name: "Geyser Services",
      icon: "♨️",
      desc: "Water heater repair and installation",
      details: ["Electric Geysers", "Gas Geysers", "Solar Heaters"],
    },
    {
      id: 9,
      name: "Vacuum Cleaner Repair",
      icon: "🧹",
      desc: "Vacuum cleaner maintenance",
      details: ["Upright Vacuums", "Canister Vacuums", "Handheld Vacuums"],
    },
    {
      id: 10,
      name: "Other Electronics",
      icon: "⚡",
      desc: "General electronic appliance services",
      details: [
        "Mixer Grinders",
        "Blenders",
        "Toasters",
        "Other Small Appliances",
      ],
    },
  ];

  const faqs = [
    {
      q: "What areas do you serve?",
      a: "We serve all areas in Karachi and surrounding regions.",
    },
    {
      q: "Do you provide emergency services?",
      a: "Yes, we offer 24/7 emergency repair services.",
    },
    {
      q: "What is your service warranty?",
      a: "We provide 30 days warranty on all repair services.",
    },
    {
      q: "How can I book a service?",
      a: "You can book via WhatsApp, phone call, or through our app.",
    },
    {
      q: "Do you use genuine parts?",
      a: "Yes, we use only genuine and high-quality replacement parts.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const Navbar = () => (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center justify-center">
            <img src={logo} className="w-20" />
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setCurrentPage("home")}
              className={`${
                currentPage === "home" ? "text-red-600" : "text-gray-700"
              } hover:text-red-600 font-medium`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage("about")}
              className={`${
                currentPage === "about" ? "text-red-600" : "text-gray-700"
              } hover:text-red-600 font-medium`}
            >
              About
            </button>
            <button
              onClick={() => setCurrentPage("faqs")}
              className={`${
                currentPage === "faqs" ? "text-red-600" : "text-gray-700"
              } hover:text-red-600 font-medium`}
            >
              FAQs
            </button>
            <button
              onClick={() => setCurrentPage("login")}
              className={`${
                currentPage === "login" ? "text-red-600" : "text-gray-700"
              } hover:text-red-600 font-medium`}
            >
              Login
            </button>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Install the App
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 space-y-3">
            <button
              onClick={() => {
                setCurrentPage("home");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-gray-700 hover:text-red-600"
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentPage("about");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-gray-700 hover:text-red-600"
            >
              About
            </button>
            <button
              onClick={() => {
                setCurrentPage("faqs");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-gray-700 hover:text-red-600"
            >
              FAQs
            </button>
            <button
              onClick={() => {
                setCurrentPage("login");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-gray-700 hover:text-red-600"
            >
              Login
            </button>
            <a
              href="https://play.google.com"
              className="block bg-red-600 text-white px-4 py-2 rounded-lg text-center"
            >
              Install the App
            </a>
          </div>
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div>
      <div className="relative h-96 bg-gradient-to-r from-red-600 to-black overflow-hidden">
        {carouselImages.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-center h-full text-white text-center px-4">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl">{slide.desc}</p>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={() =>
            setCurrentSlide(
              (currentSlide - 1 + carouselImages.length) % carouselImages.length
            )
          }
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 p-2 rounded-full hover:bg-white/50"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={() =>
            setCurrentSlide((currentSlide + 1) % carouselImages.length)
          }
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 p-2 rounded-full hover:bg-white/50"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-4">
          Welcome to <span className="text-red-600">Tahir Cool Point</span>
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Your trusted partner for all electronic appliance repair and
          maintenance services in Karachi. With years of experience and expert
          technicians, we ensure quality service at affordable prices.
        </p>

        <h3 className="text-3xl font-bold text-center mb-8">
          Our <span className="text-red-600">Services</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-red-600 transition cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="text-4xl mb-3">{service.icon}</div>
              <h4 className="text-xl font-bold mb-2">{service.name}</h4>
              <p className="text-gray-600 mb-3">{service.desc}</p>
              <button className="text-red-600 font-medium hover:underline">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-96 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-4xl mb-2">{selectedService.icon}</div>
                <h3 className="text-2xl font-bold">{selectedService.name}</h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <p className="text-gray-600 mb-4">{selectedService.desc}</p>
            <h4 className="font-bold mb-2">Available Options:</h4>
            <ul className="grid grid-cols-2 gap-2">
              {selectedService.details.map((detail, idx) => (
                <li key={idx} className="flex items-center text-gray-700">
                  <span className="text-red-600 mr-2">✓</span> {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );

  const AboutPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold mb-8 text-center">
        About <span className="text-red-600">Us</span>
      </h2>
      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 mb-4">
          Tahir Cool Point has been serving the Karachi community for years with
          dedication and excellence. We specialize in repair and maintenance of
          all types of electronic appliances and cooling systems.
        </p>
        <p className="text-lg text-gray-700 mb-4">
          Our team of certified technicians brings expertise, professionalism,
          and a commitment to customer satisfaction. We understand the
          importance of your appliances in daily life and strive to provide
          quick, reliable, and affordable services.
        </p>
        <h3 className="text-2xl font-bold mt-8 mb-4">Why Choose Us?</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> Expert certified
            technicians
          </li>
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> 24/7 emergency services
          </li>
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> Genuine spare parts
          </li>
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> Affordable pricing
          </li>
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> 30-day service warranty
          </li>
          <li className="flex items-start">
            <span className="text-red-600 mr-2">✓</span> Free inspection
          </li>
        </ul>
      </div>
    </div>
  );

  const FAQsPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Frequently Asked <span className="text-red-600">Questions</span>
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg p-6"
          >
            <h3 className="font-bold text-lg mb-2 text-gray-800">{faq.q}</h3>
            <p className="text-gray-600">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);

    const handleSubmit = (e) => {
      e.preventDefault();
      alert(isLogin ? "Login successful!" : "Sign up successful!");
    };

    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">
            {isLogin ? "Login" : "Sign Up"}
          </h2>
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600"
                />
              </div>
            )}
            <div>
              <label className="block text-gray-700 mb-2">Email or Phone</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </div>
          <p className="text-center mt-4 text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-red-600 hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    );
  };

  const Footer = () => (
    <footer className="bg-gray-900 text-white py-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-2">© 2026 Tahir Cool Point. All rights reserved.</p>
        <p className="text-gray-400 text-sm">
          Professional Electronic Appliance Services
        </p>
      </div>
    </footer>
  );

  const WhatsAppButton = () => (
    <a
      href="https://wa.me/+923203036545"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition z-50"
    >
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {currentPage === "home" && <HomePage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "faqs" && <FAQsPage />}
      {currentPage === "login" && <LoginPage />}
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default TahirCoolPoint;
