"use client";

import { useEffect, useState, useRef } from 'react';

export function ServicesSection() {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const services = [
    {
      title: "Project Management",
      description: "Plan, organize, and manage your projects with powerful tools designed to keep your team aligned and on track.",
      image: "https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-blue-500 to-cyan-500",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      stats: "95% efficiency"
    },
    {
      title: "Team Collaboration",
      description: "Connect your team with real-time messaging, file sharing, and collaborative workspaces that boost productivity.",
      image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-emerald-500 to-green-500",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      stats: "40% faster"
    },
    {
      title: "Workflow Automation",
      description: "Streamline repetitive tasks and automate your workflow to save time and reduce manual errors.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-purple-500 to-violet-500",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      stats: "70% time saved"
    },
    {
      title: "Analytics & Reporting",
      description: "Get deep insights into your team's performance with comprehensive analytics and customizable reports.",
      image: "https://images.unsplash.com/photo-1620034820336-106a6bd3299a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-orange-500 to-amber-500",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      stats: "360° visibility"
    },
  ];

  // Frame animation
  useEffect(() => {
    let animationId: number;
    let lastTime = 0;
    const interval = 1000 / 60; // 60fps

    const animate = (time: number) => {
      if (time - lastTime > interval) {
        setAnimationFrame(prev => (prev + 1) % 60);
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
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const styles = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-10px) rotate(1deg); }
      66% { transform: translateY(-5px) rotate(-1deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.8; transform: scale(1.05); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    .animate-float {
      animation: float 8s ease-in-out infinite;
    }
    .animate-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
      animation: shimmer 3s infinite linear;
    }
    .animate-slideInUp {
      animation: slideInUp 0.6s ease-out forwards;
    }
    .animate-pulse {
      animation: pulse 2s ease-in-out infinite;
    }
    .animate-spin-slow {
      animation: spin 20s linear infinite;
    }
    .animate-gradient-shift {
      background-size: 200% 200%;
      animation: gradientShift 3s ease infinite;
    }
    .service-enter {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    .service-enter-active {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .parallax-layer {
      transform: translate(
        calc(var(--mouse-x) * var(--parallax-speed) * 1px),
        calc(var(--mouse-y) * var(--parallax-speed) * 1px)
      );
    }
  `;

  const getFloatOffset = (index: number) => {
    return Math.sin(animationFrame * 0.05 + index) * 5;
  };

  return (
    <>
      <style>{styles}</style>
      <section 
        ref={sectionRef}
        className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating geometric shapes */}
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute w-32 h-32 border border-white/5 rounded-full animate-float"
              style={{
                left: `${20 + i * 20}%`,
                top: `${15 + i * 15}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: `${8 + i * 2}s`,
                '--mouse-x': mousePosition.x,
                '--mouse-y': mousePosition.y,
                '--parallax-speed': 10 + i * 5,
              } as React.CSSProperties}
            ></div>
          ))}
          
          {/* Gradient orbs */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-emerald-500/5 to-green-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}></div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 relative z-10">
          <div className="inline-block mb-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 animate-slideInUp">
              Our Services
            </h2>
            {/* Animated underline */}
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 rounded-full animate-shimmer animate-gradient-shift"></div>
          </div>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm md:text-base animate-slideInUp" style={{ animationDelay: '0.1s' }}>
            Comprehensive solutions designed to transform the way your team works, collaborates, and achieves success.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto relative z-10">
          {services.map((service, index) => {
            const floatOffset = getFloatOffset(index);
            const isHovered = hoveredIndex === index;
            const animationDelay = index * 0.1;
            const isVisibleClass = isVisible ? 'service-enter-active' : 'service-enter';
            
            return (
              <div
                key={index}
                className={`group cursor-pointer relative ${isVisibleClass}`}
                style={{
                  transform: `translateY(${floatOffset}px)`,
                  transitionDelay: `${animationDelay}s`,
                  animationDelay: `${animationDelay}s`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Card container with 3D effect */}
                <div className="relative h-[240px] md:h-[280px] rounded-3xl overflow-hidden mb-4 md:mb-6 transition-all duration-700 group-hover:shadow-2xl group-hover:scale-[1.02]">
                  {/* Image with parallax */}
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-125"
                      style={{
                        transform: `translateY(${floatOffset * 0.3}px) scale(1.1)`
                      }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color}/60 via-transparent/60 to-transparent transition-opacity duration-500 group-hover:opacity-90`}></div>
                    
                    {/* Animated particles */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full animate-float"
                          style={{
                            left: `${10 + i * 10}%`,
                            top: `${20 + Math.sin(i) * 30}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: `${3 + i}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Icon badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <div className="text-white">
                        {service.icon}
                      </div>
                      {/* Pulse effect */}
                      {isHovered && (
                        <div className={`absolute inset-0 rounded-xl border-2 border-white/50 animate-pulse`}></div>
                      )}
                    </div>
                  </div>

                  {/* Stats badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      {service.stats}
                    </div>
                  </div>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {service.title}
                    </h3>
                    <p className="text-white/80 text-sm md:text-base transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                      {service.description}
                    </p>
                  </div>

                  {/* Animated border */}
                  <div className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/30 transition-all duration-500`}></div>

                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color}/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                </div>

                {/* Bottom content */}
                <div className="px-2">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg md:text-xl font-semibold group-hover:text-blue-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-500 group-hover:text-neutral-700 transition-colors duration-300">
                        Learn more
                      </span>
                      <svg 
                        className="w-4 h-4 text-neutral-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                  
                  <p className="text-neutral-600 text-sm md:text-base">
                    {service.description}
                  </p>
                  
                  {/* Progress bar indicator */}
                  <div className="mt-4 h-1 w-full bg-neutral-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${service.color} transition-all duration-1000 ease-out`}
                      style={{
                        width: isHovered ? '100%' : '0%',
                        transitionDelay: isHovered ? '0.2s' : '0s'
                      }}
                    ></div>
                  </div>
                </div>

                {/* Floating label */}
                <div className="absolute -top-2 -right-2 z-30">
                  <div className="px-3 py-1 rounded-full bg-gradient-to-r from-black to-neutral-800 text-white text-xs font-medium transform rotate-12 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    Featured
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats section */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto relative z-10">
          {[
            { value: "10K+", label: "Projects Managed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "24/7", label: "Support Available" },
            { value: "50+", label: "Integrations" }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 md:p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white hover:shadow-lg transition-all duration-300 animate-slideInUp"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <div className="text-xl md:text-3xl font-bold     bg-gradient-to-r from-blue-600 to-purple-600
    bg-clip-text text-transparent
    [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]">
                {stat.value}
              </div>
              <div className="text-neutral-600 text-sm md:text-base mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA section */}
        <div className="text-center mt-12 md:mt-16 relative z-10">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 md:gap-8 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 max-w-2xl mx-auto">
            <div className="flex-1 text-left">
              <h3 className="text-xl font-bold mb-2">Ready to elevate your team?</h3>
              <p className="text-neutral-600 text-sm md:text-base">
                Join thousands of teams who have transformed their workflow
              </p>
            </div>
            <button className="relative group bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 md:px-8 py-3 rounded-full hover:shadow-xl transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
                Get Started Now
                <svg className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}