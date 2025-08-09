import { useEffect, useState, useRef } from 'react';
import { Button } from "@/components/ui/button"
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { ArrowRight, Users, Award, Target, TrendingUp, Box, BarChart3, PieChart, Zap, Star, Rocket, Globe } from "lucide-react"
import { useNavigate } from 'react-router-dom';

export default function ServicesPage() {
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
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const elementsToObserve = document.querySelectorAll('[data-animate-id]');
    elementsToObserve.forEach(el => {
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
            transform: translateY(-20px);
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

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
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
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }

        /* Delay Classes */
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }

        /* Initially hidden elements */
        .animate-on-scroll {
          opacity: 0;
        }

        /* Modern gradient backgrounds */
        .gradient-bg {
          background: linear-gradient(135deg, #f8fafc 0%, #e2f4ff 50%, #cce7ff 100%);
        }

        .gradient-hero {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 25%, #e2f4ff 75%, #cce7ff 100%);
        }

        .gradient-services {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 25%, #bae6fd 75%, #7dd3fc 100%);
        }

        /* Glassmorphism effects */
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .glass-service-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        /* Service card hover effects */
        .service-card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .service-card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        /* Feature icon backgrounds */
        .feature-icon-blue {
          background: linear-gradient(145deg, #dbeafe, #bfdbfe);
        }

        .feature-icon-green {
          background: linear-gradient(145deg, #dcfce7, #bbf7d0);
        }

        .feature-icon-purple {
          background: linear-gradient(145deg, #f3e8ff, #e9d5ff);
        }

        .feature-icon-yellow {
          background: linear-gradient(145deg, #fef3c7, #fde68a);
        }

        .feature-icon-pink {
          background: linear-gradient(145deg, #fce7f3, #fbcfe8);
        }

        .feature-icon-orange {
          background: linear-gradient(145deg, #fed7aa, #fdba74);
        }
      `}</style>

      <div className="flex min-h-screen flex-col overflow-hidden">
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
                    <span className="text-blue-600 text-xs md:text-sm 2xl:text-xl  font-medium">🚀 Solutions for Every Dream</span>
                  </div>
                  
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight hero-title">
                    <span className="text-slate-800">Transform Your Vision Into</span><br />
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Extraordinary Results</span>
                  </h1>
                  
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl text-slate-600 leading-relaxed max-w-4xl content-text">
                    Whether you're advancing your education, growing your business, or pursuing innovation - our comprehensive services ensure success across every field and industry.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button 
                    onClick={() => navigate('/contact#contact-form')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg"
                    >
                      Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    {/* <Button 
                      variant="outline" 
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Get Started
                    </Button> */}
                  </div>
                </div>

                {/* Right Side - Hero with Floating Elements */}
                <div
                  data-animate-id="hero-image"
                  className={`relative animate-on-scroll hidden lg:block ${isVisible('hero-image') ? 'animate-fade-in-right animation-delay-200' : ''}`}
                >
                  <div className="relative w-full h-[600px] flex items-center justify-center">
                    {/* Central Hero Image */}
                    <div className="relative z-10">
                      <img
                        src="/choose1.png"
                        alt="BSoft Services Excellence"
                        className="w-[325px] h-[615px] object-cover hidden md:block"
                      />
                    </div>

                    {/* Floating Dashboard Elements */}
                    <div className="absolute top-12 left-8 glass-card p-4 rounded-2xl shadow-xl animate-float z-20 hidden md:block">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-semibold text-slate-700">All Industries Covered</span>
                      </div>
                    </div>

                    <div className="absolute top-40 right-24 glass-card p-6 rounded-2xl shadow-xl animate-float-slow z-20 hidden md:block">
                      <div className="text-center">
                        <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-slate-800">100+</div>
                        <div className="text-xs text-slate-600">Service Types</div>
                      </div>
                    </div>

                    <div className="absolute bottom-16 left-12 glass-card p-4 rounded-2xl shadow-xl animate-float z-20 hidden md:block">
                      <div className="flex items-center space-x-2">
                        <Rocket className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-slate-700">Custom Solutions</span>
                      </div>
                    </div>

                    <div className="absolute bottom-32 right-8 glass-card p-5 rounded-2xl shadow-xl animate-float-slow z-20 hidden md:block">
                      <Globe className="w-6 h-6 text-blue-600 mb-2" />
                      <div className="text-lg font-bold text-slate-800">24/7</div>
                      <div className="text-xs text-slate-600">Expert Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Services Section - Modern Cards */}
          <section className="py-10 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="services-header"
                className={`text-center mb-10 animate-on-scroll  ${isVisible('services-header') ? 'animate-fade-in-up' : ''}`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">🎯 Comprehensive Solutions</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Solutions for <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Every Industry</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  From students to CEOs, from startups to enterprises - we deliver tailored solutions that drive success across every field and aspiration.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Service 1 */}
                <div
                  data-animate-id="service-1"
                  className={`glass-service-card rounded-3xl overflow-hidden shadow-xl service-card-hover animate-on-scroll ${isVisible('service-1') ? 'animate-scale-in' : ''}`}
                  style={{ animationDelay: '0.2s' }}
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src="/complete projects.jpg"
                      alt="Project Development"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-600 p-3 rounded-xl mr-4">
                        <Box className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800">Complete Project Solutions</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Transform any idea into reality. Whether it's academic research, business solutions, or product development - our expert team provides end-to-end support across all fields.
                    </p>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-blue-700 text-sm font-semibold">✨ From concept to completion, every project matters</p>
                    </div>
                  </div>
                </div>

                {/* Service 2 */}
                <div
                  data-animate-id="service-2"
                  className={`glass-service-card rounded-3xl overflow-hidden shadow-xl service-card-hover animate-on-scroll ${isVisible('service-2') ? 'animate-scale-in' : ''}`}
                  style={{ animationDelay: '0.4s' }}
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src="/publishing.jpg"
                      alt="Research & Analysis"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-600 p-3 rounded-xl mr-4">
                        <BarChart3 className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800">Research & Intelligence</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Uncover insights that drive success. From market research to academic studies, we turn information into actionable intelligence for breakthrough discoveries.
                    </p>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-blue-700 text-sm font-semibold">📊 Data-driven decisions, innovative outcomes</p>
                    </div>
                  </div>
                </div>

                {/* Service 3 */}
                <div
                  data-animate-id="service-3"
                  className={`glass-service-card rounded-3xl overflow-hidden shadow-xl service-card-hover animate-on-scroll ${isVisible('service-3') ? 'animate-scale-in' : ''}`}
                  style={{ animationDelay: '0.6s' }}
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src="/content creation.jpg"
                      alt="Content & Communication"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-600 p-3 rounded-xl mr-4">
                        <PieChart className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800">Content That Converts</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Create compelling content that captures attention and drives results. From technical documentation to business proposals - every word works toward success.
                    </p>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-blue-700 text-sm font-semibold">✍️ Words that inspire action and achievement</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section - Modern Dashboard Style */}
          <section className="py-10 gradient-services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="features-header"
                className={`text-center mb-16 animate-on-scroll ${isVisible('features-header') ? 'animate-fade-in-up' : ''}`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-white/80 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">⚡ What We Offer</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Everything You Need to <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Succeed</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  Our comprehensive platform is equipped with everything you need to transform your ideas into reality, regardless of your field or industry.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div
                  data-animate-id="feature-1"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-1') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.1s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/customized-projects-icon.png" alt="Project Development" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Project Development & Innovation</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    Every project is unique. Our customized approach ensures solutions designed specifically for your success, whether you're a student or business leader.
                  </p>
                </div>

                {/* Feature 2 */}
                <div
                  data-animate-id="feature-2"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-2') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.2s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/paper-publishing-icon.png" alt="Paper Publishing" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Paper Publishing & Recognition</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    From academic journals to industry publications - we help you share your expertise with the world and build your professional reputation.
                  </p>
                </div>

                {/* Feature 3 */}
                <div
                  data-animate-id="feature-3"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-3') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.3s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/homework-help-icon.png" alt="Expert Guidance" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Expert Guidance</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    Success doesn't wait for business hours. Our experts are available around the clock for technical challenges and immediate consultation.
                  </p>
                </div>

                {/* Feature 4 */}
                <div
                  data-animate-id="feature-4"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-4') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.4s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/technical-assistance-icon.png" alt="Technical Assistance" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Technical Assistance</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    Multidisciplinary expertise across sectors, ensuring you get specialized knowledge for your specific field and requirements.
                  </p>
                </div>

                {/* Feature 5 */}
                <div
                  data-animate-id="feature-5"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-5') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.5s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/reports-presentations-icon.png" alt="Presentations & Reports" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Presentations & Reports</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    Strategic support and practical tools for career advancement, business growth, and professional transitions.
                  </p>
                </div>

                {/* Feature 6 */}
                <div
                  data-animate-id="feature-6"
                  className={`glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 animate-on-scroll ${isVisible('feature-6') ? 'animate-bounce-in' : ''}`}
                  style={{ animationDelay: '0.6s' }}
                >
                  <div className="feature-icon-blue w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <img src="/content-moderation-icon.png" alt="Content Writing" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Content Writing</h3>
                  <p className="text-slate-600 text-center leading-relaxed">
                    Stay ahead with cutting-edge research, innovative methodologies, and forward-thinking strategies that position you as a leader.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Trust Signals Section - Modern Dashboard Style */}
          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div
                  data-animate-id="trust-image"
                  className={`relative animate-on-scroll ${isVisible('trust-image') ? 'animate-rotate-in' : ''}`}
                >
                  {/* Dashboard-style Layout */}
                  <div className="relative">
                    <div className="glass-card rounded-3xl p-8 shadow-2xl">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-2">
                          <img
                            src="/choose.jpg"
                            alt="Trust & Excellence"
                            className="w-full h-48 object-cover rounded-2xl"
                          />
                        </div>
                        <div className="bg-blue-50 rounded-xl p-4 text-center">
                          <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <div className="text-lg font-bold text-slate-800">500+</div>
                          <div className="text-xs text-slate-600">Happy Clients</div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-4 text-center">
                          <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <div className="text-lg font-bold text-slate-800">98%</div>
                          <div className="text-xs text-slate-600">Success Rate</div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Analytics Card */}
                    <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 shadow-xl animate-float-slow">
                      <Star className="w-6 h-6 text-yellow-500 mb-2" />
                      <div className="text-sm font-semibold text-slate-700">5-Star Excellence</div>
                    </div>
                  </div>
                </div>

                <div
                  data-animate-id="trust-content"
                  className={`animate-on-scroll ${isVisible('trust-content') ? 'animate-fade-in-right animation-delay-400' : ''}`}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full border border-green-100 mb-6">
                    <span className="text-green-600 text-sm font-medium">🌟 Trusted Excellence</span>
                  </div>
                  
                  <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                    Why Choose <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">BSoft?</span>
                  </h2>
                  
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    At BSoft, we believe every vision deserves expert support. Whether you're advancing your education, growing your business, or pursuing innovation - we create the environment where your expertise flourishes.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">Trusted Across 50+ Industries</span>
                    </div>
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">From Students to C-Suite Executives</span>
                    </div>
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">Guaranteed Results & Excellence</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-10 gradient-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="cta-section"
                className={`text-center animate-on-scroll ${isVisible('cta-section') ? 'animate-fade-in-up' : ''}`}
              >
                <div className="glass-card rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto">
                  <div className="inline-flex items-center px-6 py-3 bg-blue-50 rounded-full border border-blue-100 mb-8">
                    <span className="text-blue-600 text-sm font-medium">🚀 Ready to Transform Your Vision?</span>
                  </div>
                  
                  <h3 className="text-4xl font-bold text-slate-800 mb-6">Your Success Story Starts Here</h3>
                  
                  <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                    Join hundreds of successful individuals who've transformed their visions into reality with our expert guidance. Every project becomes a catalyst for greater achievements.
                  </p>
                  
                  {/* <div className="flex flex-wrap justify-center gap-4">
                    <Button 
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg"
                    >
                      Start Your Project <Rocket className="ml-2 h-5 w-5" />
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Learn More
                    </Button>
                  </div> */}
                  
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-blue-100">
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">500+</div>
                      <div className="text-slate-600 font-medium">Success Stories</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">50+</div>
                      <div className="text-slate-600 font-medium">Industries Served</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">24/7</div>
                      <div className="text-slate-600 font-medium">Expert Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
         {/* WhatsApp Chat Component */}
            <WhatsAppChat />
      </div>
    </>
  )
}