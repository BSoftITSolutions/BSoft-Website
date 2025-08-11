import { useState, useEffect } from "react";
import React, { useRef } from 'react';
import emailjs from "@emailjs/browser";
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { MapPin, Phone, Mail, Clock, Send, User, MessageCircle, Smartphone, CheckCircle, Star, HeartHandshake, Zap, Award, ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
    const form = useRef<HTMLFormElement>(null);
    // const heroRef = useRef<HTMLDivElement>(null);
    const getInTouchRef = useRef<HTMLElement>(null);
    const contactFormRef = useRef<HTMLElement>(null);
    const statsRef = useRef<HTMLElement>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState({ success: false, message: "" });
    const [visibleMap, setVisibleMap] = useState<{ [key: string]: boolean }>({});

    const observerRef = useRef<IntersectionObserver | null>(null);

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

    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const el = document.querySelector(location.hash);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [location]);

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormStatus({ success: false, message: "" });

        // Get form data and add additional information
        const formData = new FormData(form.current as HTMLFormElement);
        const now = new Date();

        // Prepare enhanced data for email and Google Sheets
        const emailData = {
            from_name: formData.get('from_name') as string,
            from_email: formData.get('from_email') as string,
            from_mobile: formData.get('from_mobile') as string,
            message: formData.get('message') as string,
            submission_date: now.toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            submission_time: now.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            }),
            website_url: window.location.href,
            page_source: 'BSoft IT Solutions - Contact Page',
            inquiry_type: 'General Inquiry',
            priority: 'Normal',
            company_name: 'BSoft IT Solutions',
            company_email: 'bsoftitsolutions@gmail.com',
            company_phone: '+91 7989653304'
        };

        // Track what succeeded/failed
        let emailSent = false;
        let dataSaved = false;

        try {
            // 1. Save to Google Sheets first
            const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzZoA7atv5qX4joDiK9aS7i_tPuIcaUEWisA8IrBJmvQZA-_t_bm4VkT5XCDh1SkMjS/exec';

            try {
                console.log('Saving to Google Sheets...');
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(emailData)
                });

                dataSaved = true;
                console.log('Data sent to Google Sheets successfully');
            } catch (sheetsError) {
                console.error('Google Sheets error:', sheetsError);
            }

            // 2. Send main notification email
            try {
                console.log('Sending notification email...');
                await emailjs.send('service_iw0se5c', 'template_kxbq5qo', emailData, {
                    publicKey: '1wJ4HsLzA21F2fTbz',
                });
                emailSent = true;
                console.log('Main notification email sent successfully!');
            } catch (emailError) {
                console.error('Email sending failed:', emailError);
            }

            // 3. Send auto-reply email to user
            try {
                console.log('Sending auto-reply email...');
                await emailjs.send('service_iw0se5c', 'template_0wjm1en', emailData, {
                    publicKey: '1wJ4HsLzA21F2fTbz',
                });
                console.log('Auto-reply email sent successfully!');
            } catch (autoReplyError) {
                console.log('Auto-reply failed:', autoReplyError);
            }

            // 4. Show success message based on what worked
            if (emailSent && dataSaved) {
                setFormStatus({
                    success: true,
                    message: "🎉 Perfect! Your message has been sent successfully and saved to our records. We'll get back to you within 24 hours. Please check your email for a confirmation."
                });
            } else if (emailSent) {
                setFormStatus({
                    success: true,
                    message: "✅ Your message has been sent successfully! We'll get back to you within 24 hours. Please check your email for a confirmation."
                });
            } else if (dataSaved) {
                setFormStatus({
                    success: true,
                    message: "✅ Your message has been received and saved. We'll get back to you within 24 hours."
                });
            } else {
                throw new Error('Both email and data saving failed');
            }

            // Clear the form on success
            if (form.current) form.current.reset();

        } catch (error) {
            console.error('Complete failure:', error);
            setFormStatus({
                success: false,
                message: "❌ Sorry, there was an error processing your message. Please try again or contact us directly at bsoftitsolutions@gmail.com"
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Visit Our Office",
            content: "Hyderabad, Telangana, India",
            description: "Our innovation hub in the heart of India's tech city"
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Call Us Anytime",
            content: "+91 7989653304",
            description: "24/7 support for all your queries"
        },
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email Us",
            content: "bsoftitsolutions@gmail.com",
            description: "We respond within 24 hours"
        }
    ];

    const stats = [
        { number: "500+", label: "Projects Completed", icon: <Award className="w-6 h-6" /> },
        { number: "200+", label: "Happy Clients", icon: <HeartHandshake className="w-6 h-6" /> },
        { number: "24/7", label: "Support Available", icon: <Clock className="w-6 h-6" /> },
        { number: "98%", label: "Success Rate", icon: <Star className="w-6 h-6" /> }
    ];

    // const socialLinks = [
    //     {
    //         name: "LinkedIn",
    //         href: "#",
    //         icon: (
    //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //                 <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
    //             </svg>
    //         )
    //     },
    //     {
    //         name: "Twitter",
    //         href: "#",
    //         icon: (
    //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //                 <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
    //             </svg>
    //         )
    //     },
    //     {
    //         name: "Instagram",
    //         href: "#",
    //         icon: (
    //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //                 <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    //             </svg>
    //         )
    //     },
    //     {
    //         name: "Facebook",
    //         href: "#",
    //         icon: (
    //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //                 <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
    //             </svg>
    //         )
    //     }
    // ];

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
                    {/* Modern Hero Section - Same as Services Page */}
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
                                        <span className="text-blue-600 text-xs md:text-sm 2xl:text-xl  font-medium">📞 Ready to Connect?</span>
                                    </div>
                                    
                                    <h1 className="text-heading hero-title">
                                        <span className="text-slate-800">Let's Turn Your </span><br />
                                        <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Vision Into Reality</span>
                                    </h1>
                                    
                                    <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl text-slate-600 leading-relaxed max-w-4xl content-text">
                                        Ready to start your next breakthrough project? Whether it's academic research, business innovation, or technical excellence - our expert team is here to make it happen.
                                    </p>
                                    
                                    <div className="flex flex-row gap-4 pt-4">
                                        <Button 
                                            onClick={() => contactFormRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                            className="bg-blue-600 hover:bg-blue-700 text-white md:px-6 md:py-3 md:text-sm px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 lg:text-lg xl:text-lg"
                                        >
                                            Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                                        </Button>
                                        <Button 
                                            onClick={() => getInTouchRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                            variant="outline" 
                                            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white md:px-6 md:py-3 md:text-sm px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 lg:text-lg xl:text-lg"
                                        >
                                            Get In Touch
                                        </Button>
                                    </div>
                                </div>

                                {/* Right Side - Hero with Floating Elements */}
                                <div
                                    data-animate-id="hero-image"
                                    className={`relative animate-on-scroll ${isVisible('hero-image') ? 'animate-fade-in-right animation-delay-200' : ''}`}
                                >
                                    <div className="relative w-full flex items-center justify-center">
                                        {/* Central Hero Image */}
                                        <div className="relative z-10">
                                            <img
                                                src="/contact.png"
                                                alt="BSoft Contact Excellence"
                                                className="w-full h-[600px] object-cover hidden md:block"
                                            />
                                        </div>

                                        {/* Floating Contact Elements */}
                                        {/* <div className="absolute top-12 left-8 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                                <span className="text-sm font-semibold text-slate-700">Available 24/7</span>
                                            </div>
                                        </div> */}

                                        {/* <div className="absolute top-24 right-4 glass-card p-6 rounded-2xl shadow-xl animate-float-slow z-20">
                                            <div className="text-center">
                                                <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                                                <div className="text-2xl font-bold text-slate-800">500+</div>
                                                <div className="text-xs text-slate-600">Happy Clients</div>
                                            </div>
                                        </div>

                                        <div className="absolute bottom-16 left-12 glass-card p-4 rounded-2xl shadow-xl animate-float z-20">
                                            <div className="flex items-center space-x-2">
                                                <Phone className="w-5 h-5 text-blue-600" />
                                                <span className="text-sm font-medium text-slate-700">Quick Response</span>
                                            </div>
                                        </div>

                                        <div className="absolute bottom-32 right-8 glass-card p-5 rounded-2xl shadow-xl animate-float-slow z-20">
                                            <Globe className="w-6 h-6 text-blue-600 mb-2" />
                                            <div className="text-lg font-bold text-slate-800">98%</div>
                                            <div className="text-xs text-slate-600">Success Rate</div>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats Section */}
                    <section
                        ref={statsRef}
                        className="py-12 bg-white border-b border-gray-100"
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {stats.map((stat, index) => (
                                    <div
                                        key={index}
                                        data-animate-id={`stat-${index}`}
                                        className={`text-center group transition-all duration-600 animate-on-scroll ${isVisible(`stat-${index}`) ? 'animate-bounce-in' : ''}`}
                                        style={{ animationDelay: `${index * 200}ms` }}
                                    >
                                        <div className="relative mb-4">
                                            <div className="w-16 h-16 bg-blue-500 bg-opacity-80 rounded-lg flex items-center justify-center text-white mx-auto shadow-lg group-hover:shadow-xl transition-shadow">
                                                {stat.icon}
                                            </div>
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                                        <div className="text-gray-600 font-medium">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Contact Info Section */}
                    <section ref={getInTouchRef} className="py-16 bg-slate-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div
                                data-animate-id="contact-header"
                                className={`text-center mb-16 animate-on-scroll ${isVisible('contact-header') ? 'animate-fade-in-up' : ''}`}
                            >
                                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6">
                                    <span className="text-blue-600 text-sm font-medium">🌟 Multiple Ways to Connect</span>
                                </div>
                                
                                <h2 className="text-heading text-slate-800 mb-6">
                                    Let's Build Something <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Amazing Together</span>
                                </h2>
                                <p className="text-subheading text-slate-600 max-w-4xl mx-auto">
                                    Choose the communication method that works best for you. Our dedicated support team is available through multiple channels to ensure you get the help you need, when you need it.
                                </p>

                                {/* Social Links */}
                                {/* <div className="flex justify-center gap-4 mt-8">
                                    {socialLinks.map((social) => (
                                        <Link
                                            key={social.name}
                                            to={social.href}
                                            className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 bg-opacity-80 flex items-center justify-center text-white hover:scale-110 hover:shadow-lg transition-all duration-300"
                                            title={social.name}
                                        >
                                            {social.icon}
                                        </Link>
                                    ))}
                                </div> */}
                            </div>

                            {/* Contact Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                                {contactInfo.map((info, index) => (
                                    <div
                                        key={index}
                                        data-animate-id={`contact-card-${index}`}
                                        className={`glass-service-card rounded-3xl p-8 shadow-xl service-card-hover animate-on-scroll ${isVisible(`contact-card-${index}`) ? 'animate-scale-in' : ''}`}
                                        style={{ animationDelay: `${index * 200}ms` }}
                                    >
                                        <div className="text-center">
                                            {/* Icon */}
                                            <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 bg-opacity-80 flex items-center justify-center text-white shadow-lg">
                                                {info.icon}
                                            </div>

                                            <h3 className="text-2xl font-bold text-slate-800 mb-4">
                                                {info.title}
                                            </h3>

                                            <p className="text-slate-600 mb-4 text-lg font-semibold">
                                                {info.content}
                                            </p>

                                            <div className="bg-blue-50 rounded-xl p-4">
                                                <p className="text-blue-700 text-sm font-medium">{info.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Contact Form Section */}
                    <section id="contact-form" ref={contactFormRef} className="py-16 gradient-services">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="max-w-6xl mx-auto">
                                <div
                                    data-animate-id="form-header"
                                    className={`text-center mb-12 animate-on-scroll ${isVisible('form-header') ? 'animate-fade-in-up' : ''}`}
                                >
                                    <div className="inline-flex items-center px-4 py-2 bg-white/80 rounded-full border border-blue-100 mb-6">
                                        <span className="text-blue-600 text-sm font-medium">📝 Start Your Project</span>
                                    </div>
                                    
                                    <h2 className="text-heading text-slate-800 mb-6">
                                        Ready to Transform Your <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Vision?</span>
                                    </h2>
                                    <p className="text-subheading text-slate-600 max-w-2xl mx-auto">
                                        Tell us about your project and let our experts craft the perfect solution for your needs.
                                    </p>
                                </div>

                                <div
                                    data-animate-id="contact-form"
                                    className={`glass-service-card rounded-3xl overflow-hidden shadow-2xl animate-on-scroll ${isVisible('contact-form') ? 'animate-scale-in animation-delay-200' : ''}`}
                                >
                                    <div className="grid grid-cols-1 lg:grid-cols-2">
                                        {/* Form Side */}
                                        <div className="p-8 lg:p-12">
                                            <div className="mb-8">
                                                <h3 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                                                    <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                                                        <Send className="w-3 h-3" />
                                                    </div>
                                                    Send us a message
                                                </h3>
                                                <p className="text-slate-600">We'll respond within 24 hours</p>
                                            </div>

                                            {formStatus.message && (
                                                <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 ${formStatus.success
                                                    ? 'bg-green-50 text-green-700 border border-green-200'
                                                    : 'bg-red-50 text-red-700 border border-red-200'
                                                    }`}>
                                                    {formStatus.success && <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />}
                                                    <span className="text-sm leading-relaxed">{formStatus.message}</span>
                                                </div>
                                            )}

                                            <form ref={form} onSubmit={sendEmail} className="space-y-6">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="relative">
                                                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                        <input
                                                            type="text"
                                                            name="from_name"
                                                            placeholder="Your Name"
                                                            className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-300 hover:bg-white"
                                                            required
                                                        />
                                                    </div>
                                                    <div className="relative">
                                                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                        <input
                                                            type="email"
                                                            name="from_email"
                                                            placeholder="Email Address"
                                                            className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-300 hover:bg-white"
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="relative">
                                                    <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                    <input
                                                        type="tel"
                                                        name="from_mobile"
                                                        placeholder="Phone Number"
                                                        pattern="[0-9]{10}"
                                                        className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-300 hover:bg-white"
                                                        required
                                                    />
                                                </div>

                                                <div className="relative">
                                                    <MessageCircle className="absolute left-4 top-6 text-slate-400 w-5 h-5" />
                                                    <textarea
                                                        name="message"
                                                        placeholder="Tell us about your project requirements, timeline, and any specific details..."
                                                        rows={5}
                                                        className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-300 hover:bg-white resize-none"
                                                        required
                                                    />
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 bg-opacity-80 text-white py-4 px-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                            Sending...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Send className="w-4 h-4" />
                                                            Send Message
                                                        </>
                                                    )}
                                                </button>
                                            </form>
                                        </div>

                                        {/* Info Side */}
                                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 bg-opacity-80 p-8 lg:p-12 text-white relative overflow-hidden">
                                            <div className="relative z-10">
                                                <h3 className="text-2xl font-bold mb-6">Let's Build Something Amazing Together</h3>
                                                <p className="text-blue-100 mb-8 leading-relaxed text-subheading">
                                                    Join hundreds of successful clients who've transformed their ideas into reality with our expert guidance and innovative solutions.
                                                </p>

                                                <div className="space-y-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                                            <Zap className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold mb-1">Quick Response</h4>
                                                            <p className="text-blue-100 text-sm">We respond to all inquiries within 24 hours</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                                            <Award className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold mb-1">Expert Team</h4>
                                                            <p className="text-blue-100 text-sm">Industry professionals with proven track records</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                                            <HeartHandshake className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold mb-1">Personalized Service</h4>
                                                            <p className="text-blue-100 text-sm">Tailored solutions for your unique needs</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-8 p-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl">
                                                    <h4 className="font-semibold mb-3">What happens next?</h4>
                                                    <div className="space-y-2 text-sm text-blue-100">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-2 h-2 bg-white rounded-full opacity-70"></div>
                                                            <span>We'll review your message within 24 hours</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-2 h-2 bg-white rounded-full opacity-70"></div>
                                                            <span>Schedule a consultation call</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-2 h-2 bg-white rounded-full opacity-70"></div>
                                                            <span>Create a customized project plan</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-16 gradient-bg">
                        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div
                                data-animate-id="cta-section"
                                className={`text-center animate-on-scroll ${isVisible('cta-section') ? 'animate-fade-in-up' : ''}`}
                            >
                                <div className="glass-card rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto">
                                    <div className="inline-flex items-center px-6 py-3 bg-blue-50 rounded-full border border-blue-100 mb-8">
                                        <span className="text-blue-600 text-sm font-medium">🚀 Ready to Transform Your Vision?</span>
                                    </div>
                                    
                                    <h3 className="text-heading text-slate-800 mb-6">Your Success Story Starts Here</h3>
                                    
                                    <p className="text-subheading text-slate-600 mb-8 max-w-2xl mx-auto">
                                        Join hundreds of successful individuals who've transformed their visions into reality with our expert guidance. Every project becomes a catalyst for greater achievements.
                                    </p>
                                    
                                    {/* Stats Row */}
                                    <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-blue-100">
                                        <div className="text-center">
                                            <div className="text-numeric bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">500+</div>
                                            <div className="text-slate-600 font-medium">Success Stories</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-numeric bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">50+</div>
                                            <div className="text-slate-600 font-medium">Industries Served</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-numeric bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">24/7</div>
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
    );
}