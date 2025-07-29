import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Target,
  // TrendingUp,
  Box,
  Waypoints,
  BarChart3,
  PieChart,
  // LineChart,
} from "lucide-react";

export default function AboutUs() {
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
        .gradient-bg {
          background: linear-gradient(135deg, #f8fafc 0%, #e2f4ff 50%, #cce7ff 100%);
        }

        .gradient-hero {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 25%, #e2f4ff 75%, #cce7ff 100%);
        }

        /* Glassmorphism effects */
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        /* Asymmetric shape for team photos */
        .asymmetric-squircle {
          border-radius: 60px 8px 60px 8px;
        }

        .asymmetric-squircle-blue {
          background: linear-gradient(145deg, #dbeafe, #bfdbfe);
        }

        .asymmetric-squircle-green {
          background: linear-gradient(145deg, #dcfce7, #bbf7d0);
        }

        .asymmetric-squircle-purple {
          background: linear-gradient(145deg, #f3e8ff, #e9d5ff);
        }
      `}</style>

      <div className="flex min-h-screen flex-col overflow-hidden">
        <main className="flex-1">
          {/* Modern Hero Section */}
          <section className="relative py-2 w-full gradient-hero min-h-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 items-center min-h-auto">
                {/* Left Content */}
                <div
                  data-animate-id="hero-content"
                  className={`space-y-8 animate-on-scroll ${
                    isVisible("hero-content") ? "animate-fade-in-left" : ""
                  }`}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100">
                    <span className="text-blue-600 text-sm font-medium">
                      ✨ Founded by innovators
                    </span>
                  </div>

                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="text-slate-800">The Team That Turns</span>
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      Dreams Into Reality
                    </span>
                  </h1>

                  <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                    Founded by innovators, trusted by dreamers worldwide. We
                    understand that every extraordinary achievement starts with
                    a bold vision and the right support team.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button onClick={() => navigate("/services")} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg">
                      Our Services <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      onClick={() => navigate("/contact")}
                      variant="outline"
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>

                {/* Right Side - Hero with Floating Elements */}
                <div
                  data-animate-id="hero-image"
                  className={`relative animate-on-scroll ${
                    isVisible("hero-image")
                      ? "animate-fade-in-right animation-delay-200"
                      : ""
                  }`}
                >
                  <div className="relative w-full h-[600px] flex items-center justify-center">
                    {/* Central Hero Image */}
                    <div className="relative z-10">
                      <img
                        src="/abouthero.png"
                        alt="BSoft Success Team"
                        className="w-80 h-96 object-cover rounded-3xl shadow-2xl"
                      />
                    </div>

                    {/* Floating Dashboard Elements */}
                    <div className="absolute top-12 left-8 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-semibold text-slate-700">
                          500+ Success Stories
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-24 right-4 glass-card p-6 rounded-2xl shadow-xl animate-float-slow z-20">
                      <div className="text-center">
                        <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-slate-800">
                          98%
                        </div>
                        <div className="text-xs text-slate-600">
                          Success Rate
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-16 left-12 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                      <div className="flex items-center space-x-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-slate-700">
                          24/7 Expert Support
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-32 right-8 glass-card p-5 rounded-2xl shadow-xl animate-float-slow z-20">
                      <PieChart className="w-6 h-6 text-blue-600 mb-2" />
                      <div className="text-lg font-bold text-slate-800">
                        2,648
                      </div>
                      <div className="text-xs text-slate-600">
                        Dream Achievers
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Section - Modern Cards */}
          <section className="py-8 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div
                  data-animate-id="about-content"
                  className={`animate-on-scroll ${
                    isVisible("about-content") ? "animate-slide-in-up" : ""
                  }`}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6">
                    <span className="text-blue-600 text-sm font-medium">
                      🎯 More Than Service Providers
                    </span>
                  </div>

                  <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                    We're Your{" "}
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      Success Partners
                    </span>
                  </h2>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    What began as passionate problem-solvers helping peers has
                    evolved into a comprehensive success ecosystem. We've
                    empowered students, entrepreneurs, professionals, and
                    businesses to achieve extraordinary results.
                  </p>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Our mission: democratize success by making expert guidance
                    and professional support accessible to anyone with a dream.
                    Every project becomes a catalyst for greater achievements.
                  </p>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border-l-4 border-blue-500">
                    <p className="text-blue-800 font-semibold text-lg">
                      We don't just deliver work - we deliver confidence,
                      knowledge, and the momentum you need to reach new heights.
                    </p>
                  </div>
                </div>

                <div
                  data-animate-id="about-image"
                  className={`relative animate-on-scroll ${
                    isVisible("about-image")
                      ? "animate-bounce-in animation-delay-200"
                      : ""
                  }`}
                >
                  {/* Modern Card Layout */}
                  <div className="relative">
                    {/* Main Feature Card */}
                    <div className="glass-card rounded-3xl p-8 shadow-2xl">
                      <img
                        src="/abouthero.png"
                        alt="BSoft Success Team"
                        className="w-full h-64 object-cover rounded-2xl mb-6"
                      />
                      <h3 className="text-xl font-bold text-slate-800 mb-3">
                        Innovation Without Boundaries
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        Creating environments where expertise flourishes and
                        dreams become reality.
                      </p>
                    </div>

                    {/* Floating Success Card */}
                    <div className="absolute -top-8 -right-8 glass-card rounded-2xl p-6 shadow-xl animate-float">
                      <img
                        src="/success story.jpg"
                        alt="Success Story"
                        className="w-32 h-24 object-cover rounded-xl mb-4"
                      />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-slate-800">
                          500+
                        </div>
                        <div className="text-sm text-slate-600">
                          Success Stories
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Impact Section - Modern Dashboard Style */}
          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div
                  data-animate-id="impact-image"
                  className={`relative animate-on-scroll ${
                    isVisible("impact-image") ? "animate-rotate-in" : ""
                  }`}
                >
                  {/* Dashboard-style Layout */}
                  <div className="relative">
                    <div className="glass-card rounded-3xl p-1 shadow-2xl">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-2">
                          <img
                            src="/aboutloop.jpg"
                            alt="Innovation Loop"
                            className="w-full h-fit object-cover rounded-2xl"
                          />
                        </div>
                        {/* <div className="bg-blue-50 rounded-xl p-4 text-center">
                          <LineChart className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <div className="text-lg font-bold text-slate-800">Growth</div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-4 text-center">
                          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <div className="text-lg font-bold text-slate-800">Results</div>
                        </div> */}
                      </div>
                    </div>

                    {/* Floating Analytics Card */}
                    <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl px-1 pt-1 shadow-xl animate-float-slow">
                      <img
                        src="/everything.jpg"
                        alt="Professional Tools"
                        className="w-24 h-16 object-cover rounded-lg mb-2"
                      />
                      {/* <div className="text-sm font-semibold text-slate-700">
                        All-in-One Solution
                      </div> */}
                    </div>
                  </div>
                </div>

                <div
                  data-animate-id="impact-content"
                  className={`animate-on-scroll ${
                    isVisible("impact-content")
                      ? "animate-fade-in-right animation-delay-400"
                      : ""
                  }`}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full border border-green-100 mb-6">
                    <span className="text-green-600 text-sm font-medium">
                      🚀 Where Every Vision Finds Its Voice
                    </span>
                  </div>

                  <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                    Innovation Knows{" "}
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      No Boundaries
                    </span>
                  </h2>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    At BSoft, we believe that innovation knows no boundaries.
                    Whether you're a student pushing academic frontiers, a
                    professional advancing your field, an entrepreneur
                    disrupting industries, or an individual pursuing a personal
                    passion - we create the environment where your expertise
                    flourishes.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Box className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">
                        Innovation Without Boundaries
                      </span>
                    </div>
                    <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">
                      <div className="bg-blue-600 p-3 rounded-xl">
                        <Waypoints className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800 text-lg">
                        Your Success is Our Mission
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Leadership Team - Modern SaaS Style */}
          <section className="py-10 gradient-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="team-header"
                className={`text-center mb-16 animate-on-scroll ${
                  isVisible("team-header") ? "animate-fade-in-up" : ""
                }`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-white/80 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">
                    👥 Meet Our Leadership Team
                  </span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Visionary{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Leaders
                  </span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  Visionary leaders who've built BSoft from the ground up. Our
                  founders bring decades of industry experience and a passion
                  for transforming dreams into reality.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Founder */}
                <div
                  data-animate-id="team-1"
                  className={`text-center animate-on-scroll ${
                    isVisible("team-1") ? "animate-scale-in" : ""
                  }`}
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 mx-auto asymmetric-squircle asymmetric-squircle-blue overflow-hidden shadow-xl border-4 border-white">
                        <img
                          src="/founder.jpg"
                          alt="Company Founder"
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback = e.currentTarget
                              .nextElementSibling as HTMLElement;
                            if (fallback) {
                              fallback.style.display = "flex";
                            }
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-blue-500">
                          <span className="text-2xl font-bold text-white">
                            SF
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      Saskia Founder
                    </h3>
                    <p className="text-slate-600 font-medium text-sm mb-4">
                      Founder
                    </p>
                    <div className="bg-blue-50 rounded-xl p-3">
                      <p className="text-blue-700 text-sm">
                        Serial entrepreneur with 15+ years in tech innovation.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CEO */}
                <div
                  data-animate-id="team-2"
                  className={`text-center animate-on-scroll ${
                    isVisible("team-2") ? "animate-scale-in" : ""
                  }`}
                  style={{ animationDelay: "0.4s" }}
                >
                  <div className="glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 mx-auto asymmetric-squircle asymmetric-squircle-green overflow-hidden shadow-xl border-4 border-white">
                        <img
                          src="/ceo.jpg"
                          alt="Company CEO"
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback = e.currentTarget
                              .nextElementSibling as HTMLElement;
                            if (fallback) {
                              fallback.style.display = "flex";
                            }
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-green-500">
                          <span className="text-2xl font-bold text-white">
                            SW
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      Shayne Wallace
                    </h3>
                    <p className="text-slate-600 font-medium text-sm mb-4">
                      CEO
                    </p>
                    <div className="bg-green-50 rounded-xl p-3">
                      <p className="text-green-700 text-sm">
                        Strategic leader driving company growth and innovation.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTO */}
                <div
                  data-animate-id="team-3"
                  className={`text-center animate-on-scroll ${
                    isVisible("team-3") ? "animate-scale-in" : ""
                  }`}
                  style={{ animationDelay: "0.6s" }}
                >
                  <div className="glass-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 mx-auto asymmetric-squircle asymmetric-squircle-purple overflow-hidden shadow-xl border-4 border-white">
                        <img
                          src="/cto.jpg"
                          alt="Company CTO"
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback = e.currentTarget
                              .nextElementSibling as HTMLElement;
                            if (fallback) {
                              fallback.style.display = "flex";
                            }
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-purple-500">
                          <span className="text-2xl font-bold text-white">
                            NA
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      Niko Anderson
                    </h3>
                    <p className="text-slate-600 font-medium text-sm mb-4">
                      CTO
                    </p>
                    <div className="bg-purple-50 rounded-xl p-3">
                      <p className="text-purple-700 text-sm">
                        Tech visionary leading cutting-edge solutions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team CTA */}
              <div
                data-animate-id="team-cta"
                className={`text-center mt-16 animate-on-scroll ${
                  isVisible("team-cta")
                    ? "animate-fade-in-up animation-delay-800"
                    : ""
                }`}
              >
                <div className="glass-card rounded-3xl p-12 shadow-2xl max-w-3xl mx-auto">
                  <h3 className="text-3xl font-bold text-slate-800 mb-4">
                    Ready to Work with Us?
                  </h3>
                  <p className="text-lg text-slate-600 mb-8">
                    Join hundreds of successful individuals who've transformed
                    their visions into reality with our expert guidance.
                  </p>
                  <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-lg">
                    Start Your Success Story
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section - Modern Grid */}
          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-animate-id="testimonials-header"
                className={`text-center mb-16 animate-on-scroll ${
                  isVisible("testimonials-header") ? "animate-fade-in-up" : ""
                }`}
              >
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6">
                  <span className="text-blue-600 text-sm font-medium">
                    ⭐ Success Stories
                  </span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                  Stories That{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Inspire Greatness
                  </span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  From students to executives, from researchers to entrepreneurs
                  - discover how BSoft has transformed lives, careers, and
                  entire industries.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {/* Testimonials with modern card design */}
                {[
                  {
                    name: "Narendra",
                    role: "Research Scholar → Industry Leader",
                    content:
                      "BSoft didn't just help me complete my doctoral research - they taught me methodologies I use daily as a research director. My thesis became 5 published papers, secured a top institution position, and launched my consulting career.",
                    initial: "N",
                    delay: "0.1s",
                  },
                  {
                    name: "Hari Krishna",
                    role: "Student → Startup Founder",
                    content:
                      "My 'impossible' startup idea needed technical validation. BSoft's team built a working prototype that secured $2M in Series A funding. They didn't just build my product, they built my future!",
                    initial: "H",
                    delay: "0.2s",
                  },
                  {
                    name: "Dr. Navaneeth",
                    role: "Clinician → Medical Researcher",
                    content:
                      "Transitioning from clinical practice to medical research seemed like starting over. BSoft guided my first research paper to publication in a top-tier journal. They made the impossible inevitable!",
                    initial: "D",
                    delay: "0.3s",
                  },
                  {
                    name: "Vyshnavi",
                    role: "Marketing Executive → VP of Growth",
                    content:
                      "BSoft helped me develop a digital marketing strategy that delivered 400% ROI and caught executive attention. Six months later, I was promoted to VP of Growth.",
                    initial: "V",
                    delay: "0.4s",
                  },
                  {
                    name: "Ruchitha",
                    role: "Traditional Business → Digital Pioneer",
                    content:
                      "My 20-year traditional business was struggling until BSoft implemented our digital transformation. Revenue tripled in 18 months, and we're now the industry leader.",
                    initial: "R",
                    delay: "0.5s",
                  },
                  {
                    name: "Indra",
                    role: "Career Switcher → Fortune 500 Executive",
                    content:
                      "Changing careers at 35 felt risky until BSoft helped build a data science portfolio that showcased my potential. Landed my dream role with a 60% salary increase.",
                    initial: "I",
                    delay: "0.6s",
                  },
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    data-animate-id={`testimonial-${index}`}
                    className={`glass-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-on-scroll ${
                      isVisible(`testimonial-${index}`)
                        ? "animate-scale-in"
                        : ""
                    }`}
                    style={{ animationDelay: testimonial.delay }}
                  >
                    <div className="mb-6">
                      {/* <div className="text-blue-500 text-5xl font-light">
                        "
                      </div> */}
                      <p className="text-slate-600 leading-relaxed">
                        {testimonial.content}
                      </p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                        {testimonial.initial}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">
                          {testimonial.name}
                        </h4>
                        <p className="text-blue-600 text-sm font-medium">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats Section */}
              <div
                data-animate-id="testimonials-stats"
                className={`animate-on-scroll ${
                  isVisible("testimonials-stats")
                    ? "animate-fade-in-up animation-delay-700"
                    : ""
                }`}
              >
                <div className="glass-card rounded-3xl p-12 shadow-2xl">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center px-6 py-3 bg-yellow-50 rounded-full border border-yellow-200">
                      <div className="flex mr-3">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-5 h-5 text-yellow-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-slate-800 font-semibold">
                        4.9/5 from 200+ Life-Changing Reviews
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-8 text-center">
                    <div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                        500+
                      </div>
                      <div className="text-slate-600 font-medium">
                        Success Stories
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                        200+
                      </div>
                      <div className="text-slate-600 font-medium">
                        Dream Achievers
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                        98%
                      </div>
                      <div className="text-slate-600 font-medium">
                        Success Rate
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
