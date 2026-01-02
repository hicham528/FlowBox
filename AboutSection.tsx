"use client";

import { useEffect, useState, useRef } from "react";

export function AboutSection() {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [countedStats, setCountedStats] = useState({
    users: 0,
    countries: 0,
    rating: 0,
    uptime: 0,
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      id: 1,
      value: "50k+",
      label: "Active Users",
      color: "from-blue-500 to-cyan-500",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      endValue: 50000,
      suffix: "+",
    },
    {
      id: 2,
      value: "100+",
      label: "Countries",
      color: "from-emerald-500 to-green-500",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      endValue: 100,
      suffix: "+",
    },
    {
      id: 3,
      value: "4.9/5",
      label: "User Rating",
      color: "from-amber-500 to-orange-500",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ),
      endValue: 4.9,
      suffix: "/5",
    },
    {
      id: 4,
      value: "99.9%",
      label: "Uptime",
      color: "from-purple-500 to-violet-500",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      endValue: 99.9,
      suffix: "%",
    },
  ];

  const values = [
    {
      id: 1,
      title: "Collaboration First",
      description: "We believe great things happen when people work together",
    },
    {
      id: 2,
      title: "Continuous Innovation",
      description: "Always pushing boundaries to deliver better solutions",
    },
    {
      id: 3,
      title: "Customer Success",
      description: "Your success is our most important metric",
    },
    {
      id: 4,
      title: "Transparency",
      description: "Open communication builds trust and better products",
    },
  ];

  // Frame animation
  useEffect(() => {
    let animationId: number;
    let lastTime = 0;
    const interval = 1000 / 60;

    const animate = (time: number) => {
      if (time - lastTime > interval) {
        setAnimationFrame((prev) => (prev + 1) % 120);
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

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Intersection Observer for section visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Start counting animations when section becomes visible
          stats.forEach((stat, index) => {
            setTimeout(() => {
              startCounting(stat.id);
            }, index * 200);
          });
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Scroll progress for right content
  useEffect(() => {
    const handleScroll = () => {
      if (!rightContentRef.current) return;

      const element = rightContentRef.current;
      const scrollTop = element.scrollTop;
      const scrollHeight = element.scrollHeight - element.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setScrollProgress(progress);
    };

    const element = rightContentRef.current;
    if (element) {
      element.addEventListener("scroll", handleScroll);
      return () => element.removeEventListener("scroll", handleScroll);
    }
  }, []);

  // Counter animation
  const startCounting = (statId: number) => {
    const stat = stats.find((s) => s.id === statId);
    if (!stat) return;

    const duration = 1500;
    const steps = 60;
    const increment = stat.endValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= stat.endValue) {
        current = stat.endValue;
        clearInterval(timer);
      }

      setCountedStats((prev) => ({
        ...prev,
        ...(statId === 1 && { users: Math.round(current) }),
        ...(statId === 2 && { countries: Math.round(current) }),
        ...(statId === 3 && { rating: parseFloat(current.toFixed(1)) }),
        ...(statId === 4 && { uptime: parseFloat(current.toFixed(1)) }),
      }));
    }, duration / steps);
  };

  // Fixed styles without template literal issues
  const getFloatOffset = (index: number) => {
    return Math.sin(animationFrame * 0.03 + index) * 8;
  };

  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) rotate(2deg);
          }
          66% {
            transform: translateY(-8px) rotate(-1deg);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInUp {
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
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
        @keyframes gradientShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes textGlow {
          0%,
          100% {
            text-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
          }
        }
        @keyframes rotate3d {
          0% {
            transform: rotateY(0deg) rotateX(0deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(360deg);
          }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float 4s ease-in-out infinite;
        }
        .animate-shimmer {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.4),
            transparent
          );
          background-size: 200% 100%;
          animation: shimmer 3s infinite linear;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.7s ease-out forwards;
        }
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradientShift 4s ease infinite;
        }
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
        .animate-text-glow {
          animation: textGlow 2s ease-in-out infinite;
        }
        .animate-rotate3d {
          animation: rotate3d 20s linear infinite;
        }
        .parallax-layer {
          transform: translate(
            calc(var(--mouse-x) * var(--parallax-speed) * 1px),
            calc(var(--mouse-y) * var(--parallax-speed) * 1px)
          );
          transition: transform 0.1s linear;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>

      <section
        ref={sectionRef}
        className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto relative overflow-hidden min-h-screen"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating 3D geometric shapes */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`absolute border-2 opacity-10 animate-float ${
                i % 3 === 0
                  ? "border-blue-300"
                  : i % 3 === 1
                  ? "border-purple-300"
                  : "border-cyan-300"
              }`}
              style={
                {
                  width: `${20 + i * 10}px`,
                  height: `${20 + i * 10}px`,
                  left: `${5 + i * 7}%`,
                  top: `${10 + Math.sin(i) * 60}%`,
                  borderRadius: i % 2 === 0 ? "50%" : "30%",
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: `${10 + i * 2}s`,
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${i * 15}deg) rotateY(${i * 10}deg)`,
                  "--mouse-x": mousePosition.x,
                  "--mouse-y": mousePosition.y,
                  "--parallax-speed": 10 + i * 3,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Animated gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float parallax-layer animate-rotate3d" />
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-float parallax-layer"
            style={
              {
                animationDelay: "2s",
                animationDuration: "12s",
                "--parallax-speed": 25,
              } as React.CSSProperties
            }
          />

          {/* Animated grid lines */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div
              className="absolute inset-0 animate-rotate3d"
              style={{
                backgroundImage: `linear-gradient(90deg, transparent 95%, #000 100%),
                               linear-gradient(180deg, transparent 95%, #000 100%)`,
                backgroundSize: "50px 50px",
                transformStyle: "preserve-3d",
              }}
            />
          </div>

          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float-fast"
              style={{
                left: `${i * 5}%`,
                top: `${20 + Math.cos(i) * 60}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${3 + i}s`,
                opacity: 0.3,
              }}
            />
          ))}
        </div>

        {/* Progress indicator */}
        <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-20 hidden lg:block">
          <div className="flex flex-col items-center gap-4">
            <div className="text-xs text-gray-500 font-mono">SCROLL</div>
            <div className="relative w-1 h-64 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transition-all duration-300"
                style={{ height: `${scrollProgress}%` }}
              />
              {/* Animated dot */}
              <div
                className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-blue-500 shadow-lg animate-bounce"
                style={{ top: `${scrollProgress}%` }}
              />
            </div>
            <div className="text-xs text-gray-500 font-mono">PROGRESS</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start max-w-6xl mx-auto relative z-10 min-h-[600px]">
          {/* Left Content - Fixed */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className={isVisible ? "animate-slideInLeft" : "opacity-0"}>
              <div className="mb-8 relative">
                <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 animate-text-glow">
                  About{" "}
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]">
                    FlowBox
                  </span>
                </h2>

                {/* Animated underline with particles */}
                <div className="relative">
                  <div className="h-2 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-shimmer animate-gradient-shift" />
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
                </div>
              </div>

              <div className="space-y-6 mb-8">
                {[
                  "We believe that great work happens when teams can collaborate seamlessly, without the friction of disconnected tools and complicated workflows.",
                  "Founded in 2020, FlowBox was created to solve a simple problem: helping teams work together more effectively. Today, we're trusted by thousands of teams around the world to manage their projects, communicate in real-time, and achieve their goals.",
                  "Our mission is to empower every team to do their best work by providing intuitive, powerful, and reliable tools that bring people together.",
                ].map((text, index) => (
                  <p
                    key={index}
                    className="text-neutral-600 text-sm md:text-base leading-relaxed bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/20 shadow-sm hover:shadow-md transition-shadow duration-300"
                    style={{
                      animationDelay: `${0.1 + index * 0.1}s`,
                      animation: isVisible
                        ? "fadeInUp 0.6s ease-out forwards"
                        : "none",
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>

              {/* Animated button with 3D effect */}
              <button
                className="relative group bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:shadow-2xl transition-all duration-500 overflow-hidden w-full lg:w-auto"
                style={{
                  animationDelay: "0.4s",
                  animation: isVisible
                    ? "fadeInUp 0.6s ease-out forwards"
                    : "none",
                }}
              >
                {/* 3D effect layers */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

                <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
                  Learn More About Us
                  <svg
                    className="w-5 h-5 transition-all duration-500 group-hover:translate-x-2 group-hover:rotate-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>

                {/* Floating particles on hover */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-float-fast"
                      style={{
                        left: `${10 + i * 20}%`,
                        top: "20%",
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: `${1 + i * 0.5}s`,
                      }}
                    />
                  ))}
                </div>
              </button>
            </div>
          </div>

          {/* Right Content - Scrollable */}
          <div
            ref={rightContentRef}
            className="lg:h-[600px] lg:overflow-y-auto custom-scrollbar scrollbar-hide"
          >
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className={isVisible ? "animate-slideInRight" : "opacity-0"}>
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-white/20">
                  <h3
                    className="
    text-xl font-bold
    bg-gradient-to-r from-blue-600 to-purple-600
    bg-clip-text text-transparent
    [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]
  "
                  >
                    Our Impact in Numbers
                  </h3>

                  <div className="grid grid-cols-2 gap-4 md:gap-6">
                    {stats.map((stat, index) => {
                      const floatOffset = getFloatOffset(index);
                      const isHovered = hoveredStat === stat.id;
                      const displayValue =
                        stat.id === 1
                          ? countedStats.users
                          : stat.id === 2
                          ? countedStats.countries
                          : stat.id === 3
                          ? countedStats.rating
                          : countedStats.uptime;

                      return (
                        <div
                          key={stat.id}
                          className="text-center p-4 md:p-6 rounded-2xl bg-gradient-to-b from-white to-gray-50 border border-gray-100 hover:shadow-2xl transition-all duration-500 group cursor-pointer transform hover:-translate-y-2"
                          style={{
                            transform: `translateY(${floatOffset}px)`,
                            animationDelay: `${0.5 + index * 0.1}s`,
                            animation: isVisible
                              ? "fadeInUp 0.6s ease-out forwards"
                              : "none",
                          }}
                          onMouseEnter={() => setHoveredStat(stat.id)}
                          onMouseLeave={() => setHoveredStat(null)}
                        >
                          {/* Animated icon */}
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative overflow-hidden`}
                          >
                            <div className="text-white z-10">{stat.icon}</div>
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 animate-pulse`}
                            />
                          </div>

                          {/* Counter animation */}
                          <div
                            className={`text-lg md:text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 font-mono [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]`}
                          >
                            {displayValue}
                            <span className="text-lg md:text-xl">
                              {stat.suffix}
                            </span>
                          </div>

                          {/* Label with animation */}
                          <p className="text-neutral-600 text-sm md:text-base font-medium group-hover:text-black transition-colors duration-300">
                            {stat.label}
                          </p>

                          {/* Animated progress bar */}
                          <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-1000 ease-out`}
                              style={{
                                width: isHovered
                                  ? "100%"
                                  : `${
                                      (displayValue /
                                        (stat.id === 3 ? 5 : 100)) *
                                      100
                                    }%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Values Section */}
              <div
                className={isVisible ? "animate-slideInRight" : "opacity-0"}
                style={{ animationDelay: "0.6s" }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-white/20">
                  <h3 className="text-xl md:text-2xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]">
                    Our Core Values
                  </h3>

                  <ul className="space-y-4 md:space-y-6">
                    {values.map((value, index) => (
                      <li
                        key={value.id}
                        className="flex items-start gap-4 p-4 md:p-5 rounded-xl bg-gradient-to-r from-white to-gray-50 hover:from-blue-50 hover:to-cyan-50 transition-all duration-500 group cursor-pointer transform hover:-translate-x-2"
                        style={{
                          animationDelay: `${0.7 + index * 0.1}s`,
                          animation: isVisible
                            ? "fadeInUp 0.6s ease-out forwards"
                            : "none",
                        }}
                      >
                        {/* Animated number indicator */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 group-hover:rotate-360 transition-all duration-500">
                              {index + 1}
                            </div>
                            {/* Pulse ring */}
                            <div className="absolute inset-0 rounded-full border-2 border-blue-500 opacity-0 group-hover:opacity-100 animate-pulse" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-sm md:text-base group-hover:text-blue-600 transition-colors duration-300">
                              {value.title}
                            </h4>
                            <svg
                              className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-500"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </div>
                          <p className="text-neutral-600 text-xs md:text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                            {value.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Founder Quote */}
              <div
                className={isVisible ? "animate-slideInRight" : "opacity-0"}
                style={{ animationDelay: "1.1s" }}
              >
                <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden">
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-gradient-shift" />
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                      opacity: 0.1,
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 md:gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg animate-float">
                          <span className="text-white font-bold text-lg md:text-xl">
                            FB
                          </span>
                        </div>
                      </div>
                      <div>
                        <svg
                          className="w-8 h-8 text-blue-500/30 mb-2"
                          fill="currentColor"
                          viewBox="0 0 32 32"
                        >
                          <path d="M10 8h-10v18h10v-18zm22 0h-10v18h10v-18zm-21 10h-6v-2h6v2zm21 0h-6v-2h6v2zm-21 6h-6v-2h6v2zm21 0h-6v-2h6v2z" />
                        </svg>
                        <p className="text-neutral-800 text-sm md:text-base italic mb-3 leading-relaxed">
                          "Building tools that bring people together has always
                          been our passion. Every feature, every update is
                          driven by our commitment to helping teams achieve
                          more."
                        </p>
                        <p className="text-neutral-600 text-sm font-semibold">
                          — Alex Chen, Founder & CEO
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
