import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import React, { useRef } from 'react';
import emailjs from "@emailjs/browser";
import WhatsAppChat from "@/components/ui/WhatsAppChat";
import { MapPin, Phone, Mail, Clock, Send, User, MessageCircle, Smartphone, CheckCircle, Star, Globe, HeartHandshake, Zap, Award } from "lucide-react";

export default function ContactPage() {
    const form = useRef<HTMLFormElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const getInTouchRef = useRef<HTMLElement>(null);
    const contactFormRef = useRef<HTMLElement>(null);
    const statsRef = useRef<HTMLElement>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState({ success: false, message: "" });
    const [isVisible, setIsVisible] = useState({
        hero: false,
        getInTouch: false,
        cards: [false, false, false],
        contactForm: false,
        stats: false
    });

    const gradientTextStyle = {
        background: 'linear-gradient(135deg, #0F253A, #2563eb)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    };

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const target = entry.target;

                if (target === heroRef.current) {
                    setIsVisible(prev => ({ ...prev, hero: entry.isIntersecting }));
                } else if (target === getInTouchRef.current) {
                    if (entry.isIntersecting) {
                        setIsVisible(prev => ({ ...prev, getInTouch: true }));
                        setTimeout(() => {
                            setIsVisible(prev => ({ ...prev, cards: [true, false, false] }));
                        }, 200);
                        setTimeout(() => {
                            setIsVisible(prev => ({ ...prev, cards: [true, true, false] }));
                        }, 400);
                        setTimeout(() => {
                            setIsVisible(prev => ({ ...prev, cards: [true, true, true] }));
                        }, 600);
                    }
                } else if (target === contactFormRef.current) {
                    setIsVisible(prev => ({ ...prev, contactForm: entry.isIntersecting }));
                } else if (target === statsRef.current) {
                    setIsVisible(prev => ({ ...prev, stats: entry.isIntersecting }));
                }
            });
        }, observerOptions);

        // Observe all elements
        if (heroRef.current) observer.observe(heroRef.current);
        if (getInTouchRef.current) observer.observe(getInTouchRef.current);
        if (contactFormRef.current) observer.observe(contactFormRef.current);
        if (statsRef.current) observer.observe(statsRef.current);

        return () => observer.disconnect();
    }, []);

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
                mode: 'no-cors', // Important for frontend-only setup
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData)
            });
            
            // Note: With no-cors, we can't read the response, but if no error is thrown, it likely worked
            dataSaved = true;
            console.log('Data sent to Google Sheets successfully');
        } catch (sheetsError) {
            console.error('Google Sheets error:', sheetsError);
            // Continue anyway - we'll still send the email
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
            // Don't fail the whole process if auto-reply fails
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
            description: "Our innovation hub in the heart of India's tech city",
            color: "blue",
            gradient: "from-blue-500 to-indigo-600"
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Call Us Anytime",
            content: "+91 7989653304",
            description: "24/7 support for all your queries",
            color: "green",
            gradient: "from-green-500 to-emerald-600"
        },
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email Us",
            content: "bsoftitsolutions@gmail.com",
            description: "We respond within 24 hours",
            color: "purple",
            gradient: "from-purple-500 to-violet-600"
        }
    ];

    const stats = [
        { number: "500+", label: "Projects Completed", icon: <Award className="w-6 h-6" /> },
        { number: "200+", label: "Happy Clients", icon: <HeartHandshake className="w-6 h-6" /> },
        { number: "24/7", label: "Support Available", icon: <Clock className="w-6 h-6" /> },
        { number: "98%", label: "Success Rate", icon: <Star className="w-6 h-6" /> }
    ];

    const socialLinks = [
        {
            name: "LinkedIn",
            href: "#",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                </svg>
            ),
            color: "from-blue-600 to-blue-700"
        },
        {
            name: "Twitter",
            href: "#",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
            ),
            color: "from-sky-500 to-sky-600"
        },
        {
            name: "Instagram",
            href: "#",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
            ),
            color: "from-pink-500 to-rose-600"
        },
        {
            name: "Facebook",
            href: "#",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
            ),
            color: "from-blue-500 to-blue-600"
        }
    ];

    return (
        <>
            <div className="flex min-h-screen flex-col">
                <main className="flex-1">
                    {/* Enhanced Hero Section */}
                    <section className="relative h-[92vh] flex items-center justify-center overflow-hidden w-full">
                        {/* Background Video */}
                        <div className="absolute inset-0 z-0">
                            <video
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover brightness-75"
                            >
                                <source src="/contactus.mp4" type="video/mp4" />
                            </video>
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50 z-0"></div>

                        {/* Floating Elements */}
                        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500 opacity-20 rounded-full animate-pulse"></div>
                        <div className="absolute bottom-32 right-16 w-16 h-16 bg-purple-500 opacity-20 rounded-full animate-pulse delay-1000"></div>
                        <div className="absolute top-1/3 right-20 w-12 h-12 bg-green-500 opacity-20 rounded-full animate-pulse delay-500"></div>

                        <div
                            ref={heroRef}
                            className={`relative z-10 py-16 sm:py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <div className="max-w-4xl w-full space-y-6 text-white">
                                <div className={`transition-all duration-1000 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                    <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                                        <Globe className="w-4 h-4 mr-2" />
                                        Available 24/7 Worldwide
                                    </div>
                                </div>
                                
                                <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight transition-all duration-1000 delay-400 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                    Let's Turn Your <span className="text-[#fff04a]">Vision</span><br />Into Reality
                                </h1>
                                
                                <p className={`text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-600 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                    Ready to start your next breakthrough project? Whether it's academic research, business innovation, or technical excellence - our expert team is here to make it happen.
                                </p>

                                <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 transition-all duration-1000 delay-800 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                    <button 
                                        onClick={() => contactFormRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                        className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105"
                                    >
                                        <Send className="w-5 h-5" />
                                        Start Your Project
                                    </button>
                                    <button 
                                        onClick={() => getInTouchRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                        className="flex items-center gap-3 px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 text-white font-semibold rounded-2xl transition-all duration-300 hover:scale-105"
                                    >
                                        <MessageCircle className="w-5 h-5" />
                                        Get In Touch
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Enhanced Stats Section */}
                    <section 
                        ref={statsRef}
                        className="py-16 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden w-full"
                    >
                        <div className="absolute inset-0 bg-black opacity-10"></div>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {stats.map((stat, index) => (
                                    <div 
                                        key={index}
                                        className={`text-center text-white transition-all duration-800 delay-${index * 200} ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                    >
                                        <div className="flex justify-center mb-4">
                                            <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                                {stat.icon}
                                            </div>
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                                        <div className="text-blue-100 font-medium">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Enhanced Get In Touch Section */}
                    <section ref={getInTouchRef} className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 w-full">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className={`text-center space-y-4 mb-16 transition-all duration-800 ${isVisible.getInTouch ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <h2 className="text-4xl lg:text-5xl font-bold" style={gradientTextStyle}>
                                    Multiple Ways to Connect
                                </h2>
                                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
                                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                                    Choose the communication method that works best for you. Our dedicated support team is available through multiple channels to ensure you get the help you need, when you need it.
                                </p>
                                
                                {/* Enhanced Social Links */}
                                <div className="flex justify-center gap-4 mt-8">
                                    {socialLinks.map((social) => (
                                        <Link
                                            key={social.name}
                                            to={social.href}
                                            className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${social.color} flex items-center justify-center text-white hover:scale-110 hover:shadow-lg transition-all duration-300`}
                                            title={social.name}
                                        >
                                            {social.icon}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Enhanced Contact Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                                {contactInfo.map((info, index) => (
                                    <Card 
                                        key={index}
                                        className={`border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 overflow-hidden group ${isVisible.cards[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                    >
                                        <CardContent className="p-8 text-center relative">
                                            {/* Background Gradient */}
                                            <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                            
                                            {/* Icon */}
                                            <div className={`relative z-10 w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${info.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                                {info.icon}
                                            </div>
                                            
                                            {/* Content */}
                                            <div className="relative z-10">
                                                <h3 className="font-bold text-xl mb-3 text-gray-800">{info.title}</h3>
                                                <p className="text-gray-600 font-medium mb-2">{info.content}</p>
                                                <p className="text-gray-500 text-sm">{info.description}</p>
                                            </div>
                                            
                                            {/* Decorative Element */}
                                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-full opacity-50"></div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Enhanced Contact Form Section */}
                    <section ref={contactFormRef} className="py-20 bg-white w-full">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="max-w-4xl mx-auto">
                                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible.contactForm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                    <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={gradientTextStyle}>
                                        Ready to Start Your Project?
                                    </h2>
                                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
                                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                        Tell us about your vision and let our experts craft the perfect solution for your needs.
                                    </p>
                                </div>

                                <Card className={`border-0 shadow-2xl overflow-hidden transition-all duration-1000 delay-200 ${isVisible.contactForm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                                    <CardContent className="p-0">
                                        <div className="grid grid-cols-1 lg:grid-cols-2">
                                            {/* Form Side */}
                                            <div className="p-8 lg:p-12">
                                                <div className="mb-8">
                                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Send us a message</h3>
                                                    <p className="text-gray-600">We'll respond within 24 hours</p>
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
                                                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                                            <input
                                                                type="text"
                                                                name="from_name"
                                                                placeholder="Your Name"
                                                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all duration-300 hover:bg-white"
                                                                required
                                                            />
                                                        </div>
                                                        <div className="relative">
                                                            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                                            <input
                                                                type="email"
                                                                name="from_email"
                                                                placeholder="Email Address"
                                                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all duration-300 hover:bg-white"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="relative">
                                                        <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                                        <input
                                                            type="tel"
                                                            name="from_mobile"
                                                            placeholder="Phone Number"
                                                            pattern="[0-9]{10}"
                                                            className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all duration-300 hover:bg-white"
                                                            required
                                                        />
                                                    </div>
                                                    
                                                    <div className="relative">
                                                        <MessageCircle className="absolute left-4 top-6 text-gray-400 w-5 h-5" />
                                                        <textarea
                                                            name="message"
                                                            placeholder="Tell us about your project requirements, timeline, and any specific details..."
                                                            rows={5}
                                                            className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all duration-300 hover:bg-white resize-none"
                                                            required
                                                        />
                                                    </div>
                                                    
                                                    <button
                                                        type="submit"
                                                        className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                                        disabled={isSubmitting}
                                                    >
                                                        {isSubmitting ? (
                                                            <>
                                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                                Sending...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Send className="w-5 h-5" />
                                                                Send Message
                                                            </>
                                                        )}
                                                    </button>
                                                </form>
                                            </div>

                                            {/* Info Side */}
                                            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-8 lg:p-12 text-white relative overflow-hidden">
                                                {/* Background Elements */}
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
                                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full transform -translate-x-12 translate-y-12"></div>
                                                
                                                <div className="relative z-10">
                                                    <h3 className="text-2xl font-bold mb-6">Let's Build Something Amazing Together</h3>
                                                    <p className="text-blue-100 mb-8 leading-relaxed">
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

                                                    <div className="mt-8 p-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl">
                                                        <h4 className="font-semibold mb-3">What happens next?</h4>
                                                        <div className="space-y-2 text-sm text-blue-100">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                                                <span>We'll review your message within 24 hours</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                                                <span>Schedule a consultation call</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                                                <span>Create a customized project plan</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </section>

                    {/* Enhanced CTA Section */}
                    <section className="py-20 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden w-full">
                        <div className="absolute inset-0 bg-black opacity-20"></div>
                        <div className="absolute top-0 left-0 w-full h-full">
                            <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500 opacity-10 rounded-full animate-pulse"></div>
                            <div className="absolute bottom-20 right-20 w-24 h-24 bg-purple-500 opacity-10 rounded-full animate-pulse delay-1000"></div>
                        </div>
                        
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                            <div className="max-w-3xl mx-auto text-white">
                                <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                                    Ready to Transform Your Ideas Into Success?
                                </h2>
                                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                                    Don't let your breakthrough idea remain just a thought. Join our community of successful innovators and let's create something extraordinary together.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button 
                                        onClick={() => contactFormRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                        className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105"
                                    >
                                        Start Your Project Today
                                    </button>
                                    <button className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 text-white font-semibold rounded-2xl transition-all duration-300 hover:scale-105">
                                        Schedule Free Consultation
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </div>

             {/* Add WhatsApp Chat Component Here */}
            <WhatsAppChat />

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

                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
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

                .animate-slide-in-left {
                    animation: slideInLeft 0.8s ease-out forwards;
                }

                .animate-scale-in {
                    animation: scaleIn 0.6s ease-out forwards;
                }

                /* Custom scrollbar for form textarea */
                textarea::-webkit-scrollbar {
                    width: 4px;
                }

                textarea::-webkit-scrollbar-track {
                    background: #f1f5f9;
                    border-radius: 2px;
                }

                textarea::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 2px;
                }

                textarea::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }
            `}</style>
        </>
    );1
}