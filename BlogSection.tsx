import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export function BlogSection() {
  const posts = [
    {
      title: "10 Ways to Boost Team Productivity",
      category: "Productivity",
      date: "Dec 15, 2024",
      excerpt: "Discover proven strategies to enhance your team's efficiency and achieve more in less time.",
      image: "https://images.unsplash.com/photo-1742440710193-3547e0b9d4db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMHRlYW18ZW58MXx8fHwxNzY2OTU3MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "5 min read"
    },
    {
      title: "The Future of Remote Work",
      category: "Trends",
      date: "Dec 10, 2024",
      excerpt: "Explore the emerging trends shaping the future of remote and hybrid work environments.",
      image: "https://images.unsplash.com/photo-1620034820336-106a6bd3299a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBsYW5uaW5nJTIwbGFwdG9wfGVufDF8fHx8MTc2NzAxNzIxNXww&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "7 min read"
    },
    {
      title: "Building Better Team Culture",
      category: "Culture",
      date: "Dec 5, 2024",
      excerpt: "Learn how to create a positive and inclusive team culture that drives engagement and success.",
      image: "https://images.unsplash.com/photo-1609619385076-36a873425636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbnxlbnwxfHx8fDE3NjY4OTE3Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 min read"
    },
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % posts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + posts.length) % posts.length);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      y: -10,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  const sliderVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0
    })
  };

  // Don't render mobile-specific JSX during SSR
  if (!isClient) {
    return (
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto bg-white rounded-3xl md:rounded-[3rem] my-8 md:my-12">
        <div className="text-center mb-12 md:mb-16 px-4">
          <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold">
            Latest from Our Blog
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto text-base md:text-lg">
            Insights, tips, and stories to help you and your team work better together.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <article key={index} className="group cursor-pointer h-full">
              <div className="relative h-[200px] md:h-[250px] rounded-2xl md:rounded-3xl overflow-hidden mb-4 md:mb-6 bg-gray-200 animate-pulse" />
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <span className="text-xs bg-black text-white px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-neutral-500">{post.date}</span>
              </div>
              <h3 className="mb-3 md:mb-4 text-lg md:text-xl font-bold line-clamp-2">
                {post.title}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base mb-4 md:mb-6 line-clamp-2 md:line-clamp-3">
                {post.excerpt}
              </p>
              <button className="flex items-center gap-2 text-sm md:text-base hover:underline">
                Read More →
              </button>
            </article>
          ))}
        </div>
        <div className="text-center mt-8 md:mt-12">
          <button className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-medium hover:bg-neutral-800 transition-colors text-sm md:text-base">
            View All Posts
          </button>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto bg-white rounded-3xl md:rounded-[3rem] my-8 md:my-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {/* Section Header */}
      <motion.div 
        className="text-center mb-12 md:mb-16 px-4"
        variants={headerVariants}
      >
        <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold">
          Latest from Our Blog
        </h2>
        <motion.p 
          className="text-neutral-600 max-w-2xl mx-auto text-base md:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Insights, tips, and stories to help you and your team work better together.
        </motion.p>
      </motion.div>

      {/* Mobile Slider Controls */}
      {isMobile && (
        <div className="flex justify-center items-center mb-6 gap-4">
          <motion.button
            onClick={prevSlide}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Previous post"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <span className="text-sm font-medium px-4 py-1 bg-gray-100 rounded-full">
            {currentSlide + 1} / {posts.length}
          </span>
          <motion.button
            onClick={nextSlide}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Next post"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      )}

      {/* Blog Grid / Slider */}
      <div className="relative">
        {isMobile ? (
          // Mobile Slider with Framer Motion
          <div className="relative h-[450px] overflow-hidden">
            <AnimatePresence mode="wait" custom={currentSlide}>
              <motion.div
                key={currentSlide}
                custom={currentSlide}
                variants={sliderVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute w-full h-full px-4"
              >
                <BlogCard 
                  post={posts[currentSlide]} 
                  index={currentSlide} 
                  isMobile={isMobile} 
                  currentSlide={currentSlide}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          // Desktop Grid
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {posts.map((post, index) => (
              <motion.article
                key={index}
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                <BlogCard post={post} index={index} isMobile={isMobile} currentSlide={currentSlide} />
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Dots Indicator */}
      {isMobile && (
        <div className="flex justify-center mt-8 gap-2">
          {posts.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index 
                  ? 'bg-black' 
                  : 'bg-gray-300'
              }`}
              aria-label={`Go to post ${index + 1}`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              animate={{
                scale: currentSlide === index ? [1, 1.2, 1] : 1
              }}
              transition={{
                scale: { duration: 0.2 },
                animate: { 
                  duration: 2, 
                  repeat: Infinity, 
                  repeatType: "reverse" 
                }
              }}
            />
          ))}
        </div>
      )}

      {/* View All Button */}
      <motion.div 
        className="text-center mt-8 md:mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-medium hover:bg-neutral-800 transition-colors text-sm md:text-base"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View All Posts
        </motion.button>
      </motion.div>
    </motion.section>
  );
}

// Extracted Blog Card Component
function BlogCard({ post, index, isMobile, currentSlide }) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const contentVariants = {
    hover: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const textVariants = {
    hover: {
      x: 5,
      transition: {
        type: "spring",
        stiffness: 400
      }
    }
  };

  const shouldAnimate = !isMobile || currentSlide === index;

  return (
    <motion.article
      className="group cursor-pointer h-full"
      variants={isMobile ? undefined : contentVariants}
      whileHover={isMobile ? undefined : "hover"}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : false}
      transition={shouldAnimate ? { delay: index * 0.1 + 0.3 } : undefined}
    >
      {/* Image Container */}
      <motion.div 
        className="relative h-[200px] md:h-[250px] rounded-2xl md:rounded-3xl overflow-hidden mb-4 md:mb-6"
        variants={isMobile ? undefined : imageVariants}
        whileHover={isMobile ? undefined : "hover"}
      >
        {/* Loading Skeleton */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse" />
        )}
        
        {/* Actual Image */}
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          style={{ opacity: isImageLoaded ? 1 : 0, transition: 'opacity 0.6s ease' }}
          onLoad={() => setIsImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Gradient Overlay on Hover */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        
        {/* Read Time Badge */}
        {shouldAnimate && (
          <motion.span 
            className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-xs px-3 py-1 rounded-full"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.4 }}
          >
            {post.readTime}
          </motion.span>
        )}
      </motion.div>

      {/* Category & Date */}
      {shouldAnimate && (
        <motion.div 
          className="flex items-center gap-3 mb-3 md:mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          <span 
            className="text-xs bg-black text-white px-3 py-1 rounded-full"
          >
            {post.category}
          </span>
          <span className="text-xs text-neutral-500">{post.date}</span>
        </motion.div>
      )}

      {/* Title */}
      {shouldAnimate && (
        <motion.h3 
          className="mb-3 md:mb-4 text-lg md:text-xl font-bold group-hover:text-neutral-600 transition-colors line-clamp-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.6 }}
        >
          {post.title}
        </motion.h3>
      )}

      {/* Excerpt */}
      {shouldAnimate && (
        <motion.p 
          className="text-neutral-600 text-sm md:text-base mb-4 md:mb-6 line-clamp-2 md:line-clamp-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.7 }}
        >
          {post.excerpt}
        </motion.p>
      )}

      {/* Read More Button */}
      {shouldAnimate && (
        <motion.button 
          className="flex items-center gap-2 text-sm md:text-base hover:underline"
          variants={isMobile ? undefined : textVariants}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.8 }}
        >
          Read More
          <span className="inline-block group-hover:translate-x-1 transition-transform">
            →
          </span>
        </motion.button>
      )}
    </motion.article>
  );
}