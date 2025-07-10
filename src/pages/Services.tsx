import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useState, useEffect, useRef } from 'react';

// Type definitions
interface Service {
  title: string;
  description: string;
  image: string;
}

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
}

// Custom hook for intersection observer
function useInView(threshold = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [threshold]);

  return [ref, isInView];
}

// Animation component wrapper
function AnimatedSection({ children, className = "", delay = 0, direction = "up" }: AnimatedSectionProps) {
  const [ref, isInView] = useInView(0.1);

  const getTransform = (): string => {
    switch (direction) {
      case 'left': return 'translateX(-50px)';
      case 'right': return 'translateX(50px)';
      case 'up': return 'translateY(50px)';
      case 'down': return 'translateY(-50px)';
      default: return 'translateY(50px)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translate(0)' : getTransform(),
        transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// Enhanced Service card component with original design
function ServiceCard({ service, index }: ServiceCardProps) {
  const [ref, isInView] = useInView(0.1);
  const delay = index * 200;

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <Card className="overflow-hidden border shadow-sm h-full hover:shadow-lg hover:scale-105 transition-all duration-300 group">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={service.image || "/placeholder.svg"}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <CardContent className="p-4 sm:p-6">
          <h3 className="font-bold text-base sm:text-lg mb-2">{service.title}</h3>
          <p className="text-muted-foreground text-sm">{service.description}</p>
        </CardContent>
        <CardFooter className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0">
        </CardFooter>
      </Card>
    </div>
  );
}

// Enhanced Feature card component with original design
function FeatureCard({ feature, index }: FeatureCardProps) {
  const [ref, isInView] = useInView(0.2);
  const delay = index * 150;

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0) rotateX(0deg)' : 'translateY(20px) rotateX(-10deg)',
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <Card className="border shadow-sm h-full hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-pointer">
        <CardContent className="p-4 sm:p-6 text-center">
          {/* Icon container - original design */}
          <div className="flex justify-center mb-3 sm:mb-4">
            <img
              src={feature.icon || "/placeholder-icon.svg"}
              alt={`${feature.title} icon`}
              className="w-20 h-24 sm:w-24 sm:h-28 object-contain"
            />
          </div>

          <h3 className="font-medium text-base sm:text-lg mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors duration-200">
            {feature.title}
          </h3>
          
          <p className="text-muted-foreground text-xs sm:text-sm">{feature.description}</p>
        </CardContent>
      </Card>
    </div>
  );
}

