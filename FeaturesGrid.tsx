"use client";

import { useEffect, useState, useRef } from 'react';

export function FeaturesGrid() {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  const features = [
    {
      id: 1,
      type: 'image',
      title: "Built-in Team Chat",
      description: "Communicate instantly within the platform—no need to switch apps for conversations.",
      image: "https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-blue-500/80 to-cyan-500/80",
      bgColor: "bg-gradient-to-br from-blue-500 to-cyan-500",
      overlayColor: "from-black/60 to-transparent"
    },
    {
      id: 2,
      type: 'color',
      title: "Task Assignment",
      description: "Easily create, assign, and track tasks to keep everyone aligned and accountable.",
      color: "from-amber-500/90 to-orange-500/90",
      bgColor: "bg-gradient-to-br from-amber-400 to-orange-400",
      textColor: "text-neutral-900"
    },
    {
      id: 3,
      type: 'color',
      title: "Real-Time Scheduling",
      description: "Coordinate meetings and deadlines with a shared calendar so your team stays on the same page.",
      color: "from-emerald-500/90 to-green-500/90",
      bgColor: "bg-gradient-to-br from-emerald-400 to-green-400",
      textColor: "text-neutral-900"
    },
    {
      id: 4,
      type: 'image',
      title: "Progress Tracking",
      description: "Visualize team performance with dashboards that highlight real-time wins and what's next.",
      image: "https://images.unsplash.com/photo-1593696601193-b4870b588d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-purple-500/80 to-violet-500/80",
      bgColor: "bg-gradient-to-br from-purple-600 to-violet-600",
      overlayColor: "from-purple-900/70 to-transparent"
    }
  ];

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
      50% { transform: translateY(-20px); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.8; }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes ripple {
      0% {
        transform: scale(0);
        opacity: 1;
      }
      100% {
        transform: scale(4);
        opacity: 0;
      }
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    .animate-float-slow {
      animation: float 8s ease-in-out infinite;
    }
    .animate-pulse {
      animation: pulse 2s ease-in-out infinite;
    }
    .animate-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
      animation: shimmer 3s infinite linear;
    }
    .animate-slideUp {
      animation: slideUp 0.6s ease-out forwards;
    }
    .animate-ripple {
      animation: ripple 1s ease-out;
    }
    .feature-enter {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    .feature-enter-active {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .parallax-bg {
      transform: translateY(calc(var(--mouse-y) * 20px)) translateX(calc(var(--mouse-x) * 20px));
    }
  `;

  // Mouse move effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Get floating offset based on animation frame
  const getFloatOffset = (index: number) => {
    const offset = Math.sin(animationFrame * 0.05 + index) * 5;
    return offset;
  };

  return (
    <>
      <style>{styles}</style>
      <section 
        ref={sectionRef}
        className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto relative overflow-hidden"
        style={{
          '--mouse-x': mousePosition.x,
          '--mouse-y': mousePosition.y,
        } as React.CSSProperties}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large floating blobs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl animate-float parallax-bg"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-amber-400/10 to-orange-400/10 rounded-full blur-3xl animate-float-slow parallax-bg"></div>
          <div className="absolute top-3/4 left-1/3 w-80 h-80 bg-gradient-to-r from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-float parallax-bg" style={{ animationDelay: '2s' }}></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}></div>
          </div>
          
          {/* Floating particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float"
              style={{
                left: `${(i * 12.5)}%`,
                top: `${20 + Math.sin(i) * 30}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i}s`
              }}
            ></div>
          ))}
        </div>

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 relative z-10">
          <div className="inline-block mb-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 animate-slideUp">
              Everything Your Team Needs to<br className="hidden md:block" />
              Work Smarter
            </h2>
            {/* Animated underline */}
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500 rounded-full animate-shimmer"></div>
          </div>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm md:text-base animate-slideUp" style={{ animationDelay: '0.1s' }}>
            From task tracking to real-time chat, our features are built to keep your team connected, organized, and moving forward—together.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto relative z-10 ">
          {features.map((feature, index) => {
            const floatOffset = getFloatOffset(index);
            const isHovered = hoveredIndex === index;
            const animationDelay = index * 0.1;
            const isVisibleClass = isVisible ? 'feature-enter-active' : 'feature-enter';
            
            return (
              <div
                key={feature.id}
                className={`relative h-[300px]  rounded-3xl overflow-hidden group cursor-pointer transform transition-all duration-700 ease-out ${
                  isVisibleClass
                }`}
                style={{
                  transform: `translateY(${floatOffset}px)`,
                  transitionDelay: `${animationDelay}s`,
                  animationDelay: `${animationDelay}s`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Ripple effect on click */}
                <div className="absolute inset-0 overflow-hidden">
                  {isHovered && (
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                  )}
                </div>

                {/* Content based on feature type */}
                {feature.type === 'image' ? (
                  <>
                    {/* Image background with parallax */}
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                        style={{
                          transform: `translateY(${floatOffset * 0.5}px)`
                        }}
                      />
                      {/* Gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t ${feature.overlayColor}`}></div>
                      
                      {/* Animated particles overlay */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {[...Array(6)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-2 h-2 bg-white rounded-full animate-float"
                            style={{
                              left: `${10 + i * 15}%`,
                              top: `${20 + Math.sin(i) * 30}%`,
                              animationDelay: `${i * 0.2}s`,
                              animationDuration: `${3 + i}s`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Color background with animation */}
                    <div className={`absolute inset-0 ${feature.bgColor} transition-all duration-700 group-hover:brightness-110`}>
                      {/* Animated pattern */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                          backgroundImage: `radial-gradient(circle at 20px 20px, #000 1px, transparent 0)`,
                          backgroundSize: '40px 40px',
                        }}></div>
                      </div>
                      
                      {/* Floating shapes */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                        <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full animate-float"></div>
                        <div className="absolute bottom-8 left-8 w-12 h-12 bg-white rounded-full animate-float-slow"></div>
                      </div>
                    </div>
                  </>
                )}

                {/* Content overlay */}
                <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                  {/* Animated title underline */}
                  <div className="relative mb-4">
                    <h3 className={`text-2xl font-bold mb-2 ${feature.type === 'image' ? 'text-white' : feature.textColor} transition-transform duration-500 group-hover:translate-x-2`}>
                      {feature.title}
                    </h3>
                    <div className={`h-1 w-12 ${feature.type === 'image' ? 'bg-white/50' : 'bg-black/20'} rounded-full overflow-hidden`}>
                      <div className={`h-full w-0 group-hover:w-full transition-all duration-700 ${feature.type === 'image' ? 'bg-white' : 'bg-black/40'}`}></div>
                    </div>
                  </div>
                  
                  {/* Description with slide-up animation */}
                  <p className={`${feature.type === 'image' ? 'text-white/90' : 'text-neutral-700'} text-sm md:text-base transition-all duration-700 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100`}>
                    {feature.description}
                  </p>
                  
                  {/* Action button */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <button className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                      feature.type === 'image' 
                        ? 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30' 
                        : 'bg-black/10 hover:bg-black/20 text-neutral-900'
                    } transition-colors duration-300 text-sm`}>
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-20`} 
                    style={{ transform: 'rotate(45deg) translateY(-50%)' }}>
                  </div>
                </div>

                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/20 transition-all duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 md:mt-16 relative z-10">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 md:gap-6 p-6 rounded-2xl bg-gradient-to-r from-white/80 to-white/60 backdrop-blur-sm border border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center animate-pulse">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Ready to transform your workflow?</p>
                <p className="text-neutral-600 text-xs">Start your free trial today</p>
              </div>
            </div>
            
            <button className="relative group bg-black text-white px-6 md:px-8 py-3 rounded-full hover:shadow-xl transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              <span className="relative z-10 flex items-center gap-2 text-sm">
                Start Free Trial
                <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </div>
          
          {/* Stats animation */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 text-sm text-neutral-600">
            {[
              { value: "50K+", label: "Teams" },
              { value: "99.9%", label: "Uptime" },
              { value: "4.9★", label: "Rating" },
              { value: "24/7", label: "Support" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 animate-slideUp"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <span className="text-xl font-bold text-black">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}