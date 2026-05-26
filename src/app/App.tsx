import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Wrench,
  Truck,
  Car,
  Settings,
  CheckCircle,
  Star,
  Menu,
  X,
  ChevronRight,
  Building2,
  ThumbsUp,
  ArrowRight,
  Plus,
  Minus,
  Home,
  Info,
  Layers,
  FileText,
  PhoneCall,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1651084296894-105edab05b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwZ2xhc3MlMjByZXBhaXIlMjB3aW5kc2hpZWxkJTIwbWVjaGFuaWN8ZW58MXx8fHwxNzc5NzY4OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const CRACKED_IMG =
  "https://images.unsplash.com/photo-1441804238730-210ce1c2cc00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFja2VkJTIwd2luZHNoaWVsZCUyMGJyb2tlbiUyMGNhciUyMHdpbmRvd3xlbnwxfHx8fDE3Nzk3Njg5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const INSTALL_IMG =
  "https://images.unsplash.com/photo-1708805282706-f44730b7e527?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aW5kb3clMjB0aW50aW5nJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc3OTc2OTAwM3ww&ixlib=rb-4.1.0&q=80&w=1080";

const SERVICES = [
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Insurance Claim",
    desc: "Ask Arnold Glass USA how we can help you with your deductible. We save you the headache and step you through the insurance claims process.",
  },
  {
    icon: <Wrench className="w-10 h-10" />,
    title: "Windshield Repair",
    desc: "If the crack is small we can fix it. We offer the most advanced windshield repair system in the industry. Please call us today.",
  },
  {
    icon: <Car className="w-10 h-10" />,
    title: "Auto Glass Replacement",
    desc: "Arnold Glass USA has specialized in auto glass and windshield replacement for over 10 years. Bringing the best glass facility.",
  },
  {
    icon: <Truck className="w-10 h-10" />,
    title: "Mobile Service",
    desc: "Whether you're at home or work Arnold Glass USA can repair or replace your windshield. We offer Mobile Service in Louisville and ST Louis.",
  },
  {
    icon: <Settings className="w-10 h-10" />,
    title: "ADAS Calibration",
    desc: "ADAS operate, among other things, using a camera located on the windshield. It's important to have your camera recalibrated.",
  },
  {
    icon: <Building2 className="w-10 h-10" />,
    title: "Commercial Auto Glass",
    desc: "Arnold Glass USA provides auto glass replacement services for commercial vehicles. Call us to get a quick quote.",
  },
];

const BRANDS = [
  "Toyota",
  "Ford",
  "Chevrolet",
  "Honda",
  "Nissan",
  "Jeep",
  "Subaru",
  "Ram",
  "GMC",
  "Hyundai",
  "Kia",
  "Lexus",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Volkswagen",
];

const REVIEWS = [
  {
    name: "Sullivan Sayles",
    time: "2 months ago",
    text: "Great experience from start to finish! My mom needed her driver side front window replaced, and they made the process so easy. The glass actually came in earlier...",
  },
  {
    name: "Tania Joiner",
    time: "3 months ago",
    text: "I highly recommend this place. Busted window and they fixed it the next morning so quickly! We were in and out and I'm grateful for their business and courtesy...",
  },
  {
    name: "Darrin Lasley",
    time: "4 months ago",
    text: "Great experience from call to doing a great job replacing my window. Fast and professional. Definitely will be my place for car window replacement.",
  },
];

const FAQS = [
  "I have a minor crack in my windshield. Should I repair my windshield now?",
  "If I make a claim, how will it impact my premium?",
  "What is the cost of repairing a windshield chip at your premises?",
  "I am not able to figure out if my car windshield needs repair or replacement. What should I do?",
  "How much time does windshield repair take?",
];

const NAV_ITEMS = [
  { icon: <Home size={18} />, label: "Home" },
  { icon: <Info size={18} />, label: "About Us" },
  { icon: <Layers size={18} />, label: "Services" },
  { icon: <FileText size={18} />, label: "Insurance" },
  { icon: <PhoneCall size={18} />, label: "Contact" },
];

