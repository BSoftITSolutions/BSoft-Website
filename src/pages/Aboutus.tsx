import React, { useState, useEffect, useRef, ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
}

// Custom hook with proper typing
function useInView(threshold: number = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
  const [isInView, setIsInView] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isInView];
}

function AnimatedSection({ 
  children, 
  className = "", 
  delay = 0, 
  direction = "up" 
}: AnimatedSectionProps) {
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

// Modern Testimonial Card Component
function ModernTestimonialCard({ name, role, testimonial, delay = 0 }: {
  name: string;
  role: string;
  testimonial: string;
  delay?: number;
}) {
  const [ref, isInView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 group relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      {/* Quote Icon */}
      <div className="text-blue-500 mb-6">
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
        </svg>
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 mb-8 leading-relaxed text-base">
        "{testimonial}"
      </p>

      {/* Client Info */}
      <div className="flex items-center">
        <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 group-hover:scale-110 transition-transform duration-300">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 text-lg">{name}</h4>
          <p className="text-blue-600 text-sm font-medium">{role}</p>
        </div>
      </div>

      {/* Decorative gradient element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 via-blue-25 to-transparent rounded-bl-full opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
      
      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}

// Main component
export default function AboutUs(): React.JSX.Element {
  const [heroRef, heroInView] = useInView(0.3);

  const gradientTextStyle = {
    background: 'linear-gradient(135deg, #0F253A, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[92vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center"
          >
            <source src="/aboutus.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-black opacity-30 z-0" />

        <div
          ref={heroRef}
          className="relative z-10 flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-4xl w-full text-center">
            <h1
              className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-10 tracking-tight"
              style={{
                opacity: heroInView ? 1 : 0,
                transform: heroInView ? 'translateY(0)' : 'translateY(-30px)',
                transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
              }}
            >
              The Team That Turns <span className="text-[#fff04a] lg:text-7xl">Dreams</span><br />Into Reality
            </h1>

            <div
              className="text-white"
              style={{
                opacity: heroInView ? 1 : 0,
                transform: heroInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.6s',
              }}
            >
              <p className="mb-4 sm:mb-6 text-base sm:text-lg text-white/90 max-w-3xl mx-auto">
                Founded by innovators, trusted by dreamers worldwide. We understand that every extraordinary achievement starts with a bold vision and the right support team.
              </p>
              <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto">
                Whether you're a student pursuing academic excellence, a professional advancing your career, an entrepreneur building the next big thing, or a researcher changing the world - <span className="text-[#fff04a] font-semibold">we're here to make your success inevitable.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Text Content on LEFT */}
            <AnimatedSection className="lg:w-1/2 lg:pr-8" direction="left" delay={200}>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 leading-tight" style={gradientTextStyle}>
                More Than Service Providers
              </h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-8 text-gray-800">
                We're Your Success Partners
              </h3>
              
              {/* Concise content */}
              <div className="space-y-6">
                <p className="text-gray-700 text-lg leading-relaxed">
                  What began as passionate problem-solvers helping peers has evolved into a <span className="font-bold text-blue-600">comprehensive success ecosystem</span>. We've empowered students, entrepreneurs, professionals, and businesses to achieve extraordinary results.
                </p>
                
                <p className="text-gray-700 text-lg leading-relaxed">
                  Our mission: <span className="font-bold text-green-600">democratize success</span> by making expert guidance and professional support accessible to anyone with a dream. Every project becomes a <span className="font-bold text-purple-600">catalyst for greater achievements</span>.
                </p>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-500 mt-8">
                  <p className="text-blue-800 text-lg leading-relaxed">
                    We don't just deliver work - we deliver confidence, knowledge, and the momentum you need to reach new heights.
                  </p>
                </div>
              </div>
            </AnimatedSection>
            
            {/* Image Content on RIGHT with light border */}
            <AnimatedSection className="lg:w-1/2" direction="right" delay={400}>
              <div className="w-full max-w-md mx-auto lg:max-w-none">
                <div className="bg-gradient-to-br from-gray-100 to-blue-100 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl p-6">
                    <img
                      src="/about1.png"
                      alt="BSoft Success Team - Diverse Professionals"
                      className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-gray-800 font-bold text-lg">Where Vision Meets Expertise</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection delay={200} className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={gradientTextStyle}>
              Success Stories That Inspire Greatness
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              From students to executives, from researchers to entrepreneurs - discover how BSoft has transformed lives, careers, and entire industries. <span className="font-semibold text-blue-600">These aren't just testimonials, they're transformation stories.</span>
            </p>
          </AnimatedSection>

          {/* 3x2 Grid of Modern Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ModernTestimonialCard 
              name="Narendra"
              role="Research Scholar → Industry Leader"
              testimonial="BSoft didn't just help me complete my doctoral research - they taught me methodologies I use daily as a research director. My thesis became 5 published papers, secured a top institution position, and launched my consulting career. The ROI? Immeasurable career transformation!"
              delay={400}
            />
            <ModernTestimonialCard 
              name="Hari Krishna"
              role="Student → Startup Founder"
              testimonial="My 'impossible' startup idea needed technical validation. BSoft's team built a working prototype that secured $2M in Series A funding. From college project to tech entrepreneur - they didn't just build my product, they built my future!"
              delay={600}
            />
            <ModernTestimonialCard 
              name="Dr. Navaneeth"
              role="Clinician → Medical Researcher"
              testimonial="Transitioning from clinical practice to medical research seemed like starting over. BSoft guided my first research paper to publication in a top-tier journal. Now I'm a keynote speaker at international conferences. They made the impossible inevitable!"
              delay={800}
            />
            <ModernTestimonialCard 
              name="Vyshnavi"
              role="Marketing Executive → VP of Growth"
              testimonial="BSoft helped me develop a digital marketing strategy that delivered 400% ROI and caught executive attention. Six months later, I was promoted to VP of Growth. They don't just deliver projects - they accelerate careers!"
              delay={1000}
            />
            <ModernTestimonialCard 
              name="Ruchitha"
              role="Traditional Business → Digital Pioneer"
              testimonial="My 20-year traditional business was struggling until BSoft implemented our digital transformation. Revenue tripled in 18 months, and we're now the industry leader. They didn't just modernize our business - they revolutionized it!"
              delay={1200}
            />
            <ModernTestimonialCard 
              name="Indra"
              role="Career Switcher → Fortune 500 Executive"
              testimonial="Changing careers at 35 felt risky until BSoft helped build a data science portfolio that showcased my potential. Landed my dream role at a Fortune 500 company with a 60% salary increase. Best investment I ever made!"
              delay={1400}
            />
          </div>

          {/* Enhanced Trust Badge */}
          <AnimatedSection delay={1600} className="text-center mt-16">
            <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="text-gray-800 font-bold text-lg">4.9/5 from 200+ Life-Changing Reviews</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Enhanced Stats */}
          <AnimatedSection delay={1800} className="text-center mt-12">
            <div className="flex justify-center items-center space-x-12 text-gray-600">
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">500+</div>
                <div className="text-sm font-medium">Success Stories</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">200+</div>
                <div className="text-sm font-medium">Dream Achievers</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">98%</div>
                <div className="text-sm font-medium">Success Rate</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-20 overflow-hidden bg-gradient-to-br from-white to-blue-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <AnimatedSection className="lg:w-1/2" direction="left" delay={200}>
              <div className="w-full max-w-md mx-auto lg:max-w-none">
                <div className="bg-gradient-to-br from-green-400 to-teal-400 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <img
                    src="/aboutloop.jpg"
                    alt="Where Every Vision Finds Its Voice"
                    className="w-full h-auto rounded-xl hover:scale-105 transition-transform duration-700"
                  />
                  <div className="mt-6 text-center">
                    <p className="text-gray-800 font-bold text-lg">Innovation Without Boundaries</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection className="lg:w-1/2 lg:pl-8" direction="right" delay={400}>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight" style={gradientTextStyle}>
                Where Every Vision Finds Its Voice
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                At BSoft, we believe that innovation knows no boundaries. Whether you're a student pushing academic frontiers, a professional advancing your field, an entrepreneur disrupting industries, or an individual pursuing a personal passion - we create the environment where your expertise flourishes and your impact multiplies.
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="font-bold text-yellow-600 text-lg">Your success is our shared mission.</span>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer spacer */}
      <div className="flex-grow" />
    </div>
  );
}