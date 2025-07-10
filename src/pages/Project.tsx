import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import ProjectsPopup from '../components/ui/ProjectsPopup'; 
import aiml from "../assets/ai-ml.png";
import deeplearning from "../assets/deeplearning.png";
import fullstack from "../assets/fullstackdev.png";
import cloud from "../assets/cloud.png";
import cybersecurity from "../assets/cybersecurity.png";
import appdevelopment from "../assets/appdevelopment.png";

// Types for better type safety
interface Domain {
  title: string;
  domain: string;
  description: string;
  image: string;
  services: string[];
  universalImpact: string;
  successStories: string[];
}

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
}

const useIntersectionObserver = (options: UseIntersectionObserverOptions = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, {
      threshold: 0.1,
      rootMargin: '50px',
      ...options
    });

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options]);

  return [ref, isIntersecting] as const;
};

// Hero text animation component
const AnimatedHeroText: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-4xl w-full">
        <h1
          className={`text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-8 tracking-tight transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Innovation Without <span className="text-[#fff04a]">Boundaries</span>
        </h1>

        <div
          className={`text-white transition-all duration-1000 ease-out delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-base sm:text-lg mb-3 sm:mb-4 text-white/90 max-w-3xl mx-auto">
            Explore our portfolio of transformative projects that have advanced careers, launched businesses, published groundbreaking research, and turned individual visions into industry-changing realities.
          </p>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto">
            <span className="text-[#fff04a] font-semibold">Your success story could be next.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

// Technology Card component
interface TechnologyCardProps {
  domain: Domain;
  index: number;
  onViewProjects: (domainName: string) => void;
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({ domain, index, onViewProjects }) => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center group hover:scale-105"
      style={{
        opacity: isIntersecting ? 1 : 0,
        transform: isIntersecting ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 150}ms`
      }}
    >
      {/* Icon at top */}
      <div className="flex justify-center mb-4">
        <img
          src={domain.image}
          alt={domain.title}
          className="w-24 h-24 lg:w-28 lg:h-28 object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Title */}
      <h3 className="text-lg lg:text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
        {domain.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-4">
        {domain.description}
      </p>

      {/* Universal Impact */}
      <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
        <p className="text-blue-700 text-xs font-medium">{domain.universalImpact}</p>
      </div>

      {/* Services list */}
      <div className="mb-4">
        <div className="flex flex-wrap justify-center gap-2">
          {domain.services.map((service: string, idx: number) => (
            <span key={idx} className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* View Projects Button */}
      <Button 
        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium px-6 py-2 rounded-lg text-sm transition-all duration-300"
        onClick={() => onViewProjects(domain.domain)}
      >
        View Projects
      </Button>
    </div>
  );
};

// Project Categories Component
const ProjectCategories: React.FC = () => {
  const [ref, isIntersecting] = useIntersectionObserver();
  const [hasAnimated, setHasAnimated] = useState(false);

  // Once animated, keep it visible
  useEffect(() => {
    if (isIntersecting && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isIntersecting, hasAnimated]);

  const shouldShow = isIntersecting || hasAnimated;

  const categories = [
    {
      title: "Academic & Research Excellence",
      icon: "A",
      projects: [
        "PhD Research Projects - Groundbreaking discoveries",
        "Undergraduate Innovation - Award-winning projects",
        "Research Publications - Journal-ready papers",
        "Grant Proposals - Funding-winning applications"
      ],
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-500",
      description: "Transform your academic journey with research that makes a difference"
    },
    {
      title: "Business & Entrepreneurship",
      icon: "B",
      projects: [
        "Startup MVPs - Investor-ready prototypes",
        "Digital Transformation - Enterprise modernization",
        "Market Analysis - Strategic insights",
        "Business Automation - Efficiency solutions"
      ],
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-500",
      description: "Build businesses that disrupt industries and create lasting value"
    },
    {
      title: "Professional Development",
      icon: "P",
      projects: [
        "Portfolio Projects - Career advancement",
        "Certification Support - Skill validation",
        "Thought Leadership - Industry recognition",
        "Consulting Solutions - Expert guidance"
      ],
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-500",
      description: "Accelerate your career with projects that showcase your expertise"
    },
    {
      title: "Innovation & Technology",
      icon: "I",
      projects: [
        "Proof of Concepts - Feasibility demonstrations",
        "Patent Applications - IP protection",
        "Technical Documentation - Knowledge transfer",
        "System Integration - Seamless connectivity"
      ],
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-500",
      description: "Pioneer the future with cutting-edge technological innovations"
    }
  ];

  const gradientTextStyle = {
    background: 'linear-gradient(135deg, #0F253A, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: shouldShow ? 1 : 0,
            transform: shouldShow ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out'
          }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={gradientTextStyle}>
            Project Categories That Transform Lives
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            From academic breakthroughs to business innovations, our projects span every field where excellence matters. <span className="font-semibold text-blue-600">Choose your path to success.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-500 hover:scale-105 border border-gray-100"
              style={{
                opacity: shouldShow ? 1 : 0,
                transform: shouldShow ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s ease-out ${index * 200}ms`
              }}
            >
              {/* Header with Icon and Title */}
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 ${category.bgColor} rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-white font-bold text-2xl">
                    {category.icon}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{category.description}</p>
                </div>
              </div>

              {/* Projects List */}
              <div className="space-y-4">
                {category.projects.map((project, idx) => (
                  <div key={idx} className="flex items-start space-x-4 group-hover:translate-x-1 transition-transform duration-300">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    <div>
                      <p className="text-gray-700 font-medium">
                        {project.split(' - ')[0]}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {project.split(' - ')[1]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom accent */}
              <div className={`mt-6 h-1 bg-gradient-to-r ${category.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className="text-center mt-16"
          style={{
            opacity: shouldShow ? 1 : 0,
            transform: shouldShow ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out 800ms'
          }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-600 mb-6">
              Whether you're advancing your education, growing your business, or pioneering innovation - we're here to turn your vision into reality.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="font-bold text-yellow-600 text-lg">Your breakthrough project starts here.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Trust Signals Component
const TrustSignals: React.FC = () => {
  const [ref, isIntersecting] = useIntersectionObserver();

  const signals = [
    "Success Across 50+ Industries",
    "From Students to Fortune 500 CEOs",
    "Academic Excellence to Business Growth",
    "Innovation That Changes Lives",
    "Your Vision, Our Expertise, Guaranteed Results"
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          style={{
            opacity: isIntersecting ? 1 : 0,
            transform: isIntersecting ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out'
          }}
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Why Choose Our Project Expertise?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {signals.map((signal, index) => (
              <div 
                key={index} 
                className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                style={{
                  opacity: isIntersecting ? 1 : 0,
                  transform: isIntersecting ? 'translateX(0)' : 'translateX(-30px)',
                  transitionDelay: `${index * 100}ms`
                }}
              >
                <div className="text-green-500 font-bold text-lg">✅</div>
                <span className="text-gray-700 text-sm font-medium">{signal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Project Page Component
const ProjectPage: React.FC = () => {
  // State for popup
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('');

  const gradientTextStyle = {
    background: 'linear-gradient(135deg, #0F253A, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  // Popup handlers
  const handleViewProjects = (domainName: string) => {
    setSelectedDomain(domainName);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedDomain('');
  };

  // Enhanced domains array with universal content
  const domains: Domain[] = [
    {
      title: "AI / ML - Data Science",
      domain: "AI/ML",
      description: "Harness the power of artificial intelligence to solve real-world challenges across any industry. Whether you're a researcher uncovering new insights, a business optimizing operations, a student exploring data patterns, or an entrepreneur building intelligent products - our AI/ML expertise transforms data into competitive advantages.",
      image: aiml,
      services: ["Predictive Analytics", "Computer Vision", "NLP", "Pattern Recognition"],
      universalImpact: "150+ AI projects • Healthcare to Finance • Research to Retail",
      successStories: [
        "Healthcare: Diagnostic accuracy improvements",
        "Business: Predictive analytics for growth",
        "Research: Breakthrough pattern discoveries",
        "Education: Personalized learning systems"
      ]
    },
    {
      title: "Deep Learning",
      domain: "Deep Learning",
      description: "Push the boundaries of what's possible with neural networks that learn, adapt, and innovate. From medical image analysis to autonomous systems, from natural language processing to computer vision - create solutions that seemed impossible just years ago.",
      image: deeplearning,
      services: ["Neural Networks", "CNN/RNN", "Model Training", "AI Optimization"],
      universalImpact: "Advanced neural architectures • Cross-industry breakthroughs • Award-winning innovations",
      successStories: [
        "Medical: Disease detection and diagnosis",
        "Automotive: Self-driving technologies",
        "Entertainment: Content recommendation",
        "Security: Threat detection systems"
      ]
    },
    {
      title: "Full Stack Development",
      domain: "Full Stack",
      description: "Build digital solutions that connect people, processes, and possibilities. Whether you're creating educational platforms, business applications, e-commerce solutions, or social innovations - our full-stack expertise brings your digital vision to life.",
      image: fullstack,
      services: ["MERN/MEAN Stack", "API Development", "Database Design", "UI/UX"],
      universalImpact: "End-to-end digital solutions • Scalable for any industry • User-centric design",
      successStories: [
        "Education: Learning management systems",
        "Healthcare: Patient management platforms",
        "Business: Enterprise solutions",
        "Social: Community platforms"
      ]
    },
    {
      title: "Cloud Projects",
      domain: "Cloud",
      description: "Scale your innovations with cloud-native solutions that grow with your ambitions. From startups needing flexible infrastructure to enterprises requiring global reach - architect your success in the cloud with solutions that adapt to your evolving needs.",
      image: cloud,
      services: ["AWS/Azure", "Microservices", "DevOps", "Scalable Architecture"],
      universalImpact: "Multi-cloud mastery • Scalable architectures • Cost-optimized solutions",
      successStories: [
        "Startups: Cost-effective scaling",
        "Enterprise: Global deployment",
        "Research: High-performance computing",
        "Education: Accessible learning platforms"
      ]
    },
    {
      title: "Cyber Security", 
      domain: "Cybersecurity",
      description: "Protect what matters most in an interconnected world. Whether you're safeguarding personal data, business assets, research findings, or customer information - our security solutions provide peace of mind in an increasingly digital landscape.",
      image: cybersecurity,
      services: ["Penetration Testing", "Security Audits", "Encryption", "Compliance"],
      universalImpact: "Zero-breach track record • Compliance across industries • 24/7 monitoring",
      successStories: [
        "Healthcare: Patient data security",
        "Finance: Transaction protection",
        "Education: Student information safety",
        "Business: Intellectual property defense"
      ]
    },
    {
      title: "App Development",
      domain: "App Development",
      description: "Create applications that change how people work, learn, connect, and live. From educational apps that make learning engaging to business tools that increase productivity - develop solutions that make a real difference in people's lives.",
      image: appdevelopment,
      services: ["Mobile Apps", "Web Apps", "Cross-platform", "PWA"],
      universalImpact: "Cross-platform reach • User-centric design • App store success",
      successStories: [
        "Education: Interactive learning apps",
        "Health: Wellness and monitoring tools",
        "Business: Productivity solutions",
        "Social: Community building platforms"
      ]
    },
  ];

  return (
    <>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative h-[92vh] w-full overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center z-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/projects.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="absolute inset-0 bg-black opacity-30 z-0"></div>
            <AnimatedHeroText />
          </section>

          {/* Technologies Section */}
          <section className="bg-gray-50 py-16 sm:py-20 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={gradientTextStyle}>
                  Expertise That Spans Every Industry and Innovation
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-gray-600 max-w-4xl mx-auto text-lg leading-relaxed">
                  From artificial intelligence revolutionizing healthcare to cloud solutions transforming businesses, from mobile apps changing user experiences to cybersecurity protecting digital futures - our expertise empowers success across every field of human endeavor.
                </p>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {domains.map((domain, index) => (
                  <TechnologyCard 
                    key={index} 
                    domain={domain} 
                    index={index} 
                    onViewProjects={handleViewProjects}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Project Categories Section */}
          <ProjectCategories />

          {/* Trust Signals Section */}
          <TrustSignals />
        </main>
      </div>

      {/* Projects Popup */}
      <ProjectsPopup 
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        selectedDomain={selectedDomain}
      />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default ProjectPage;