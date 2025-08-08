import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Box,
  Waypoints,
  Users,
  Award,
  Target,
  TrendingUp,
  BarChart3,
  // PieChart,
} from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";


export default function ScrollAnimatedHomePage() {
  const [visibleMap, setVisibleMap] = useState<{ [key: string]: boolean }>({});

  const observerRef = useRef<IntersectionObserver | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const updatedMap: { [key: string]: boolean } = {};
        entries.forEach((entry) => {
          const id = (entry.target as HTMLElement).dataset.animateId;
          if (id) {
            updatedMap[id] = entry.isIntersecting;
          }
        });
        setVisibleMap((prev) => ({ ...prev, ...updatedMap }));
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const elementsToObserve = document.querySelectorAll("[data-animate-id]");
    elementsToObserve.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const isVisible = (id: string) => visibleMap[id];

  const services = [
    {
      title: "Project Development & Innovation",
      description:
        "Transform any vision into reality - from academic research and business solutions to personal innovations. Our expert team supports dreamers, doers, and visionaries across all fields with 95% success rate.",
      image: "/projectdevelopment.jpeg",
      icon: <Target className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    },
    {
      title: "Research Excellence & Publishing",
      description:
        "Get published in top-tier journals with our proven methodology. Whether it's academic papers or industry insights, we've achieved 95% publication success rate across all fields.",
      image: "/research.jpg",
      icon: <Award className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    },
    {
      title: "Premium Content Creation",
      description:
        "Create 100% original, plagiarism-free content that passes all detection tools. From technical documentation to compelling narratives - your integrity is our priority.",
      image: "/content creation.jpg",
      icon: <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    },
    {
      title: "Professional Presentations & Reports",
      description:
        "Transform your ideas into presentations that inspire action and reports that drive decisions. From academic defenses to boardroom pitches - make every presentation memorable.",
      image: "/reports.jpg",
      icon: <Users className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    },
  ];

  const stats = [
    {
      number: "500+",
      label: "Success Stories",
      icon: <Users className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: <Award className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "95%",
      label: "Publication Rate",
      icon: <Target className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "24/7",
      label: "Expert Support",
      icon: <TrendingUp className="w-5 h-5 md:w-6 md:h-6" />,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.7);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(80px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rotateIn {
          from {
            opacity: 0;
            transform: rotate(-10deg) scale(0.8);
          }
          to {
            opacity: 1;
            transform: rotate(0deg) scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(3deg);
          }
        }

        /* Animation Classes */
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 1s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fadeInRight 1s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.8s ease-out forwards;
        }

        .animate-bounce-in {
          animation: bounceIn 1.2s ease-out forwards;
        }

        .animate-slide-in-up {
          animation: slideInUp 1s ease-out forwards;
        }

        .animate-rotate-in {
          animation: rotateIn 1s ease-out forwards;
        }

        .animate-float {
          animation: float 2s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 1s ease-in-out infinite;
        }

        /* Delay Classes */
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }

        /* Initially hidden elements */
        .animate-on-scroll {
          opacity: 0;
        }

        /* Modern gradient backgrounds */
        .gradient-hero {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 25%, #e2f4ff 75%, #cce7ff 100%);
        }

        .gradient-bg {
          background: linear-gradient(135deg, #f8fafc 0%, #e2f4ff 50%, #cce7ff 100%);
        }

        .gradient-bg-light {
          background: linear-gradient(135deg, #f8fafc, #e2f4ff, #cce7ff);
        }

        /* Glassmorphism effects */
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border: 0.5px solid rgba(255, 255, 255, 0.3);
        }

        .glass-card-thin {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(15px);
          border: 0.1px solid rgba(255, 255, 255, 0.4);
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .hero-title {
            font-size: 2rem !important;
            line-height: 1.2 !important;
            text-align: center !important;
          }
          
          .section-title {
            font-size: 1.8rem !important;
            text-align: center !important;
          }
          
          .content-text {
            font-size: 0.8rem !important;
            text-align: center !important;
          }
          
          .floating-element {
            transform: scale(0.8);
          }
        }
      `}</style>

      <div className="flex min-h-screen flex-col overflow-hidden bg-slate-100">
        <main className="flex-1">
          {/* Modern Hero Section */}
          <section className="mx-auto relative py-4 w-full gradient-hero min-h-fit">
            <div className="px-4 sm:px-6 lg:px-8 relative z-10 items-center justify-center flex">
              <div className="max-w-8xl grid lg:grid-cols-2 gap-8 md:gap-16 min-h-fit w-full ">
                {/* Left Content */}
                <div
                  data-animate-id="hero-content"
                  className={`space-y-4 md:space-y-8 text-center lg:text-left animate-on-scroll ${
                    isVisible("hero-content") ? "animate-fade-in-left" : ""
                  }`}
                >
                  <div className="inline-flex items-center justify-center md:justify-start px-3 py-1.5 md:px-4 md:py-2 xl:px-8 2xl:py-4 bg-blue-50 rounded-full border border-blue-100">
                    <span className="text-blue-600 text-xs md:text-sm 2xl:text-xl  font-medium">
                      ✨ Your Idea Our Implementation
                    </span>
                  </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight hero-title">
                      <span className="text-slate-800">Transform Your</span>
                      <br />
                      <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        Vision Into Reality
                      </span>
                    </h1>

                  <div className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl text-slate-600 leading-relaxed max-w-4xl content-text">
                    From student projects to business innovations, from research
                    breakthroughs to personal dreams - we turn ideas into
                    success stories. Whether you're a student, professional,
                    entrepreneur, or visionary, we provide the expertise and
                    support to make your goals inevitable.
                  </div>

                  <div className="flex flex-wrap justify-center items-center lg:justify-start gap-3 md:gap-4 pt-2 md:pt-4">
                    <Button 
                    onClick={() => navigate("/projects")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 md:px-8 md:py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-sm md:text-lg">
                      Get Started{" "}
                      <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate("/about-us")}
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 md:px-8 md:py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-sm md:text-lg"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>

                {/* Right Side - Hero with Floating Elements */}
                <div
                  data-animate-id="hero-image"
                  className={`relative animate-on-scroll hidden lg:block ${
                    isVisible("hero-image")
                      ? "animate-fade-in-right animation-delay-200"
                      : ""
                  }`}
                >
                  
                  <div className="relative w-full h-fit lg:h-[500px] flex items-center justify-center">
                    {/* Central Hero Image */}
                    <div className="relative z-10 animate-float">
                      <img
                        src="/herohomebusiness.png"
                        alt="Professional team collaboration"
                        className="w-64 md:w-96 h-80 md:h-[450px] object-cover rounded-3xl"
                      />
                    </div>

                    {/* Floating Dashboard Elements */}
                    <div className="absolute top-60 -left-6 glass-card p-2 md:p-4 rounded-2xl shadow-xl animate-float z-20 floating-element hidden sm:block">
                      <div className="flex items-center space-x-2 md:space-x-3">
                        <div className="w-2 md:w-3 h-2 md:h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs md:text-sm font-semibold text-slate-700">
                          500+ Success Stories
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-32 right-12 glass-card p-2 md:p-4 rounded-2xl shadow-xl animate-float z-20 floating-element hidden sm:block">
                      <div className="flex items-center space-x-1 md:space-x-2">
                        <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                        <span className="text-xs md:text-sm font-medium text-slate-700">
                          98% Success Rate
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-8 right-12 glass-card p-2 md:p-4 rounded-2xl shadow-xl animate-float z-20 floating-element hidden sm:block">
                      <div className="flex items-center space-x-1 md:space-x-2">
                        <Target className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                        <span className="text-xs md:text-sm font-medium text-slate-700">
                          24/7 Expert Support
                        </span>
                      </div>
                    </div>

                    {/* <div className="absolute bottom-6 right-8 glass-card p-2 md:p-5 rounded-2xl shadow-xl animate-float-slow z-20 floating-element hidden sm:block">
                      <PieChart className="w-4 h-4 md:w-6 md:h-6 text-blue-600 mb-1 md:mb-2" />
                      <div className="text-base md:text-lg font-bold text-slate-800">
                        95%
                      </div>
                      <div className="text-[10px] md:text-xs text-slate-600">
                        Publication Rate
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section - Modern Design */}
          <section className="max-w-7xl w-full py-6 px-2 lg:py-10 lg:px-6 mx-auto">
            <div className="px-4 sm:px-6 py-3 rounded-2xl border border-blue-200 bg-white">
              <div
                data-animate-id="stats-title"
                className={`text-center mb-4 md:mb-8 animate-on-scroll ${
                  isVisible("stats-title") ? "animate-fade-in-up" : ""
                }`}
              >
                <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-blue-50 rounded-full border border-blue-300 mb-2 md:mb-4">
                  <span className="text-blue-600 text-xs md:text-sm font-medium">
                    📊 Discover Our Impact by the Numbers
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-2 md:mb-4section-title">
                  Proven{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Results
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 ">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    data-animate-id={`stat-${index}`}
                    className={`rounded-xl md:rounded-2xl p-2  text-center animate-on-scroll bg-blue-50 border border-blue-300 ${
                      isVisible(`stat-${index}`) ? "animate-scale-in" : ""
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center mx-auto mb-2 rounded-lg md:rounded-xl">
                      <div className="text-white">{stat.icon}</div>
                    </div>
                    <div className="text-xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1 text-center">
                      {stat.number}
                    </div>
                    <div className="text-sm md:text-base text-slate-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section - Modern Grid */}
          <section className="py-6 md:py-10">
            <div className="max-w-8xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="services-header"
                className={`text-center mb-8 md:mb-16 animate-on-scroll ${
                  isVisible("services-header") ? "animate-fade-in-up" : ""
                }`}
              >
                <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-blue-50 rounded-full border border-blue-300 mb-4 md:mb-6">
                  <span className="text-blue-600 text-xs md:text-sm font-medium">
                    🚀 Where Every Dream Finds Its Path to Success
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 md:mb-6 section-title">
                  Comprehensive{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Solutions
                  </span>
                </h2>
                <p className="text-base md:text-xl text-slate-600 max-w-4xl mx-auto content-text">
                  Whether you're a student pursuing academic excellence, a
                  professional advancing your career, an entrepreneur building
                  the next big thing, or a researcher changing the world - we
                  provide the expertise, tools, and support to make it happen.
                </p>
              </div>

              <div className="hidden lg:grid lg:grid-cols-4 gap-8">
                {services.map((service, index) => (
                  <div
                    key={index}
                    data-animate-id={`service-${index}`}
                    className={`glass-card rounded-xl md:rounded-2xl overflow-hidden animate-on-scroll hover:transform hover:scale-105 transition-all duration-300 shadow-md md:shadow-lg hover:shadow-xl ${
                      isVisible(`service-${index}`) ? "animate-scale-in" : ""
                    }`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                      <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 bg-white/20 backdrop-blur-sm p-1.5 md:p-2 rounded-lg md:rounded-xl border border-white/30">
                        {service.icon}
                      </div>
                    </div>
                    <div className="p-4 md:p-6">
                      <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1.5 md:mb-3">
                        {service.title}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* For small and medium screens - Carousel */}
              <div className="lg:hidden w-full">
                <Carousel className="w-full">
                  <CarouselContent>
                    {services.map((service, index) => (
                      <CarouselItem key={index} className="md:basis-1/2">
                        <div className="p-1">
                          <div
                            key={`service-mobile-${index}`}
                            data-animate-id={`service-mobile-${index}`}
                            className={`glass-card rounded-xl md:rounded-2xl overflow-hidden animate-on-scroll hover:transform hover:scale-105 transition-all duration-300 shadow-md md:shadow-lg hover:shadow-xl ${
                              isVisible(`service-mobile-${index}`)
                                ? "animate-scale-in"
                                : ""
                            }`}
                          >
                            <div className="aspect-[4/3] relative overflow-hidden">
                              <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                              <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 bg-white/20 backdrop-blur-sm p-1.5 md:p-2 rounded-lg md:rounded-xl border border-white/30">
                                {service.icon}
                              </div>
                            </div>
                            <div className="p-4 md:p-6">
                              <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1.5 md:mb-3">
                                {service.title}
                              </h3>
                              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                                {service.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex justify-center mt-4 gap-2">
                    <CarouselPrevious className="static transform-none mx-1" />
                    <CarouselNext className="static transform-none mx-1" />
                  </div>
                </Carousel>
              </div>
            </div>
          </section>

          {/* Success Story Section - Modern Card */}
          <section className="pb-6 md:pb-10">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl md:rounded-3xl p-4 md:p-8 lg:p-12 shadow-md md:shadow-lg">
                <div className="grid lg:grid-cols-2 gap-6 md:gap-12 items-center">
                  <div
                    data-animate-id="impact-content"
                    className={`text-center lg:text-left mb-8 md:mb-16 animate-on-scroll ${
                      isVisible("impact-content") ? "animate-slide-in-up" : ""
                    }`}
                  >
                    <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-blue-50 rounded-full border border-blue-300 mb-4 md:mb-6">
                      <span className="text-blue-600 text-xs md:text-sm font-medium">
                        🎯 Your Success Story Starts Here
                      </span>
                    </div>

                    <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-slate-800 mb-3 md:mb-6 section-title">
                      Every Individual Has{" "}
                      <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        Extraordinary Potential
                      </span>
                    </h2>

                    <p className="text-sm md:text-lg text-slate-600 mb-4 md:mb-8 leading-relaxed content-text">
                      At BSoft, we believe every individual has the potential to
                      create something extraordinary. Whether you're advancing
                      your education, building your career, launching a
                      business, or pursuing a personal passion - we provide the
                      expertise, resources, and unwavering support you need to
                      turn your vision into a success story that inspires
                      others.
                    </p>

                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div className="glass-card rounded-lg md:rounded-xl p-3 md:p-6 text-center shadow-md">
                        <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                          500+
                        </div>
                        <div className="text-xs md:text-sm text-slate-600 font-medium">
                          Success Stories
                        </div>
                      </div>
                      <div className="glass-card rounded-lg md:rounded-xl p-3 md:p-6 text-center shadow-md">
                        <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                          98%
                        </div>
                        <div className="text-xs md:text-sm text-slate-600 font-medium">
                          Success Rate
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    data-animate-id="impact-image"
                    className={`relative animate-on-scroll ${
                      isVisible("impact-image")
                        ? "animate-bounce-in animation-delay-200"
                        : ""
                    }`}
                  >
                    {/* Overlapping Card Layout - 4th Image Style */}
                    <div className="relative">
                      {/* Main large card */}
                      <div className="glass-card-thin rounded-xl md:rounded-3xl p-1 shadow-md md:shadow-lg">
                        <img
                          src="/success story.jpg"
                          alt="Success transformation workspace"
                          className="w-full h-auto object-cover rounded-lg md:rounded-2xl"
                        />
                      </div>

                      {/* Smaller overlapping card */}
                      <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 glass-card-thin rounded-xl md:rounded-2xl p-1 shadow-md md:shadow-lg">
                        <img
                          src="/projectdevelopment.jpeg"
                          alt="Project Development"
                          className="w-24 md:w-44 h-20 md:h-32 object-cover rounded-lg md:rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tools Section - Modern Dashboard Style */}
          <section className="pb-6 md:pb-10 bg-slate-50">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-50 rounded-xl md:rounded-3xl p-4 md:p-8 lg:p-12">
                <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                  <div
                    data-animate-id="tools-image"
                    className={`relative animate-on-scroll ${
                      isVisible("tools-image") ? "animate-rotate-in" : ""
                    }`}
                  >
                    {/* Overlapping Card Layout - 4th Image Style */}
                    <div className="relative">
                      {/* Main large card */}
                      <div className="glass-card-thin rounded-xl md:rounded-3xl p-1 shadow-md md:shadow-lg">
                        <img
                          src="/everything.jpg"
                          alt="Professional success tools"
                          className="w-full h-auto object-cover rounded-lg md:rounded-2xl"
                        />
                      </div>

                      {/* Smaller overlapping card */}
                      <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 glass-card-thin rounded-xl md:rounded-2xl p-1 shadow-md md:shadow-lg">
                        <img
                          src="/research.jpg"
                          alt="Research Excellence"
                          className="w-24 md:w-40 h-20 md:h-auto object-cover rounded-lg md:rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    data-animate-id="tools-content"
                    className={`animate-on-scroll ${
                      isVisible("tools-content")
                        ? "animate-fade-in-right animation-delay-400"
                        : ""
                    }`}
                  >
                    <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-green-50 rounded-full border border-green-300 mb-4 md:mb-6">
                      <span className="text-green-600 text-xs md:text-sm font-medium">
                        🛠️ Everything You Need to Succeed
                      </span>
                    </div>

                    <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-slate-800 mb-3 md:mb-6 section-title">
                      Complete{" "}
                      <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        Success Ecosystem
                      </span>
                    </h2>

                    <p className="text-sm md:text-lg text-slate-600 mb-4 md:mb-8 leading-relaxed content-text">
                      From cutting-edge technology solutions to expert
                      mentorship, from comprehensive research methodologies to
                      creative design tools - we provide the complete ecosystem
                      for success across every industry and discipline.
                    </p>

                    <div className="space-y-3 md:space-y-4">
                      <div className="flex items-center gap-3 md:gap-4 bg-blue-50 rounded-lg md:rounded-xl p-3 md:p-4">
                        <div className="bg-blue-600 p-2 md:p-3 rounded-lg md:rounded-xl">
                          <Box className="w-4 h-4 md:w-6 md:h-6 text-white" />
                        </div>
                        <span className="font-semibold text-slate-800 text-sm md:text-lg">
                          Flexible & Adaptive Solutions
                        </span>
                      </div>
                      <div className="flex items-center gap-3 md:gap-4 bg-blue-50 rounded-lg md:rounded-xl p-3 md:p-4">
                        <div className="bg-blue-600 p-2 md:p-3 rounded-lg md:rounded-xl">
                          <Waypoints className="w-4 h-4 md:w-6 md:h-6 text-white" />
                        </div>
                        <span className="font-semibold text-slate-800 text-sm md:text-lg">
                          Fully Customized Projects
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Premium Solutions Section - Dark Card */}
          <section className="pb-6 md:pb-10">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-800 rounded-xl md:rounded-3xl p-4 md:p-8 lg:p-12 shadow-md md:shadow-lg">
                <div className="grid lg:grid-cols-2 gap-6 md:gap-12 items-center">
                  <div
                    data-animate-id="pricing-content"
                    className={`animate-on-scroll ${
                      isVisible("pricing-content") ? "animate-fade-in-left" : ""
                    }`}
                  >
                    <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-white/10 rounded-full border border-white/50 mb-4 md:mb-6">
                      <span className="text-blue-300 text-xs md:text-sm font-medium text-center">
                        💎 Premium Solutions That Don't Break the Bank
                      </span>
                    </div>

                    <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-white mb-3 md:mb-6 section-title">
                      Quality Without{" "}
                      <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                        Compromise
                      </span>
                    </h2>

                    <p className="text-sm md:text-lg text-slate-300 mb-3 md:mb-6 leading-relaxed content-text">
                      We believe that access to expert guidance and
                      professional-grade solutions shouldn't be limited by
                      budget. Whether you're a student working on your thesis, a
                      startup launching your first product, or a professional
                      advancing your career, our flexible pricing ensures you
                      get the quality you deserve.
                    </p>

                    <p className="text-xs md:text-base text-slate-400 mb-4 md:mb-8">
                      From individual projects to enterprise solutions, we offer
                      transparent pricing with no hidden costs. Let us help you
                      achieve your goals without compromising on quality or your
                      financial peace of mind.
                    </p>

                    {/* <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 md:px-8 md:py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-sm md:text-lg">
                      Explore Pricing
                    </Button> */}
                  </div>

                  <div
                    data-animate-id="pricing-image"
                    className={`relative animate-on-scroll ${
                      isVisible("pricing-image") ? "animate-scale-in" : ""
                    }`}
                  >
                    {/* Overlapping Card Layout - 4th Image Style */}
                    <div className="relative">
                      {/* Main large card */}
                      <div className="glass-card-thin rounded-xl md:rounded-3xl p-1 shadow-md md:shadow-lg object-cover">
                        <img
                          src="/premium solutions.jpg"
                          alt="Affordable premium solutions"
                          className="w-full h-auto object-cover rounded-lg md:rounded-2xl"
                        />
                      </div>

                      {/* Smaller overlapping card */}
                      <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 glass-card-thin rounded-xl md:rounded-2xl p-1 shadow-md md:shadow-lg">
                        <img
                          src="/content creation.jpg"
                          alt="Content Creation"
                          className="w-24 md:w-40 h-20 md:h-auto object-cover rounded-lg md:rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      {/* WhatsApp Chat Component */}
      <WhatsAppChat />
    </>
  );
}