// Trust signals component
function TrustSignals() {
  const signals: string[] = [
    "Trusted Across 50+ Industries and Disciplines",
    "Supporting Success from Students to C-Suite Executives",
    "500+ Projects Delivered with Excellence",
    "98% Success Rate Across All Client Types",
    "From Academic Recognition to Business Growth",
    "Your Success, Our Expertise, Guaranteed Results"
  ];

  return (
    <AnimatedSection className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12 w-full" delay={400}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Why Choose BSoft?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {signals.map((signal, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
              <div className="text-green-500 font-bold text-lg">✅</div>
              <span className="text-gray-700 text-sm font-medium">{signal}</span>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function ServicesPage() {
  const [heroRef, heroInView] = useInView(0.3);

  const gradientTextStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #0F253A, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const services: Service[] = [
    {
      title: "From Concept to Completion - Every Project, Every Industry",
      description: "Transform any idea into reality. Whether it's academic research, business solutions, product development, or personal projects - our expert team provides end-to-end support that ensures success across all fields and industries.",
      image: "/academicprojectsimg.png"
    },
    {
      title: "Uncover Insights That Drive Success",
      description: "From market research to academic studies, from data analysis to trend forecasting - we turn information into actionable intelligence that powers informed decisions and breakthrough discoveries.",
      image: "/technical assistance.png"
    },
    {
      title: "Compelling Content That Converts and Convinces",
      description: "Create content that captures attention and drives results. From technical documentation to marketing materials, from research papers to business proposals - every word works toward your success.",
      image: "/presentations.jpg"
    }
  ];

  const features: Feature[] = [
    {
      title: "Tailored to Your Unique Vision",
      description: "Every individual, every project, every goal is unique. Our customized approach ensures that whether you're a student, professional, entrepreneur, or business leader - you get solutions designed specifically for your success.",
      icon: "/customized-projects-icon.png"
    },
    {
      title: "Get Your Work Published and Recognized",
      description: "From academic journals to industry publications, from blog platforms to business magazines - we help you share your expertise with the world and build your professional reputation.",
      icon: "/paper-publishing-icon.png"
    },
    {
      title: "Expert Guidance, Anytime You Need It",
      description: "Success doesn't wait for business hours. Whether you're facing a technical challenge, need research guidance, or require immediate consultation - our experts are available around the clock.",
      icon: "/homework-help-icon.png"
    },
    {
      title: "Excellence Across Every Field",
      description: "Technology, healthcare, business, education, research, creative industries - our multidisciplinary team brings deep expertise across sectors, ensuring you get specialized knowledge for your specific field.",
      icon: "/technical-assistance-icon.png"
    },
    {
      title: "Accelerate Your Professional Journey",
      description: "Whether you're advancing your career, growing your business, or transitioning to new opportunities - we provide the strategic support and practical tools you need to achieve your professional goals.",
      icon: "/reports-presentations-icon.png"
    },
    {
      title: "Pioneer the Future in Your Field",
      description: "Stay ahead of the curve with cutting-edge research, innovative methodologies, and forward-thinking strategies that position you as a leader in your industry or academic discipline.",
      icon: "/content-moderation-icon.png"
    }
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
                <source src="/services.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="absolute inset-0 bg-black opacity-30 z-0"></div>

            <div
              ref={heroRef}
              className="relative z-10 flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            >
              <div className="max-w-4xl w-full">
                <h1
                  className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-8 tracking-tight"
                  style={{
                    opacity: heroInView ? 1 : 0,
                    transform: heroInView ? 'translateY(0) scale(1)' : 'translateY(-30px) scale(0.9)',
                    transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
                  }}
                >
                  Solutions for Every <span className="text-[#fff04a]">Dream</span>, <br/>Every Goal, Every Vision
                </h1>

                <div
                  className="text-white"
                  style={{
                    opacity: heroInView ? 1 : 0,
                    transform: heroInView ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.6s',
                  }}
                >
                  <p className="text-base sm:text-lg mb-3 sm:mb-4 text-white/90 max-w-3xl mx-auto">
                    Whether you're advancing your education, growing your business, launching your career, or pursuing personal innovation - our comprehensive services ensure your success across every field and industry.
                  </p>
                  <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto">
                    <span className="text-[#fff04a] font-semibold">Your vision deserves expert support.</span> Let us turn your aspirations into achievements.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Main Services Section */}
          <section className="py-16 sm:py-20 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedSection className="text-center space-y-4 mb-12 sm:mb-16" delay={200}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={gradientTextStyle}>
                  Comprehensive Solutions for Every Industry
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                  From students to CEOs, from startups to enterprises - we deliver tailored solutions that drive success across every field, industry, and aspiration. <span className="font-semibold text-blue-600">Your success story starts here.</span>
                </p>
              </AnimatedSection>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 justify-items-center">
                {services.map((service, index) => (
                  <ServiceCard key={index} service={service} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* What We Have For You Section */}
          <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedSection className="text-center space-y-4 mb-12 sm:mb-16" delay={200}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={gradientTextStyle}>
                  What We Have For You
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                  Our comprehensive platform is equipped with everything you need to transform your ideas into reality, regardless of your field or industry.
                </p>
              </AnimatedSection>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {features.map((feature, index) => (
                  <FeatureCard key={index} feature={feature} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* Trust Signals Section */}
          <TrustSignals />

          {/* Empower Change Section */}
          <section className="py-16 sm:py-20 bg-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <AnimatedSection
                  className="lg:order-2"
                  direction="right"
                  delay={200}
                >
                  <img
                    src="/servicesempower2.png"
                    alt="Where Every Dream Finds Its Path to Success"
                    className="rounded-2xl w-full h-auto hover:scale-105 transition-transform duration-700 shadow-xl"
                  />
                </AnimatedSection>

                <AnimatedSection
                  className="lg:order-1"
                  direction="left"
                  delay={400}
                >
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight" style={gradientTextStyle}>
                    Where Every Dream Finds Its Path to Success
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    At BSoft, we create the perfect environment for transformation - whether you're a student shaping your future, a professional advancing your career, an entrepreneur building something new, or a business leader driving innovation.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    We provide the expertise, tools, and unwavering support that turns aspirations into achievements, ideas into impact, and dreams into reality.
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="font-bold text-yellow-600 text-lg">Your success is our shared mission.</span>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}