"use client";

import { useEffect, useState, useRef } from 'react';

export function ContactSection() {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [activeField, setActiveField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const socialLinks = [
    {
      name: "Twitter",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
      color: "from-blue-400 to-sky-500",
      url: "#"
    },
    {
      name: "LinkedIn",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      color: "from-blue-600 to-blue-800",
      url: "#"
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-500",
      url: "#"
    }
  ];

  const contactInfo = [
    {
      type: "email",
      label: "Email",
      value: "hello@flowbox.com",
      href: "mailto:hello@flowbox.com",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      type: "phone",
      label: "Phone",
      value: "+1 (234) 567-890",
      href: "tel:+1234567890",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      )
    },
    {
      type: "location",
      label: "Office",
      value: "123 Business Street\nSan Francisco, CA 94102\nUnited States",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  // Frame animation
  useEffect(() => {
    let animationId: number;
    let lastTime = 0;
    const interval = 1000 / 60;

    const animate = (time: number) => {
      if (time - lastTime > interval) {
        setAnimationFrame(prev => (prev + 1) % 120);
        lastTime = time;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate success
    setSubmitStatus('success');
    setIsSubmitting(false);
    
    // Reset form after success
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset status after 3 seconds
    setTimeout(() => {
      setSubmitStatus('idle');
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const styles = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-8px) rotate(1deg); }
      66% { transform: translateY(-4px) rotate(-0.5deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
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
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.05); }
    }
    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    @keyframes inputGlow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.5); }
      50% { box-shadow: 0 0 0 4px rgba(59, 130, 246, 0); }
    }
    @keyframes successCheck {
      0% { transform: scale(0); opacity: 0; }
      50% { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    .animate-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
      animation: shimmer 3s infinite linear;
    }
    .animate-slideInLeft {
      animation: slideInLeft 0.7s ease-out forwards;
    }
    .animate-slideInRight {
      animation: slideInRight 0.7s ease-out forwards;
    }
    .animate-fadeInUp {
      animation: fadeInUp 0.6s ease-out forwards;
    }
    .animate-pulse {
      animation: pulse 2s ease-in-out infinite;
    }
    .animate-gradient-shift {
      background-size: 200% 200%;
      animation: gradientShift 3s ease infinite;
    }
    .animate-bounce {
      animation: bounce 1s ease-in-out infinite;
    }
    .animate-input-glow {
      animation: inputGlow 2s ease-in-out infinite;
    }
    .animate-success-check {
      animation: successCheck 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .parallax-layer {
      transform: translate(
        calc(var(--mouse-x) * var(--parallax-speed) * 1px),
        calc(var(--mouse-y) * var(--parallax-speed) * 1px)
      );
      transition: transform 0.1s linear;
    }
  `;

  const getFloatOffset = (index: number) => {
    return Math.sin(animationFrame * 0.04 + index) * 5;
  };

  return (
    <>
      <style jsx>{styles}</style>
      <section 
        ref={sectionRef}
        className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating shapes */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute border ${i % 2 === 0 ? 'border-blue-200/20' : 'border-purple-200/20'} rounded-full animate-float`}
              style={{
                width: `${40 + i * 20}px`,
                height: `${40 + i * 20}px`,
                left: `${10 + i * 10}%`,
                top: `${20 + Math.sin(i) * 40}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${8 + i * 2}s`,
                '--mouse-x': mousePosition.x,
                '--mouse-y': mousePosition.y,
                '--parallax-speed': 5 + i * 2,
              } as React.CSSProperties}
            />
          ))}
          
          {/* Gradient orbs */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float parallax-layer" />
          <div 
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float parallax-layer" 
            style={{ 
              animationDelay: '1s',
              '--parallax-speed': 15,
            } as React.CSSProperties}
          />
        </div>

        <div className={isVisible ? 'animate-fadeInUp' : 'opacity-0'}>
          <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-sm rounded-[3rem] p-6 md:p-8 lg:p-16 shadow-2xl border border-white/20 relative overflow-hidden">
            {/* Success message overlay */}
            {submitStatus === 'success' && (
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/95 to-green-600/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 z-20 animate-fadeInUp">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 animate-success-check">
                  <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-white/90 text-center max-w-md">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
              {/* Left Content */}
              <div className={isVisible ? 'animate-slideInLeft' : 'opacity-0'}>
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
                    Get in <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]">Touch</span>
                  </h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-shimmer mb-6" />
                  <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                    Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                  </p>
                </div>
                
                <div className="space-y-6 md:space-y-8">
                  {contactInfo.map((info, index) => (
                    <div 
                      key={info.type}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-white to-gray-50 hover:from-blue-50 hover:to-cyan-50 transition-all duration-500 group cursor-pointer transform hover:-translate-y-1"
                      style={{
                        transform: `translateY(${getFloatOffset(index)}px)`,
                        animationDelay: `${0.1 + index * 0.1}s`,
                        animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none',
                      }}
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                          {info.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm md:text-base mb-1 group-hover:text-blue-600 transition-colors duration-300">
                          {info.label}
                        </h4>
                        {info.href ? (
                          <a 
                            href={info.href}
                            className="text-neutral-600 text-sm md:text-base hover:text-blue-600 transition-colors duration-300 group-hover:underline"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-neutral-600 text-sm md:text-base whitespace-pre-line">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Social Links */}
                  <div className="pt-6">
                    <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
                    <div className="flex gap-3">
                      {socialLinks.map((social, index) => (
                        <a
                          key={social.name}
                          href={social.url}
                          className={`relative group w-12 h-12 rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2`}
                          style={{
                            animationDelay: `${0.4 + index * 0.1}s`,
                            animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none',
                          }}
                        >
                          <div className="text-white z-10">
                            {social.icon}
                          </div>
                          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          
                          {/* Tooltip */}
                          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                            {social.name}
                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-black rotate-45" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <form 
                onSubmit={handleSubmit}
                className={`space-y-6 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}
                style={{ animationDelay: '0.2s' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setActiveField('name')}
                        onBlur={() => setActiveField(null)}
                        className={`w-full px-4 py-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border-2 ${
                          activeField === 'name' 
                            ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                            : 'border-gray-200'
                        } focus:outline-none transition-all duration-300`}
                        placeholder="Your name"
                        required
                      />
                      {activeField === 'name' && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 animate-input-glow" />
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setActiveField('email')}
                        onBlur={() => setActiveField(null)}
                        className={`w-full px-4 py-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border-2 ${
                          activeField === 'email' 
                            ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                            : 'border-gray-200'
                        } focus:outline-none transition-all duration-300`}
                        placeholder="your@email.com"
                        required
                      />
                      {activeField === 'email' && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 animate-input-glow" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="subject" className="block mb-2 text-sm font-medium text-gray-700">
                    Subject
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setActiveField('subject')}
                      onBlur={() => setActiveField(null)}
                      className={`w-full px-4 py-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border-2 ${
                        activeField === 'subject' 
                          ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                          : 'border-gray-200'
                      } focus:outline-none transition-all duration-300`}
                      placeholder="How can we help?"
                      required
                    />
                    {activeField === 'subject' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 animate-input-glow" />
                    )}
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setActiveField('message')}
                      onBlur={() => setActiveField(null)}
                      rows={4}
                      className={`w-full px-4 py-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border-2 ${
                        activeField === 'message' 
                          ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                          : 'border-gray-200'
                      } focus:outline-none transition-all duration-300 resize-none`}
                      placeholder="Tell us more about your inquiry..."
                      required
                    />
                    {activeField === 'message' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 animate-input-glow" />
                    )}
                  </div>
                </div>

                <div className="relative group">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-full hover:shadow-2xl transition-all duration-500 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    
                    {/* Text and loading spinner */}
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      {isSubmitting ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </span>
                    
                    {/* Hover gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </button>
                  
                  {/* Floating particles on hover */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full animate-float"
                        style={{
                          left: `${10 + i * 25}%`,
                          top: '30%',
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: `${1.5 + i * 0.3}s`
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Form status */}
                {submitStatus === 'error' && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                    Oops! Something went wrong. Please try again.
                  </div>
                )}

                {/* Privacy note */}
                <p className="text-gray-500 text-xs text-center pt-4">
                  By submitting this form, you agree to our privacy policy. We'll never share your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}