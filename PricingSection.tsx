import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "forever",
      description: "Perfect for small teams just getting started",
      features: [
        "Up to 5 team members",
        "Basic project management",
        "5GB storage",
        "Community support",
        "Mobile app access",
      ],
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$12",
      period: "per user/month",
      description: "For growing teams that need more power",
      features: [
        "Unlimited team members",
        "Advanced project management",
        "100GB storage",
        "Priority support",
        "Advanced analytics",
        "Custom integrations",
        "Team collaboration tools",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For large organizations with specific needs",
      features: [
        "Everything in Professional",
        "Unlimited storage",
        "Dedicated account manager",
        "24/7 premium support",
        "Advanced security",
        "Custom workflows",
        "SLA guarantee",
      ],
      highlighted: false,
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
    setCurrentSlide((prev) => (prev + 1) % plans.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + plans.length) % plans.length);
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
      scale: 1.03,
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

  if (!isClient) {
    return (
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto text-base md:text-lg">
            Choose the plan that's right for your team. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Desktop Grid for SSR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl p-6 md:p-8 transition-all h-full flex flex-col ${
                plan.highlighted
                  ? "bg-black text-white shadow-2xl"
                  : "bg-white hover:shadow-xl border border-gray-100"
              }`}
            >
              <PricingCard plan={plan} index={index} isMobile={false} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      className="px-4 md:px-8 py-16 md:py-24 max-w-[1400px] mx-auto overflow-hidden"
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
          Simple, Transparent Pricing
        </h2>
        <motion.p 
          className="text-neutral-600 max-w-2xl mx-auto text-base md:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Choose the plan that's right for your team. All plans include a 14-day free trial.
        </motion.p>
      </motion.div>

      {/* Mobile Slider Controls */}
      {isMobile && (
        <div className="flex justify-center items-center mb-6 gap-4">
          <motion.button
            onClick={prevSlide}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Previous plan"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <span className="text-sm font-medium px-4 py-1 bg-gray-100 rounded-full">
            {currentSlide + 1} / {plans.length}
          </span>
          <motion.button
            onClick={nextSlide}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Next plan"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      )}

      {/* Pricing Grid / Slider */}
      <div className="relative">
        {isMobile ? (
          // Mobile Slider with Framer Motion
          <div className="relative h-[500px] overflow-hidden">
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
                <PricingCard 
                  plan={plans[currentSlide]} 
                  index={currentSlide} 
                  isMobile={isMobile} 
                  currentSlide={currentSlide}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          // Desktop Grid
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                <PricingCard plan={plan} index={index} isMobile={isMobile} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Dots Indicator */}
      {isMobile && (
        <div className="flex justify-center mt-8 gap-2">
          {plans.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index 
                  ? 'bg-black' 
                  : 'bg-gray-300'
              }`}
              aria-label={`Go to plan ${index + 1}`}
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
    </motion.section>
  );
}

// Extracted Pricing Card Component
function PricingCard({ plan, index, isMobile, currentSlide }) {
  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const shouldAnimate = !isMobile || currentSlide === index;

  return (
    <motion.div
      className={`rounded-3xl p-6 md:p-8 transition-all h-full flex flex-col ${
        plan.highlighted
          ? "bg-black text-white shadow-2xl"
          : "bg-white hover:shadow-xl border border-gray-100"
      } ${!isMobile && plan.highlighted ? "md:scale-105" : ""}`}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : false}
      transition={{ delay: index * 0.1 + 0.3 }}
    >
      {plan.highlighted && (
        <motion.div
          className="inline-block bg-white text-black px-3 py-1 rounded-full text-xs mb-4 self-start"
          initial={{ scale: 0 }}
          animate={shouldAnimate ? { scale: 1 } : false}
          transition={{ type: "spring", delay: index * 0.1 + 0.4 }}
        >
          Most Popular
        </motion.div>
      )}
      
      <h3 className={`text-xl md:text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-neutral-900"}`}>
        {plan.name}
      </h3>
      
      <div className="my-4 md:my-6">
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl md:text-4xl font-bold ${plan.highlighted ? "text-white" : "text-neutral-900"}`}>
            {plan.price}
          </span>
        </div>
        <p className={`text-sm md:text-base ${plan.highlighted ? "text-white/70" : "text-neutral-500"}`}>
          {plan.period}
        </p>
      </div>
      
      <p className={`text-sm mb-6 md:mb-8 ${plan.highlighted ? "text-white/80" : "text-neutral-600"}`}>
        {plan.description}
      </p>
      
      <motion.button
        className={`w-full py-3 md:py-4 rounded-full font-medium transition-colors mb-6 md:mb-8 ${
          plan.highlighted
            ? "bg-white text-black hover:bg-neutral-100"
            : "bg-black text-white hover:bg-neutral-800"
        }`}
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={shouldAnimate ? { opacity: 1 } : false}
        transition={{ delay: index * 0.1 + 0.5 }}
      >
        Get Started
      </motion.button>
      
      <ul className="space-y-2 md:space-y-3 flex-grow">
        {plan.features.map((feature, featureIndex) => (
          <motion.li 
            key={featureIndex} 
            className="flex items-start gap-2 text-sm md:text-base"
            custom={featureIndex}
            initial={shouldAnimate ? { opacity: 0, x: -20 } : false}
            animate={shouldAnimate ? { opacity: 1, x: 0 } : false}
            transition={{
              delay: featureIndex * 0.05 + index * 0.1 + 0.6,
              duration: 0.3
            }}
          >
            <motion.svg
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                plan.highlighted ? "text-white" : "text-neutral-900"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              initial={shouldAnimate ? { scale: 0 } : false}
              animate={shouldAnimate ? { scale: 1 } : false}
              transition={{ delay: featureIndex * 0.05 + index * 0.1 + 0.7 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </motion.svg>
            <span className={plan.highlighted ? "text-white/90" : "text-neutral-600"}>
              {feature}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

// Don't forget to import AnimatePresence at the top
import { AnimatePresence } from 'framer-motion';