const SIDEBAR_WIDTH = "w-72";

function Sidebar({
  open,
  onClose,
  activeNav,
  setActiveNav,
}: {
  open: boolean;
  onClose: () => void;
  activeNav: number;
  setActiveNav: (i: number) => void;
}) {
  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-blue-950/80 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-[100dvh] shrink-0 ${SIDEBAR_WIDTH} bg-[#0A192F] flex flex-col z-50 lg:z-0 shadow-2xl lg:shadow-none transition-transform duration-300 ease-in-out border-r border-blue-900/50
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo Area */}
        <div className="px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black italic tracking-tighter text-white leading-none">
              <span className="text-yellow-400">ARNOLD</span>
              <br />
              AUTO GLASS{" "}
              <span className="text-yellow-400 text-lg">
                USA
              </span>
            </h1>
          </div>
          {/* Close button (mobile) */}
          <button
            onClick={onClose}
            className="lg:hidden text-blue-400 hover:text-white p-2 rounded-full hover:bg-blue-800/50 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="space-y-1.5">
            {NAV_ITEMS.map((item, i) => {
              const isActive = activeNav === i;
              return (
                <button
                  key={i}
                  onClick={() => {
                    setActiveNav(i);
                    onClose();
                  }}
                  className={`w-full group flex items-center gap-4 px-4 py-1.5 rounded-xl transition-all duration-300 relative overflow-hidden
                    ${
                      isActive
                        ? "bg-yellow-400 shadow-lg shadow-yellow-400/20 text-blue-950"
                        : "text-blue-200 hover:bg-blue-900/40 hover:text-white"
                    }`}
                >
                  <span
                    className={`relative z-10 transition-transform duration-300 ${isActive ? "scale-110 text-blue-950" : "text-blue-400 group-hover:text-yellow-400 group-hover:scale-110"}`}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`relative z-10 font-bold tracking-wide ${isActive ? "" : ""}`}
                  >
                    {item.label}
                  </span>

                  {isActive && (
                    <ChevronRight
                      size={18}
                      className="ml-auto relative z-10 opacity-70"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Contact Card inside Sidebar */}
          <div className="mt-8 mx-2 bg-blue-900/20 border border-blue-800/50 rounded-2xl p-5 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-800/20 rounded-full blur-2xl group-hover:bg-yellow-400/10 transition-colors duration-500"></div>
            <h4 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-4">
              Need Help Now?
            </h4>
            <div className="space-y-4 relative z-10">
              <a
                href="tel:5023892774"
                className="flex items-center gap-3 text-white hover:text-yellow-400 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-800/50 flex items-center justify-center">
                  <Phone
                    size={14}
                    className="text-yellow-400"
                  />
                </div>
                <span className="font-bold text-sm">
                  502-299-2774
                </span>
              </a>
              <a
                href="mailto:info@arnoldglassusa.com"
                className="flex items-center gap-3 text-white hover:text-yellow-400 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-800/50 flex items-center justify-center">
                  <Mail size={14} className="text-yellow-400" />
                </div>
                <span className="font-bold text-sm truncate">
                  info@arnoldglassusa.com
                </span>
              </a>
              <div className="flex items-center gap-3 text-white">
                <div className="w-8 h-8 rounded-full bg-blue-800/50 flex items-center justify-center">
                  <Clock
                    size={14}
                    className="text-yellow-400"
                  />
                </div>
                <span className="font-medium text-sm text-blue-200">
                  Mon-Fri: 8am-5pm
                </span>
              </div>
            </div>
          </div>
        </nav>

        {/* Bottom CTA Area */}
        <div className="p-6 border-t border-blue-900/50 bg-[#061020]">
          <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black py-4 px-4 rounded-xl shadow-[0_0_15px_rgba(250,204,21,0.2)] transition-all hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(250,204,21,0.4)] flex items-center justify-center gap-2 group">
            <span>GET A QUOTE</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </aside>
    </>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        {/* Mobile Top Bar */}
        <div className="lg:hidden flex items-center justify-between px-6 py-4 bg-[#0A192F] sticky top-0 z-30 shadow-lg border-b border-blue-900/50">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-white p-2 -ml-2 hover:bg-blue-800/50 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-black italic text-white tracking-tight">
            <span className="text-yellow-400">ARNOLD</span> AUTO
            GLASS
          </h1>
          <a
            href="tel:5023892774"
            className="text-blue-950 bg-yellow-400 p-2 rounded-full shadow-lg shadow-yellow-400/20"
          >
            <Phone size={18} />
          </a>
        </div>

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="bg-blue-950 py-16 lg:py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900 rounded-l-full opacity-20 translate-x-1/3 -translate-y-1/4 blur-3xl"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
                  <div className="inline-block bg-blue-900/50 border border-blue-800 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
                    100% FREE MOBILE SERVICE
                  </div>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1]">
                    Auto Glass <br />
                    <span className="text-yellow-400">
                      Replacement &
                    </span>{" "}
                    <br />
                    Windshield Repair
                  </h2>
                  <p className="text-lg sm:text-xl text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    Arnold Glass USA Specializes in auto glass
                    and windshield replacement and chip repairs.
                    We have been providing service in Louisville
                    and surrounding areas, bringing the best
                    glass facility by continuing to be the
                    number 1 choice of customers.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                    <div className="flex items-center gap-2 text-white font-medium bg-blue-900/40 p-2 pr-6 rounded-full border border-blue-800">
                      <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                        <Phone
                          className="text-blue-950"
                          size={20}
                        />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-blue-200 uppercase tracking-widest font-bold">
                          Call for an estimate
                        </p>
                        <p className="text-xl text-yellow-400">
                          502-299-2774
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-1/2 relative">
                  <div className="absolute -inset-4 bg-yellow-400 rounded-2xl rotate-3 opacity-20"></div>
                  <div className="absolute -inset-4 bg-blue-500 rounded-2xl -rotate-3 opacity-20"></div>
                  <img
                    src={HERO_IMG}
                    alt="Mechanic replacing windshield"
                    className="relative rounded-2xl shadow-2xl w-full h-[400px] lg:h-[550px] object-cover border-4 border-white"
                  />

                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 border-l-4 border-yellow-400 hidden sm:flex">
                    <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center">
                      <Star className="text-yellow-400 fill-yellow-400 w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-blue-950">
                        4.9/5
                      </p>
                      <p className="text-sm text-slate-500 font-medium">
                        Based on 398+ Reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-24 bg-white relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                  What We Do
                </h3>
                <h2 className="text-4xl font-black text-blue-950 mb-6">
                  Premium Auto Glass Services
                </h2>
                <div className="w-24 h-1.5 bg-yellow-400 mx-auto rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((service, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-yellow-400 hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                  >
                    <div className="w-16 h-16 rounded-xl bg-blue-950 text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-yellow-400 group-hover:text-blue-950 transition-all duration-300 shadow-md">
                      {service.icon}
                    </div>
                    <h4 className="text-2xl font-bold text-blue-950 mb-4">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                      {service.desc}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center font-bold text-blue-600 group-hover:text-blue-800"
                    >
                      Learn More{" "}
                      <ChevronRight
                        size={18}
                        className="ml-1 group-hover:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Info Split Section (Why Choose Us / Guarantee) */}
          <section className="py-24 bg-blue-950 text-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2 order-2 lg:order-1 relative">
                  <div className="grid grid-cols-2 gap-4">
                    <img
                      src={CRACKED_IMG}
                      alt="Cracked Windshield"
                      className="rounded-xl h-64 w-full object-cover shadow-lg"
                    />
                    <img
                      src={INSTALL_IMG}
                      alt="Window installation"
                      className="rounded-xl h-64 w-full object-cover shadow-lg mt-8"
                    />
                  </div>
                  {/* Decorative element */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center border-8 border-blue-950 z-10">
                    <Shield className="text-blue-950 w-10 h-10" />
                  </div>
                </div>

                <div className="w-full lg:w-1/2 order-1 lg:order-2 space-y-8">
                  <div>
                    <h3 className="text-yellow-400 font-bold tracking-widest uppercase mb-2">
                      Our Guarantee
                    </h3>
                    <h2 className="text-4xl font-black mb-6">
                      Why Choose Arnold Auto Glass?
                    </h2>
                    <p className="text-blue-100 text-lg leading-relaxed mb-8">
                      We deal with all insurance companies and
                      use only top quality tested materials.
                      Your safety is our priority, which is why
                      we offer a lifetime warranty against leaks
                      or air noises.
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Certified Technicians",
                      "Same Day Repair",
                      "100% Free Mobile Services",
                      "Lifetime Warranty",
                      "We Handle Insurance",
                      "Top Quality Materials",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 bg-blue-900/50 p-3 rounded-lg border border-blue-800"
                      >
                        <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                        <span className="font-medium text-blue-50">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button className="bg-white text-blue-950 hover:bg-slate-100 font-black px-8 py-4 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
                    View Service Details
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 4 Steps Timeline */}
          <section className="py-24 bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-black text-blue-950 mb-4">
                  4 Simple Steps to Safety
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Getting your auto glass repaired or replaced
                  doesn't have to be a hassle. Follow our simple
                  process.
                </p>
              </div>

              <div className="relative">
                {/* Connecting line (Desktop only) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-blue-200 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                  {[
                    {
                      icon: <Phone />,
                      title: "Contact Us",
                      desc: "Call or email us for a free quote. We carry parts for all makes & models.",
                    },
                    {
                      icon: <Mail />,
                      title: "Get Quoted",
                      desc: "We deal directly with suppliers to provide the best prices and OEM glass.",
                    },
                    {
                      icon: <Wrench />,
                      title: "Replacement",
                      desc: "We provide and install original manufacturer quality or better auto glass.",
                    },
                    {
                      icon: <ThumbsUp />,
                      title: "Feedback",
                      desc: "Let us know how we did so we can continue to improve our experience.",
                    },
                  ].map((step, idx) => (
                    <div
                      key={idx}
                      className="relative flex flex-col items-center text-center"
                    >
                      <div className="w-24 h-24 bg-white border-4 border-yellow-400 rounded-full flex items-center justify-center text-blue-950 mb-6 shadow-xl relative group">
                        <div className="absolute inset-0 rounded-full bg-yellow-400 scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
                        <div className="group-hover:text-white transition-colors duration-300">
                          {React.cloneElement(
                            step.icon as React.ReactElement,
                            { size: 36 },
                          )}
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-950 text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                          {idx + 1}
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-blue-950 mb-3">
                        {step.title}
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Brands Ticker (Static Version) */}
          <section className="py-12 bg-white border-y border-slate-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <h4 className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
                Trusted by Drivers of All Major Brands
              </h4>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                {BRANDS.map((brand, i) => (
                  <span
                    key={i}
                    className="text-lg font-black text-slate-300 uppercase tracking-wider hover:text-blue-900 transition-colors cursor-default"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 bg-blue-50 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                  <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                    Customer Reviews
                  </h3>
                  <h2 className="text-4xl font-black text-blue-950">
                    What Our Clients Say
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-blue-950">
                    4.9/5
                  </span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-slate-500 ml-2 font-medium">
                    on Google
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((review, i) => (
                  <div
                    key={i}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-slate-700 italic mb-8 leading-relaxed">
                      "{review.text}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center font-bold text-xl">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h5 className="font-bold text-blue-950">
                          {review.name}
                        </h5>
                        <p className="text-sm text-slate-500">
                          {review.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row gap-16">
                <div className="w-full lg:w-1/3">
                  <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">
                    Common Questions
                  </h3>
                  <h2 className="text-4xl font-black text-blue-950 mb-6">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    Many people tend to drive with a damaged
                    windshield just to save a few bucks or due
                    to lack of time. But, are the money or time
                    more important than your safety?
                  </p>
                  <div className="bg-blue-950 rounded-xl p-8 text-white">
                    <h4 className="text-xl font-bold mb-2">
                      Still have questions?
                    </h4>
                    <p className="text-blue-200 mb-6">
                      Can't find the answer you're looking for?
                      Please chat to our friendly team.
                    </p>
                    <button className="bg-yellow-400 text-blue-950 font-bold px-6 py-3 rounded-md w-full hover:bg-yellow-500 transition-colors">
                      Contact Support
                    </button>
                  </div>
                </div>

                <div className="w-full lg:w-2/3 space-y-4">
                  {FAQS.map((faq, i) => (
                    <div
                      key={i}
                      className={`border rounded-xl transition-all ${openFaq === i ? "border-blue-950 shadow-md bg-white" : "border-slate-200 bg-slate-50 hover:border-blue-300"}`}
                    >
                      <button
                        onClick={() =>
                          setOpenFaq(openFaq === i ? null : i)
                        }
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <span
                          className={`font-bold text-lg pr-4 ${openFaq === i ? "text-blue-950" : "text-slate-700"}`}
                        >
                          {faq}
                        </span>
                        <span
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === i ? "bg-blue-950 text-white" : "bg-white text-blue-900 border border-slate-200"}`}
                        >
                          {openFaq === i ? (
                            <Minus size={16} />
                          ) : (
                            <Plus size={16} />
                          )}
                        </span>
                      </button>
                      {openFaq === i && (
                        <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed">
                          This is a placeholder answer for the
                          frequently asked question. Our
                          certified technicians can evaluate
                          your specific situation and provide
                          the best recommendation. Please
                          contact us for more details!
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-blue-950 pt-20 pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-blue-900 pb-16">
              {/* Brand Col */}
              <div className="lg:col-span-1">
                <h1 className="text-3xl font-black italic tracking-tight text-white mb-6">
                  <span className="text-yellow-400">
                    Arnold
                  </span>{" "}
                  Auto Glass
                </h1>
                <p className="text-blue-200 leading-relaxed mb-6">
                  Your trusted partner for professional auto
                  glass repair and replacement in Louisville,
                  KY.
                </p>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-blue-950 transition-colors cursor-pointer">
                    <span className="font-bold text-sm">
                      FB
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-blue-950 transition-colors cursor-pointer">
                    <span className="font-bold text-sm">
                      IG
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                  <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                  Quick Links
                </h4>
                <ul className="space-y-3 text-blue-200">
                  {[
                    "Home",
                    "About Us",
                    "Insurance Claim",
                    "Contact",
                    "Privacy Policy",
                  ].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                      >
                        <ChevronRight size={14} /> {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                  <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                  Our Services
                </h4>
                <ul className="space-y-3 text-blue-200">
                  {[
                    "Windshield Repair",
                    "Auto Glass Replacement",
                    "Mobile Service",
                    "ADAS Calibration",
                    "Commercial Glass",
                  ].map((svc) => (
                    <li key={svc}>
                      <a
                        href="#"
                        className="hover:text-yellow-400 transition-colors flex items-center gap-2"
                      >
                        <ChevronRight size={14} /> {svc}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                  <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>{" "}
                  Contact Info
                </h4>
                <ul className="space-y-6 text-blue-200">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">
                        Location
                      </p>
                      <p className="text-sm">
                        9260 STORAGE WAY, LOUISVILLE, KY, 40291.
                        Louisville, KY
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">
                        Phone
                      </p>
                      <p className="text-sm">502-299-2774</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center flex-shrink-0 text-yellow-400">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">
                        Email
                      </p>
                      <p className="text-sm">
                        info@arnoldglassusa.com
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white text-sm">
              <p>
                Copyright © 2008-2026 All Rights Reserved by
                Arnold Auto Glass.
              </p>
              <a
                href="https://crexed.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition-colors leading-none m-0"
              >
                <p>Designed By Crexed</p>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}