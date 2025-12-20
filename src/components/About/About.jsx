import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        >
          {/* Text Section */}
          <motion.div 
            className="lg:w-1/2"
            variants={textVariants}
          >
            <div className="mb-8">
              <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                Established 1973
              </span>
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                variants={textVariants}
              >
                <span className="text-gray-900">About Our </span>
                <span className="text-green-600">School</span>
              </motion.h2>
              
              <motion.div className="w-24 h-1 bg-green-500 mb-8" variants={textVariants} />
              
              <motion.p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8" variants={textVariants}>
                For over 50 years, Riverside Academy has been a cornerstone of
                educational excellence in our community. We believe in nurturing not
                just academic achievement, but the whole student—developing critical
                thinkers, compassionate leaders, and lifelong learners.
              </motion.p>
              
              <motion.p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8" variants={textVariants}>
                Our dedicated faculty, state-of-the-art facilities, and commitment to
                innovation create an environment where every student can thrive and
                reach their full potential.
              </motion.p>
              
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10"
                variants={textVariants}
              >
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">50+</div>
                  <div className="text-gray-600 font-medium">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">100+</div>
                  <div className="text-gray-600 font-medium">Certified Teachers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">2000+</div>
                  <div className="text-gray-600 font-medium">Successful Alumni</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div 
            className="lg:w-1/2"
            variants={imageVariants}
          >
            <div className="relative">
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 bg-green-300 rounded-full opacity-20 -z-10"
                animate={{
                  y: [0, -10, 0],
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-300 rounded-full opacity-20 -z-10"
                animate={{
                  y: [0, 10, 0],
                  x: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              <motion.img
                src="https://newportbuzz.s3.amazonaws.com/uploads/2020/09/Pell-School-Covid-case-e1600285766831.jpg"
                alt="Students studying in library"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Quality Education</h4>
                    <p className="text-sm text-gray-600">Award-winning programs since 1973</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;