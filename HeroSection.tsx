"use client";

import { useEffect, useState } from 'react';

export function HeroSection() {
  const teamMembers = [
    { id: 1, image: "https://images.unsplash.com/photo-1758876204244-930299843f07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBnbGFzc2VzfGVufDF8fHx8MTc2NzAxNjgzNHww&ixlib=rb-4.1.0&q=80&w=1080", rotate: -8 },
    { id: 2, image: "https://images.unsplash.com/photo-1495603889488-42d1d66e5523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBibGFjayUyMG1hbnxlbnwxfHx8fDE3NjcwMTY4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080", rotate: -4 },
    { id: 3, image: "https://images.unsplash.com/photo-1762341118920-0b65e8d88aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMG9mZmljZXxlbnwxfHx8fDE3NjY5OTc1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080", rotate: 0 },
    { id: 4, image: "https://images.unsplash.com/photo-1600364768584-adefe419431a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwaW5rJTIwc2hpcnR8ZW58MXx8fHwxNzY3MDE2ODM1fDA&ixlib=rb-4.1.0&q=80&w=1080", rotate: 4 },
    { id: 5, image: "https://images.unsplash.com/photo-1758599543113-3de73604e916?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGN1cmx5JTIwaGFpcnxlbnwxfHx8fDE3NjcwMDY4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080", rotate: 8 },
    { id: 6, image: "https://images.unsplash.com/photo-1571153041701-728931a0ff63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBiZWFyZHxlbnwxfHx8fDE3NjcwMTY4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080", rotate: 12 },
    { id: 7, image: "https://images.unsplash.com/photo-1581374820531-029275791beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjcwMTY4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080", rotate: 16 },
  ];

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 10;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Frame animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame((prev) => (prev + 1) % 60);
    }, 1000 / 60); // 60fps

    return () => clearInterval(interval);
  }, []);

  // Add these CSS classes to your global CSS or Tailwind config
  const styles = `
    .perspective-1000 {
      perspective: 1000px;
    }
    .transform-style-3d {
      transform-style: preserve-3d;
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    .animate-wave {
      animation: wave 3s ease-in-out infinite;
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotateY(-5deg); }
      50% { transform: translateY(-20px) rotateY(-5deg); }
    }
    @keyframes wave {
      0%, 100% { transform: rotateZ(-1deg); }
      50% { transform: rotateZ(1deg); }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.5s ease-out forwards;
    }
    /* Hide scrollbar for better mobile experience */
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <section className="px-4 md:px-8 py-12 md:py-20 max-w-[1400px] mx-auto mt-10 overflow-hidden">
        {/* Hero Text */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 max-w-3xl mx-auto animate-fadeIn">
            <span className="block">Streamline Your Team,</span>
            <span className="block">Supercharge Your Workflow</span>
          </h1>
          <p className="text-neutral-600 mb-8 max-w-xl mx-auto text-sm md:text-base animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            All-in-one platform to plan, collaborate,<br className="hidden sm:block" />
            and deliver — faster and smarter.
          </p>
          <button 
            className="bg-black text-white px-6 md:px-8 py-3 rounded-full hover:bg-neutral-800 transition-all duration-300 inline-flex items-center gap-2 text-sm md:text-base hover:scale-105 animate-fadeIn"
            style={{ animationDelay: '0.2s' }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Get started for Free
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className={`transition-transform duration-300 ${isHovering ? 'translate-x-1' : ''}`}
            >
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Team Member Cards with Animation */}
        <div className="relative mb-12 md:mb-16">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden h-[200px] md:h-[280px]">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-[2px] bg-blue-500 rounded-full opacity-50"
                style={{
                  left: `${(animationFrame * 2 + i * 40) % 100}%`,
                  top: `${Math.sin(animationFrame * 0.1 + i) * 50 + 50}%`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>

          {/* Container avec overflow hidden pour mobile */}
          <div className="relative h-[200px] md:h-[280px] flex items-center justify-center perspective-1000 overflow-hidden">
            <div 
              className="flex items-center transform-style-3d animate-float"
              style={{
                transform: `rotateY(${-5 + mousePosition.x}deg) rotateX(${mousePosition.y}deg)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              {/* Conteneur des cartes avec scroll horizontal seulement sur mobile */}
              <div className="flex gap-2 md:gap-3 lg:gap-4 px-4 py-8 md:py-10 
                w-full justify-start md:justify-center
                overflow-x-auto overflow-y-hidden scrollbar-hide
                snap-x snap-mandatory
                md:overflow-visible md:snap-none">
                
                {teamMembers.map((member, index) => {
                  const delay = index * 0.1;
                  const floatOffset = Math.sin(animationFrame * 0.05 + index) * 5;

                  return (
                    <div
                      key={member.id}
                      className="relative flex-shrink-0
                        w-[70px] sm:w-[80px] md:w-[120px] lg:w-[140px]
                        h-[100px] sm:h-[120px] md:h-[180px] lg:h-[200px]
                        rounded-xl md:rounded-2xl overflow-hidden shadow-lg
                        transition-all duration-300
                        hover:scale-110 hover:z-10 group snap-center"
                      style={{
                        transform: `rotate(${member.rotate}deg) translateY(${floatOffset}px)`,
                        transformOrigin: 'center bottom',
                        opacity: 0,
                        animation: 'fadeIn 0.5s ease-out forwards',
                        animationDelay: `${delay}s`
                      }}
                    >
                      {/* Glow hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Border glow */}
                      <div className="absolute inset-0 rounded-xl md:rounded-2xl border border-transparent group-hover:border-blue-400/50 transition-all duration-300" />

                      <img
                        src={member.image}
                        alt={`Team member ${member.id}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Name */}
                      <div className="absolute bottom-0 left-0 right-0 p-1 md:p-2 text-white text-[10px] md:text-xs text-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        Member {member.id}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Indicateur de scroll pour mobile */}
          <div className="md:hidden flex justify-center mt-4">
            <div className="flex gap-1">
              <span className="text-xs text-gray-400">← Scroll →</span>
            </div>
          </div>
        </div>

        {/* Feature Cards - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-5xl mx-auto">
          <div 
            className="text-center p-4 md:p-6 rounded-xl md:rounded-2xl border border-neutral-200 hover:border-neutral-300 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 md:mb-4 rounded-full bg-blue-100 flex items-center justify-center animate-wave">
              <svg width="20" height="20" className="md:w-24 md:h-24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="rgb(37 99 235)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="rgb(37 99 235)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="rgb(37 99 235)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="rgb(37 99 235)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">Real-Time Collaboration</h3>
            <p className="text-neutral-600 text-xs md:text-sm">
              Communicate seamlessly and keep everyone in sync with built-in messaging, file sharing, and live updates.
            </p>
          </div>
          
          <div 
            className="text-center p-4 md:p-6 rounded-xl md:rounded-2xl border border-neutral-200 hover:border-neutral-300 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 md:mb-4 rounded-full bg-green-100 flex items-center justify-center animate-wave" style={{ animationDelay: '0.2s' }}>
              <svg width="20" height="20" className="md:w-24 md:h-24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5H7C6.46957 5 5.96086 5.21071 5.58579 5.58579C5.21071 5.96086 5 6.46957 5 7V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V7C19 6.46957 18.7893 5.96086 18.4142 5.58579C18.0391 5.21071 17.5304 5 17 5H15" stroke="rgb(34 197 94)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5C15 5.53043 14.7893 6.03914 14.4142 6.41421C14.0391 6.78929 13.5304 7 13 7H11C10.4696 7 9.96086 6.78929 9.58579 6.41421C9.21071 6.03914 9 5.53043 9 5Z" stroke="rgb(34 197 94)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 12H12M15 12H12M12 12V9M12 12V15" stroke="rgb(34 197 94)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">Task & Project Tracking</h3>
            <p className="text-neutral-600 text-xs md:text-sm">
              Keep tasks up-to-the-minute and effortlessly complete work faster. Create, assign, and track tasks in one central hub.
            </p>
          </div>
          
          <div 
            className="text-center p-4 md:p-6 rounded-xl md:rounded-2xl border border-neutral-200 hover:border-neutral-300 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 md:mb-4 rounded-full bg-purple-100 flex items-center justify-center animate-wave" style={{ animationDelay: '0.4s' }}>
              <svg width="20" height="20" className="md:w-24 md:h-24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12C21 13.1819 20.7672 14.3522 20.3149 15.4442C19.8626 16.5361 19.1997 17.5282 18.364 18.364C17.5282 19.1997 16.5361 19.8626 15.4442 20.3149C14.3522 20.7672 13.1819 21 12 21C10.8181 21 9.64778 20.7672 8.55585 20.3149C7.46392 19.8626 6.47177 19.1997 5.63604 18.364C4.80031 17.5282 4.13738 16.5361 3.68508 15.4442C3.23279 14.3522 3 13.1819 3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12Z" stroke="rgb(168 85 247)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 7V12L15 15" stroke="rgb(168 85 247)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">Performance Insights</h3>
            <p className="text-neutral-600 text-xs md:text-sm">
              Make key decisions with actionable data from customized reports, dashboards, and KPIs.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}