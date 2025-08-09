import { useState, useEffect, useRef } from 'react';
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Award, Target, TrendingUp, BarChart3, Zap, Globe, Rocket, Star, Code, Layers, Brain, Shield, Cloud, Smartphone } from "lucide-react";
import ProjectsPopup from '../components/ui/ProjectsPopup';
import aiml from "../assets/ai-ml.png";
import deeplearning from "../assets/deeplearning.png";
import fullstack from "../assets/fullstackdev.png";
import cloud from "../assets/cloud.png";
import cybersecurity from "../assets/cybersecurity.png";
import appdevelopment from "../assets/appdevelopment.png";
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

// Types for better type safety
interface Domain {
  title: string;
  domain: string;
  description: string;
  image: string;
  services: string[];
  universalImpact: string;
  successStories: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  gradient: string;
}

export default function ProjectPage() {
  const [visibleMap, setVisibleMap] = useState<{ [key: string]: boolean }>({});
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('');
  const location = useLocation();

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

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);


  const isVisible = (id: string) => visibleMap[id];

  // Popup handlers
  const handleViewProjects = (domainName: string) => {
    setSelectedDomain(domainName);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedDomain('');
  };

  // Enhanced domains array with modern styling
  const domains: Domain[] = [
    {
      title: "AI / ML - Data Science",
      domain: "AI/ML",
      description: "Transform data into competitive advantages with cutting-edge machine learning solutions.",
      image: aiml,
      services: ["Predictive Analytics", "Computer Vision", "NLP", "Pattern Recognition"],
      universalImpact: "150+ AI projects • Healthcare to Finance • Research to Retail",
      successStories: [
        "Healthcare: Diagnostic accuracy improvements",
        "Business: Predictive analytics for growth"
      ],
      icon: Brain,
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Deep Learning",
      domain: "Deep Learning",
      description: "Push the boundaries with neural networks that learn, adapt, and innovate.",
      image: deeplearning,
      services: ["Neural Networks", "CNN/RNN", "Model Training", "AI Optimization"],
      universalImpact: "Advanced neural architectures • Cross-industry breakthroughs",
      successStories: [
        "Medical: Disease detection and diagnosis",
        "Automotive: Self-driving technologies"
      ],
      icon: Layers,
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Full Stack Development",
      domain: "Full Stack",
      description: "Build comprehensive web applications that scale with your vision.",
      image: fullstack,
      services: ["MERN/MEAN Stack", "API Development", "Database Design", "UI/UX"],
      universalImpact: "End-to-end digital solutions • Scalable for any industry",
      successStories: [
        "Education: Learning management systems",
        "Healthcare: Patient management platforms"
      ],
      icon: Code,
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Cloud Projects",
      domain: "Cloud",
      description: "Scale your innovations with cloud-native solutions that grow with your ambitions.",
      image: cloud,
      services: ["AWS/Azure", "Microservices", "DevOps", "Scalable Architecture"],
      universalImpact: "Multi-cloud mastery • Scalable architectures",
      successStories: [
        "Startups: Cost-effective scaling",
        "Enterprise: Global deployment"
      ],
      icon: Cloud,
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      title: "Cyber Security",
      domain: "Cybersecurity",
      description: "Protect what matters most with comprehensive security solutions.",
      image: cybersecurity,
      services: ["Penetration Testing", "Security Audits", "Encryption", "Compliance"],
      universalImpact: "Zero-breach track record • Compliance across industries",
      successStories: [
        "Healthcare: Patient data security",
        "Finance: Transaction protection"
      ],
      icon: Shield,
      gradient: "from-red-500 to-orange-600"
    },
    {
      title: "App Development",
      domain: "App Development",
      description: "Create applications that make a real difference in people's lives.",
      image: appdevelopment,
      services: ["Mobile Apps", "Web Apps", "Cross-platform", "PWA"],
      universalImpact: "Cross-platform reach • User-centric design",
      successStories: [
        "Education: Interactive learning apps",
        "Health: Wellness and monitoring tools"
      ],
      icon: Smartphone,
      gradient: "from-indigo-500 to-purple-600"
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

        .gradient-projects {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 25%, #bae6fd 75%, #7dd3fc 100%);
        }

        /* Glassmorphism effects */
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .glass-project-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        /* Project card hover effects */
        .project-card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-card-hover:hover {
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
                    <span className="text-blue-600 text-xs md:text-sm 2xl:text-xl  font-medium">🚀 Innovation Without Boundaries</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight hero-title">
                    Transform Ideas Into<br />
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Revolutionary Projects</span>
                  </h1>

                  <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl text-slate-600 leading-relaxed max-w-4xl content-text">
                    Explore our portfolio of transformative projects that have advanced careers, launched businesses, published groundbreaking research, and turned individual visions into industry-changing realities.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button
                      onClick={() => navigate('/projects#domains')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg"
                    >
                      Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    {/* <Button
                      variant="outline"
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Start Your Project
                    </Button> */}
                  </div>
                </div>

                {/* Right Side - Hero with Image */}
                <div
                  data-animate-id="hero-image"
                  className={`relative animate-on-scroll hidden lg:block ${isVisible('hero-image') ? 'animate-fade-in-right animation-delay-200' : ''}`}
                >
                  <div className="relative w-full h-[600px] flex items-center justify-center">
                    {/* Central Hero Image */}
                    <div className="relative z-10">
                      <img
                        src="/choose.png"
                        alt="Project Innovation Excellence"
                        className="w-full h-[550px] object-cover hidden md:block"
                      />
                    </div>

                    {/* Floating Project Elements */}
                    {/* <div className="absolute top-12 left-8 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-semibold text-slate-700">50+ Technologies</span>
                      </div>
                    </div>

                    <div className="absolute top-24 right-4 glass-card p-6 rounded-2xl shadow-xl animate-float-slow z-20">
                      <div className="text-center">
                        <Brain className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-slate-800">AI</div>
                        <div className="text-xs text-slate-600">Powered</div>
                      </div>
                    </div>

                    <div className="absolute bottom-16 left-12 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                      <div className="flex items-center space-x-2">
                        <Rocket className="w-5 h-5 text-purple-600" />
                        <span className="text-sm font-medium text-slate-700">Industry Leading</span>
                      </div>
                    </div>

                    <div className="absolute bottom-32 right-8 glass-card p-5 rounded-2xl shadow-xl animate-float-slow z-20">
                      <Award className="w-6 h-6 text-yellow-500 mb-2" />
                      <div className="text-lg font-bold text-slate-800">Award</div>
                      <div className="text-xs text-slate-600">Winning</div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Technology Domains Section - Modern Cards */}
          <section id='domains' className="py-10 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="domains-header"
                className={`text-center mb-16 animate-on-scroll ${isVisible('domains-header') ? 'animate-fade-in-up' : ''}`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">⚡ Technology Domains</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Expertise That Spans <span className="text-blue-600">Every Innovation</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  From artificial intelligence revolutionizing healthcare to cloud solutions transforming businesses - our expertise empowers success across every field of human endeavor.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {domains.map((domain, index) => {
                  return (
                    <div
                      key={index}
                      data-animate-id={`domain-${index}`}
                      className={`glass-project-card rounded-3xl shadow-xl project-card-hover animate-on-scroll ${isVisible(`domain-${index}`) ? 'animate-scale-in' : ''}`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className="p-8 text-center">
                        <div className="flex justify-center mb-6">
                          <div className="p-4 rounded-2xl shadow-lg">
                            <img
                              src={domain.image}
                              alt={domain.title}
                              className="w-12 h-12 object-contain"
                            />
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-slate-800 mb-4">{domain.title}</h3>

                        <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                          Transform your ideas with cutting-edge {domain.domain.toLowerCase()} solutions that deliver real-world impact across industries.
                        </p>

                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                          {domain.services.map((service, idx) => (
                            <span
                              key={idx}
                              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
                            >
                              {service}
                            </span>
                          ))}
                        </div>

                        <Button
                          onClick={() => handleViewProjects(domain.domain)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
                        >
                          View Projects <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Project Categories Section - Compact & Attractive */}
          <section className="py-10 gradient-projects">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="categories-header"
                className={`text-center mb-16 animate-on-scroll ${isVisible('categories-header') ? 'animate-fade-in-up' : ''}`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-white/80 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">🎯 Project Categories</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Transform <span className="text-blue-600">Every Vision</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  From academic breakthroughs to business innovations, our projects span every field where excellence matters.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Academic & Research",
                    icon: BarChart3,
                    projects: [
                      "PhD Research Projects",
                      "Undergraduate Innovation",
                      "Research Publications",
                      "Grant Proposals"
                    ]
                  },
                  {
                    title: "Business & Entrepreneurship",
                    icon: TrendingUp,
                    projects: [
                      "Startup MVPs",
                      "Digital Transformation",
                      "Market Analysis",
                      "Business Automation"
                    ]
                  },
                  {
                    title: "Professional Development",
                    icon: Target,
                    projects: [
                      "Portfolio Projects",
                      "Certification Support",
                      "Thought Leadership",
                      "Consulting Solutions"
                    ]
                  },
                  {
                    title: "Innovation & Technology",
                    icon: Zap,
                    projects: [
                      "Proof of Concepts",
                      "Patent Applications",
                      "Technical Documentation",
                      "System Integration"
                    ]
                  }
                ].map((category, index) => {
                  const IconComponent = category.icon;
                  return (
                    <div
                      key={index}
                      data-animate-id={`category-${index}`}
                      className={`glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-blue-100 animate-on-scroll ${isVisible(`category-${index}`) ? 'animate-bounce-in' : ''}`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="text-center mb-5">
                        <div className="bg-blue-600 p-3 rounded-xl mx-auto w-fit mb-4 shadow-lg">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 leading-tight">{category.title}</h3>
                      </div>

                      <div className="space-y-3">
                        {category.projects.map((project, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                            <p className="text-slate-700 text-sm font-medium">{project}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 pt-4 border-t border-blue-100">
                        <div className="flex items-center justify-center text-blue-600">
                          <span className="text-xs font-semibold">Excellence Driven</span>
                          <Star className="w-3 h-3 ml-1" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Additional Features Row */}
              <div className="mt-12 grid md:grid-cols-3 gap-6">
                <div className="glass-card rounded-xl p-6 text-center border border-blue-100">
                  <div className="bg-blue-50 p-3 rounded-full w-fit mx-auto mb-3">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">Global Impact</h4>
                  <p className="text-sm text-slate-600">Projects spanning 50+ countries</p>
                </div>

                <div className="glass-card rounded-xl p-6 text-center border border-blue-100">
                  <div className="bg-blue-50 p-3 rounded-full w-fit mx-auto mb-3">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">Award Winning</h4>
                  <p className="text-sm text-slate-600">Industry recognized excellence</p>
                </div>

                <div className="glass-card rounded-xl p-6 text-center border border-blue-100">
                  <div className="bg-blue-50 p-3 rounded-full w-fit mx-auto mb-3">
                    <Rocket className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">Future Ready</h4>
                  <p className="text-sm text-slate-600">Cutting-edge technologies</p>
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
                          <div className="text-xs text-slate-600">Projects Delivered</div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-4 text-center">
                          <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <div className="text-lg font-bold text-slate-800">50+</div>
                          <div className="text-xs text-slate-600">Industries Served</div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 shadow-xl animate-float-slow">
                      <Globe className="w-6 h-6 text-blue-500 mb-2" />
                      <div className="text-sm font-semibold text-slate-700">Global Impact</div>
                    </div>
                  </div>
                </div>

                <div
                  data-animate-id="trust-content"
                  className={`animate-on-scroll ${isVisible('trust-content') ? 'animate-fade-in-right animation-delay-400' : ''}`}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full border border-green-100 mb-6">
                    <span className="text-green-600 text-sm font-medium">🌟 Proven Excellence</span>
                  </div>

                  <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                    Why Our <span className="text-blue-600">Projects Succeed?</span>
                  </h2>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Every project is a partnership in innovation. We don't just deliver solutions - we create transformative experiences that advance careers, build businesses, and change industries.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Brain className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">AI-Powered Innovation Across 50+ Fields</span>
                    </div>
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">From Student Projects to Enterprise Solutions</span>
                    </div>
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Rocket className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">Industry-Leading Success Rate & Quality</span>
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
                    <span className="text-blue-600 text-sm font-medium">🚀 Ready to Build the Future?</span>
                  </div>

                  <h3 className="text-4xl font-bold text-slate-800 mb-6">Your Breakthrough Project Starts Here</h3>

                  <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                    Join the innovators, researchers, and visionaries who've transformed their ideas into industry-changing realities. Your next breakthrough is waiting.
                  </p>

                  <div className="flex flex-wrap justify-center gap-4">
                    <Button
                    onClick={() => navigate('/contact')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg"
                    >
                      Start Your Project <Rocket className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/projects#domains')}
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Explore Technologies
                    </Button>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-blue-100">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                      <div className="text-slate-600 font-medium">Projects Delivered</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                      <div className="text-slate-600 font-medium">Technologies Mastered</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                      <div className="text-slate-600 font-medium">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Projects Popup */}
      <ProjectsPopup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        selectedDomain={selectedDomain}
      />
      {/* WhatsApp Chat Component */}
      <WhatsAppChat />
    </>
  );
}