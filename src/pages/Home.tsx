import { useEffect, useState, useRef } from 'react';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ArrowRight, Info, Box, Waypoints } from "lucide-react"
import { useNavigate } from 'react-router-dom';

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

  const services = [
    {
      title: "Project Development & Innovation",
      description: "Transform any vision into reality - from academic research and business solutions to personal innovations. Our expert team supports dreamers, doers, and visionaries across all fields with 95% success rate.",
      image: "/heroimage.png",
    },
    {
      title: "Research Excellence & Publishing",
      description: "Get published in top-tier journals with our proven methodology. Whether it's academic papers or industry insights, we've achieved 95% publication success rate across all fields.",
      image: "/research.png",
    },
    {
      title: "Premium Content Creation",
      description: "Create 100% original, plagiarism-free content that passes all detection tools. From technical documentation to compelling narratives - your integrity is our priority.",
      image: "/contentimage.jpg",
    },
    {
      title: "Expert Technical Solutions",
      description: "Solve complex technical challenges in hours, not weeks. 24/7 expert support for software development, data analysis, and cutting-edge technology implementation across all industries.",
      image: "/technical.png",
    },
    {
      title: "Professional Presentations & Reports",
      description: "Transform your ideas into presentations that inspire action and reports that drive decisions. From academic defenses to boardroom pitches - make every presentation memorable.",
      image: "/reports.png",
    },
  ];

  return (
    <>
      <style>{`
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

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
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

        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-100px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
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

        /* Animation Classes */
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }

        .animate-fade-in-down {
          animation: fadeInDown 1s ease-out forwards;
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

        .animate-slide-in-top {
          animation: slideInFromTop 1s ease-out forwards;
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
          animation: float 3s ease-in-out infinite;
        }

        /* Delay Classes */
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-1200 { animation-delay: 1.2s; }

        /* Initially hidden elements */
        .animate-on-scroll {
          opacity: 0;
        }

        /* Hover Effects */
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .hover-scale {
          transition: transform 0.3s ease;
        }

        .hover-scale:hover {
          transform: scale(1.05);
        }

        .gradient-text {
          background: linear-gradient(135deg, #0F253A, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .gradient-bg {
          background: linear-gradient(135deg, #0F253A, #2563eb);
        }

        /* Card Animations */
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }

        .card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 25px 50px rgba(16, 185, 129, 0.2);
        }

        /* Stagger animations for children */
        .stagger-children > * {
          animation-delay: calc(var(--stagger-delay, 0) * 0.1s);
        }
      `}</style>

      <div className="flex min-h-screen flex-col">
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative h-[92vh] w-full overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center z-0"></div>
            <div className="absolute inset-0 z-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/src/assets/homehero.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute inset-0 bg-black opacity-30 z-0"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl w-full space-y-4 sm:space-y-6 text-white text-center">
                <h1
                  data-animate-id="hero-title"
                  className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight animate-on-scroll ${isVisible('hero-title') ? 'animate-fade-in-up' : ''}`}
                >
                  Transform Your <span className='text-[#fff04a] lg:text-7xl'> Vision </span><br /> Into Reality
                </h1>
                <p
                  data-animate-id="hero-subtitle"
                  className={`text-base sm:text-lg text-white/90 px-2 sm:px-0 max-w-3xl mx-auto animate-on-scroll ${isVisible('hero-subtitle') ? 'animate-fade-in-up animation-delay-400' : ''}`}
                >
                  From student projects to business innovations, from research breakthroughs to personal dreams - we turn ideas into success stories. Whether you're a student, professional, entrepreneur, or visionary, we provide the expertise and support to make your goals inevitable. Join 500+ individuals who've achieved their dreams with BSoft.
                </p>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="w-full py-10 sm:py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 mb-8 sm:mb-12">
                <h2
                  data-animate-id="features-title"
                  className={`text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text animate-on-scroll ${isVisible('features-title') ? 'animate-fade-in-down' : ''}`}
                >
                  Where Every Dream Finds Its Path to Success
                </h2>
                <p
                  data-animate-id="features-subtitle"
                  className={`text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base lg:text-lg animate-on-scroll ${isVisible('features-subtitle') ? 'animate-fade-in-up animation-delay-200' : ''}`}
                >
                  Whether you're a student pursuing academic excellence, a professional advancing your career, an entrepreneur building the next big thing, or a researcher changing the world - we provide the expertise, tools, and support to make it happen. Your success story starts here.
                </p>
                <Button
                  data-animate-id="features-button"
                  className={`mt-6 text-sm font-medium text-white gradient-bg hover:opacity-90 shadow-lg hover-lift animate-on-scroll ${isVisible('features-button') ? 'animate-bounce-in animation-delay-400' : ''}`}
                  onClick={() => navigate('/about-us')}
                >
                  Discover Our Story <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 justify-items-center">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="w-full max-w-[400px]"
                  >
                    <Card
                      data-animate-id={`service-card-${index}`}
                      className={`overflow-hidden border shadow-sm h-full card-hover transition-all duration-500 animate-on-scroll ${isVisible(`service-card-${index}`) ? 'animate-scale-in' : ''
                        }`}
                      style={{
                        animationDelay: isVisible(`service-card-${index}`)
                          ? `${index * 0.6}s`
                          : '0s',
                      }}
                    >
                      <div className="aspect-square relative">
                        <img
                          src={service.image || "/placeholder.svg"}
                          alt={service.title}
                          className="w-full h-full object-cover hover-scale"
                        />
                      </div>

                      <CardContent className="p-3 sm:p-4 space-y-2">
                        <h3 className="font-bold text-base sm:text-lg mb-2 gradient-text">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                      <CardFooter />
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-10 lg:py-16 bg-gradient-to-br from-gray-50 to-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-center rounded-xl overflow-hidden relative">

                <div
                  data-animate-id="impact-image"
                  className={`w-full lg:w-1/2 animate-on-scroll ${isVisible('impact-image') ? 'animate-fade-in-left' : ''}`}
                >
                  <img
                    src="/impact.png"
                    alt="Success transformation workspace"
                    className="w-full h-full object-cover object-center hover-scale animate-float"
                  />
                </div>

                <div
                  data-animate-id="impact-content"
                  className={`p-6 lg:p-8 w-full lg:w-1/2 text-black animate-on-scroll ${isVisible('impact-content') ? 'animate-fade-in-right animation-delay-200' : ''}`}
                >
                  <h2 className="text-xl lg:text-2xl xl:text-3xl font-bold mb-3 lg:mb-4">Your Success Story Starts Here</h2>
                  <p className="mb-4 lg:mb-6 text-sm lg:text-base opacity-90 leading-relaxed">
                    At BSoft, we believe every individual has the potential to create something extraordinary. Whether you're advancing your education, building your career, launching a business, or pursuing a personal passion - we provide the expertise, resources, and unwavering support you need to turn your vision into a success story that inspires others.
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="font-medium">500+ Success Stories</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <span className="font-medium">98% Success Rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tools Section */}
          <div className="w-full py-10 lg:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div
                  data-animate-id="tools-content"
                  className={`animate-on-scroll ${isVisible('tools-content') ? 'animate-fade-in-left' : ''}`}
                >
                  <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight gradient-text mb-4">
                    Everything You Need to Succeed, Regardless of Your Field
                  </h1>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed mb-4">
                    From cutting-edge technology solutions to expert mentorship, from comprehensive research methodologies to creative design tools - we provide the complete ecosystem for success across every industry and discipline.
                  </p>
                  <p className="text-sm lg:text-base leading-relaxed mb-6">
                    Our platform adapts to your unique needs, whether you're in technology, healthcare, business, education, or any field where innovation matters. With a focus on quality and collaboration, we ensure that your work is presented at its very best.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                    <div
                      data-animate-id="tools-feature-1"
                      className={`flex items-center gap-2 animate-on-scroll ${isVisible('tools-feature-1') ? 'animate-bounce-in animation-delay-200' : ''}`}
                    >
                      <Box className="text-blue-600 h-5 w-5" />
                      <span className="font-medium">Flexible & Adaptive Solutions</span>
                    </div>
                    <div
                      data-animate-id="tools-feature-2"
                      className={`flex items-center gap-2 animate-on-scroll ${isVisible('tools-feature-2') ? 'animate-bounce-in animation-delay-400' : ''}`}
                    >
                      <Waypoints className="text-blue-600 h-5 w-5" />
                      <span className="font-medium">Fully Customized Projects</span>
                    </div>
                  </div>
                </div>

                <div
                  data-animate-id="tools-image-container"
                  className={`relative mt-6 lg:mt-0 animate-on-scroll ${isVisible('tools-image-container') ? 'animate-fade-in-right' : ''}`}
                >
                  <img
                    src="/alltools.jpg"
                    alt="Professional success tools and resources"
                    className="rounded-2xl shadow-2xl w-full h-auto object-cover hover-lift"
                  />

                  <div
                    data-animate-id="tools-card"
                    className={`hidden lg:block absolute -bottom-8 -right-4 w-3/4 animate-on-scroll ${isVisible('tools-card') ? 'animate-scale-in animation-delay-400' : ''}`}
                  >
                    <Card className="rounded-xl border-blue-500 shadow-2xl border-r-4 border-t-4 border-b-2 gradient-bg text-white card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="h-5 w-5" />
                          <h3 className="text-lg font-semibold">Your Vision, Our Expertise</h3>
                        </div>
                        <p className="text-sm opacity-90">
                          Tailored support for your unique goals across all industries and disciplines.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div
                    data-animate-id="tools-card-mobile"
                    className={`lg:hidden mt-6 w-full animate-on-scroll ${isVisible('tools-card-mobile') ? 'animate-scale-in animation-delay-400' : ''}`}
                  >
                    <Card className="rounded-xl border-2 border-blue-500 shadow-xl gradient-bg text-white">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Info size={18} />
                          <h3 className="text-lg font-semibold">Your Vision, Our Expertise</h3>
                        </div>
                        <p className="text-sm opacity-90">
                          Tailored support for your unique goals across all industries and disciplines.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div
                  data-animate-id="pricing-image-container"
                  className={`relative order-2 lg:order-1 animate-on-scroll ${isVisible('pricing-image-container') ? 'animate-fade-in-left' : ''}`}
                >
                  <img
                    src="/affordable.png"
                    alt="Affordable premium solutions"
                    className="rounded-2xl shadow-2xl w-full h-auto object-cover hover-lift"
                  />

                  <div
                    data-animate-id="pricing-card"
                    className={`hidden lg:block absolute -top-8 -right-8 w-3/4 animate-on-scroll ${isVisible('pricing-card') ? 'animate-rotate-in animation-delay-400' : ''}`}
                  >
                    <Card className="rounded-xl shadow-2xl gradient-bg border-l-4 border-t-4 border-b-2 border-blue-500 text-white card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="h-5 w-5" />
                          <h3 className="text-lg font-semibold">Premium Solutions, Accessible Pricing</h3>
                        </div>
                        <p className="text-sm opacity-90">
                          Enterprise-grade quality at prices that work for students, professionals, and businesses alike.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div
                    data-animate-id="pricing-card-mobile"
                    className={`lg:hidden mt-6 w-full animate-on-scroll ${isVisible('pricing-card-mobile') ? 'animate-scale-in animation-delay-400' : ''}`}
                  >
                    <Card className="rounded-xl border-2 border-blue-500 shadow-xl gradient-bg text-white">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Info size={18} />
                          <h3 className="text-lg font-semibold">Premium Solutions, Accessible Pricing</h3>
                        </div>
                        <p className="text-sm opacity-90">
                          Enterprise-grade quality at prices that work for students, professionals, and businesses alike.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div
                  data-animate-id="pricing-content"
                  className={`order-1 lg:order-2 animate-on-scroll ${isVisible('pricing-content') ? 'animate-fade-in-right' : ''}`}
                >
                  <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight gradient-text mb-4">
                    Premium Solutions That Don't Break the Bank
                  </h2>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed mb-4">
                    We believe that access to expert guidance and professional-grade solutions shouldn't be limited by budget. Whether you're a student working on your thesis, a startup launching your first product, or a professional advancing your career, our flexible pricing ensures you get the quality you deserve.
                  </p>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                    From individual projects to enterprise solutions, we offer transparent pricing with no hidden costs. Let us help you achieve your goals without compromising on quality or your financial peace of mind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}