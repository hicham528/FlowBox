"use client";

import { useEffect, useState, useRef } from 'react';

export function DetailedFeaturesSection() {
  const features = [
    {
      title: "Intelligent Task Management",
      description: "Create, assign, and track tasks with ease. Set priorities, deadlines, and dependencies to keep projects moving forward.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      animationDelay: 0
    },
    {
      title: "Real-Time Collaboration",
      description: "Work together seamlessly with live updates, instant messaging, and shared workspaces that keep everyone in sync.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      animationDelay: 0.1
    },
    {
      title: "Advanced Analytics",
      description: "Gain insights into team performance, project progress, and resource allocation with comprehensive dashboards.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: "from-purple-500 to-violet-500",
      bgColor: "bg-purple-50",
      animationDelay: 0.2
    },
    {
      title: "Seamless Integrations",
      description: "Connect with your favorite tools including Slack, Google Drive, GitHub, and 100+ other applications.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-50",
      animationDelay: 0.3
    },
    {
      title: "Custom Workflows",
      description: "Design workflows that match your team's unique processes with customizable templates and automation rules.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-pink-50",
      animationDelay: 0.4
    },
    {
      title: "Enterprise Security",
      description: "Keep your data safe with enterprise-grade security, including 2FA, SSO, and advanced permission controls.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50",
      animationDelay: 0.5
    },
  ];

  const [animationFrame, setAnimationFrame] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Frame animation for floating elements
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame((prev) => (prev + 1) % 60);
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const styles = `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    @keyframes pulse-glow {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.8; }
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
    .animate-float {
      animation: float 4s ease-in-out infinite;
    }
    .animate-pulse-glow {
      animation: pulse-glow 2s ease-in-out infinite;
    }
    .animate-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
      animation: shimmer 3s infinite linear;
    }
    .animate-slideInUp {
      animation: slideInUp 0.6s ease-out forwards;
    }
    .grid-item-enter {
      opacity: 0;
      transform: translateY(20px) scale(0.95);
    }
    .grid-item-enter-active {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
  `;

  // Calculate floating offsets based on animation frame
  const getFloatOffset = (index: number) => {
    const offset = Math.sin(animationFrame * 0.05 + index) * 3;
    return offset;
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
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-100/20 to-cyan-100/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-100/20 to-pink-100/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}></div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 relative z-10">
          <div className="inline-block mb-4">
            <div className="relative">
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 animate-slideInUp">
                Powerful Features for Modern Teams
              </h2>
              {/* Animated underline */}
              <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-shimmer"></div>
            </div>
          </div>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm md:text-base animate-slideInUp" style={{ animationDelay: '0.1s' }}>
            Everything you need to manage projects, collaborate effectively, and achieve your goals—all in one place.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto relative z-10">
          {features.map((feature, index) => {
            const floatOffset = getFloatOffset(index);
            const isHovered = hoveredIndex === index;
            const animationDelay = feature.animationDelay;
            const totalDelay = isVisible ? animationDelay : 0;

            return (
              <div
                key={index}
                className={`relative p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 hover:border-transparent transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-2xl ${
                  isVisible ? 'grid-item-enter-active' : 'grid-item-enter opacity-0'
                }`}
                style={{
                  transform: `translateY(${floatOffset}px)`,
                  transitionDelay: `${totalDelay}s`,
                  animationDelay: `${totalDelay}s`,
                  animationFillMode: 'forwards',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover gradient overlay */}
                {isHovered && (
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-5 animate-pulse-glow`}></div>
                )}

                {/* Animated border effect */}
                <div className={`absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-br ${feature.color} opacity-0 hover:opacity-100 transition-opacity duration-500`}>
                  <div className="w-full h-full bg-white rounded-2xl"></div>
                </div>

                {/* Icon with animation */}
                <div className="relative mb-6">
                  <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 relative overflow-hidden group`}>
                    {/* Animated background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    
                    {/* Icon container */}
                    <div className={`relative z-10 transform transition-transform duration-500 ${isHovered ? 'scale-110' : ''}`}>
                      <div className={`text-transparent bg-gradient-to-br ${feature.color} bg-clip-text`}>
                        {feature.icon}
                      </div>
                    </div>

                    {/* Floating particles */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`absolute w-2 h-2 rounded-full bg-gradient-to-br ${feature.color} animate-float`}
                          style={{
                            left: `${20 + i * 30}%`,
                            top: `${30 + i * 20}%`,
                            animationDelay: `${i * 0.2}s`,
                            animationDuration: `${2 + i * 0.5}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Connection line on hover */}
                  <div className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-0 h-0.5 bg-gradient-to-r ${feature.color} transition-all duration-500 group-hover:w-16`}></div>
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 relative">
                  {feature.title}
                  {/* Text underline animation */}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r ${feature.color} transition-all duration-500 group-hover:w-full`}></span>
                </h3>
                
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>

                {/* Learn more link */}
                <div className="mt-6 md:mt-8">
                  <div className="inline-flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                    <span className={`bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                      Learn more
                    </span>
                    <svg 
                      className={`w-4 h-4 ${feature.color.replace('from-', 'text-').split(' ')[0]}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-8 h-8 overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} 
                    style={{ transform: 'rotate(45deg) translateY(-50%)' }}>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button with animation */}
        <div className="text-center mt-12 md:mt-16 relative z-10">
          <button
            className="relative group bg-black text-white px-8 py-4 rounded-full hover:shadow-2xl transition-all duration-500 overflow-hidden"
            onMouseEnter={() => setHoveredIndex(-1)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Text */}
            <span className="relative z-10 flex items-center gap-3 text-sm md:text-base">
              Explore All Features
              <svg 
                className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>

            {/* Floating dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-float"
                  style={{
                    left: `${10 + i * 15}%`,
                    top: '20%',
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: `${2 + i * 0.5}s`
                  }}
                ></div>
              ))}
            </div>
          </button>
          
          {/* Stats counter animation */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-black">50K+</span>
              <span>Teams Trusted</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-black">99.9%</span>
              <span>Uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-black">4.9★</span>
              <span>Customer Rating</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}