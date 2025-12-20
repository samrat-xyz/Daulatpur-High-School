import React, { useEffect, useState } from "react";
import { Users, UserCheck, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function Stats() {
  const [startCounting, setStartCounting] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      setStartCounting(true);
    }
  }, [inView]);

  const stats = [
    {
      icon: <Users className="w-10 h-10 md:w-12 md:h-12" />,
      value: 4781,
      label: "Students Enrolled",
      delay: 0.1,
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: <UserCheck className="w-10 h-10 md:w-12 md:h-12" />,
      value: 356,
      label: "Teachers",
      delay: 0.2,
      color: "from-emerald-500 to-green-400",
    },
    {
      icon: <GraduationCap className="w-10 h-10 md:w-12 md:h-12" />,
      value: 1500,
      label: "Passing to College",
      delay: 0.3,
      color: "from-purple-500 to-pink-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div 
      ref={ref}
      className="relative overflow-hidden py-16 md:py-20 bg-gradient-to-br from-green-500 to-emerald-600"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Our Achievements
          </h2>
          <p className="text-green-100 text-lg">
            Committed to excellence in education
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                y: -5,
              }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 shadow-xl">
                {/* Icon Container */}
                <div className={`mb-6 p-4 bg-gradient-to-br ${item.color} rounded-2xl w-20 h-20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>

                {/* Counter */}
                <div className="text-center mb-4">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {startCounting && (
                      <CountUp
                        start={0}
                        end={item.value}
                        duration={2}
                        delay={item.delay}
                        separator=","
                      />
                    )}
                    {item.value >= 1000 && <span className="text-3xl">+</span>}
                  </div>
                </div>

                {/* Label */}
                <h3 className="text-xl font-semibold text-white text-center">
                  {item.label}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Stats;