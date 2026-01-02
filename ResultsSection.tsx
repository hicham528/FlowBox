"use client";

import { useEffect, useState, useRef } from 'react';

export function ResultsSection() {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const results = [
    {
      id: 1,
      type: 'app',
      title: "Mobile App",
      description: "Access your workspace anywhere with our iOS & Android apps",
      stats: "95% faster task completion",
      color: "from-blue-500 to-cyan-500",
      bgColor: "#F5F1ED",
      apps: [
        { name: "Slack", color: "bg-[#4A154B]" },
        { name: "Figma", color: "bg-[#F24E1E]" },
        { name: "Zoom", color: "bg-[#2D8CFF]" },
        { name: "Drive", color: "bg-[#34A853]" },
      ]
    },
    {
      id: 2,
      type: 'image',
      title: "Smart Workspace",
      description: "Organized workspace boosts productivity by 40%",
      stats: "40% productivity increase",
      color: "from-emerald-500 to-green-500",
      image: "https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: 3,
      type: 'image',
      title: "Team Success",
      description: "Teams report 70% faster project completion",
      stats: "70% faster delivery",
      color: "from-purple-500 to-violet-500",
      image: "https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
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
      const x = (e.clientX / window.innerWidth - 0.5) * 3;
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

  const styles = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      25% { transform: translateY(-15px) rotate(1deg); }
      50% { transform: translateY(-5px) rotate(-0.5deg); }
      75% { transform: translateY(-10px) rotate(0.5deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(60px) scale(0.9);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.8; transform: scale(1.05); }
    }
    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    @keyframes notificationPop {
      0% { transform: translateY(20px) scale(0.8); opacity: 0; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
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
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    .animate-float-fast {
      animation: float 4s ease-in-out infinite;
    }
    .animate-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
      animation: shimmer 3s infinite linear;
    }
    .animate-slideInUp {
      animation: slideInUp 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    .animate-pulse {
      animation: pulse 2s ease-in-out infinite;
    }
    .animate-gradient-shift {
      background-size: 200% 200%;
      animation: gradientShift 4s ease infinite;
    }
    .animate-notification-pop {
      animation: notificationPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .animate-slideInLeft {
      animation: slideInLeft 0.6s ease-out forwards;
    }
    .card-enter {
      opacity: 0;
      transform: translateY(40px) rotateY(10deg);
    }
    .card-enter-active {
      opacity: 1;
      transform: translateY(0) rotateY(0);
      transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .parallax-layer {
      transform: translate(
        calc(var(--mouse-x) * var(--parallax-speed) * 1px),
        calc(var(--mouse-y) * var(--parallax-speed) * 1px)
      );
    }
  `;

  const getFloatOffset = (index: number) => {
    return Math.sin(animationFrame * 0.03 + index) * 8;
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
          {/* Floating particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
              style={{
                left: `${(i * 8.33)}%`,
                top: `${20 + Math.sin(i) * 40}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${5 + i}s`,
                '--mouse-x': mousePosition.x,
                '--mouse-y': mousePosition.y,
                '--parallax-speed': 5 + i * 2,
              } as React.CSSProperties}
            ></div>
          ))}
          
          {/* Large gradient orbs */}
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float parallax-layer"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float parallax-layer" 
            style={{ 
              animationDelay: '1s',
              '--parallax-speed': 15,
            } as React.CSSProperties}></div>
          
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
              backgroundSize: '50px 50px',
            }}></div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 relative z-10">
          <div className="inline-block mb-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 animate-slideInUp">
              Proven Results, Real Impact
            </h2>
            {/* Animated underline with gradient */}
            <div className="h-1.5 w-32 mx-auto bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 rounded-full animate-shimmer animate-gradient-shift"></div>
          </div>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm md:text-base animate-slideInUp" style={{ animationDelay: '0.1s' }}>
            See how teams around the world are using our all-in-one productivity and workflow tools, saving time and money, and achieving more done with our all-in-one project management platform.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10 mb-12 md:mb-16">
          {results.map((result, index) => {
            const floatOffset = getFloatOffset(index);
            const isHovered = hoveredIndex === index;
            const animationDelay = index * 0.15;
            const isVisibleClass = isVisible ? 'card-enter-active' : 'card-enter';
            
            return (
              <div
                key={result.id}
                className={`relative h-[280px] md:h-[320px] rounded-3xl overflow-hidden group cursor-pointer transform transition-all duration-700 ease-out ${isVisibleClass}`}
                style={{
                  transform: `translateY(${floatOffset}px)`,
                  transitionDelay: `${animationDelay}s`,
                  animationDelay: `${animationDelay}s`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {result.type === 'app' ? (
                  // Mobile App Card
                  <div className={`relative h-full rounded-3xl overflow-hidden bg-gradient-to-br ${result.color}/20`}>
                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 20px 20px, #000 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                      }}></div>
                    </div>
                    
                    {/* Floating phone */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-32 h-64 md:w-40 md:h-80 bg-gradient-to-b from-white to-gray-100 rounded-3xl shadow-2xl transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-3">
                        {/* Phone notch */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-black rounded-b-xl"></div>
                        
                        {/* Phone screen */}
                        <div className="absolute inset-2 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden">
                          {/* App icons grid */}
                          <div className="p-4 grid grid-cols-4 gap-3">
                            {result.apps.map((app, i) => (
                              <div
                                key={i}
                                className={`${app.color} w-6 h-6 md:w-8 md:h-8 rounded-lg flex items-center justify-center transform transition-all duration-500 group-hover:scale-125`}
                                style={{
                                  animationDelay: `${0.5 + i * 0.1}s`,
                                  animation: isVisible ? 'slideInLeft 0.5s ease-out forwards' : 'none',
                                }}
                              >
                                <span className="text-white text-xs font-bold">
                                  {app.name.charAt(0)}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          {/* Notification popup */}
                          <div 
                            className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-3 transform transition-all duration-500 opacity-0 group-hover:opacity-100 animate-notification-pop"
                            style={{ animationDelay: '0.8s' }}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                              <div className="flex-1">
                                <div className="font-medium text-sm">Task Completed</div>
                                <div className="text-xs text-gray-500">Project Alpha</div>
                              </div>
                              <div className="text-xs font-bold text-green-500">✓</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Home indicator */}
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-300 rounded-full"></div>
                      </div>
                      
                      {/* Floating app badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {['iOS', 'Android'].map((os, i) => (
                          <div
                            key={os}
                            className="px-3 py-1 bg-black/80 backdrop-blur-sm text-white text-xs rounded-full transform transition-all duration-500 opacity-0 group-hover:opacity-100"
                            style={{
                              transform: `translateY(${10 + i * 5}px)`,
                              animationDelay: `${0.3 + i * 0.1}s`,
                            }}
                          >
                            {os}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  // Image Card
                  <div className="relative h-full rounded-3xl overflow-hidden">
                    {/* Image with parallax */}
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={result.image}
                        alt={result.title}
                        className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-125"
                        style={{
                          transform: `translate(
                            calc(${mousePosition.x * 10}px),
                            calc(${mousePosition.y * 10}px)
                          ) scale(1.1)`
                        }}
                      />
                      
                      {/* Gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t ${result.color}/70 via-transparent/50 to-transparent transition-opacity duration-500 group-hover:opacity-90`}></div>
                      
                      {/* Floating elements */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {[...Array(6)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-2 h-2 bg-white rounded-full animate-float-fast"
                            style={{
                              left: `${15 + i * 12}%`,
                              top: `${20 + Math.sin(i) * 40}%`,
                              animationDelay: `${i * 0.2}s`,
                              animationDuration: `${3 + i}s`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="transform transition-all duration-700 translate-y-8 group-hover:translate-y-0">
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-2 drop-shadow-lg">
                      {result.title}
                    </h3>
                    <p className="text-white/90 text-sm md:text-base mb-3 drop-shadow-md">
                      {result.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm rounded-full font-medium">
                        {result.stats}
                      </div>
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Animated border */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/30 transition-all duration-500`}></div>

                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${result.color}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* Stats Counter */}
        <div className="relative z-10 mb-12 md:mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
            {[
              { value: "95%", label: "Faster Completion", color: "from-blue-500 to-cyan-500" },
              { value: "40%", label: "Productivity Boost", color: "from-emerald-500 to-green-500" },
              { value: "70%", label: "Cost Reduction", color: "from-purple-500 to-violet-500" },
              { value: "99%", label: "Client Satisfaction", color: "from-orange-500 to-amber-500" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 md:p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-white/20 hover:bg-white hover:shadow-xl transition-all duration-500 animate-slideInUp"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <div   className={`
    text-xl md:text-4xl font-bold mb-2
    bg-gradient-to-r ${stat.color}
    bg-clip-text text-transparent
    [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]
  `}>
                  {stat.value}
                </div>
                <div className="text-neutral-700 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center relative z-10">
          <div className="inline-flex flex-col md:flex-row items-center gap-6 md:gap-8 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-white to-gray-50 border border-gray-200 shadow-xl max-w-3xl mx-auto animate-slideInUp" style={{ animationDelay: '1s' }}>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold mb-2">Ready to see results?</h3>
              <p className="text-neutral-600 text-sm md:text-base">
                Join 50,000+ teams already transforming their workflow
              </p>
            </div>
            <button className="relative group bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
                Start Free Trial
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