import React from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  Users, 
  Target, 
  Heart,
  Clock,
  BookOpen,
  GraduationCap,
  Star,
  CheckCircle
} from "lucide-react";

function About() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const missionValues = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Our Mission",
      description: "To provide quality education that empowers students to become responsible citizens and lifelong learners.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Our Vision",
      description: "To be a leading educational institution that nurtures innovation, excellence, and character development.",
      color: "from-red-500 to-pink-400"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Our Values",
      description: "Integrity, Excellence, Respect, and Community service form the core of our educational philosophy.",
      color: "from-green-500 to-emerald-400"
    }
  ];

  const achievements = [
    { year: "1973", title: "School Established", description: "Founded with 50 students" },
    { year: "1995", title: "National Recognition", description: "Awarded Best School in District" },
    { year: "2010", title: "Digital Classroom", description: "Modern computer lab established" },
    { year: "2023", title: "50 Years Celebration", description: "Golden jubilee celebration" }
  ];

  const features = [
    "Modern Science Laboratories",
    "Digital Classroom Technology",
    "Well-stocked Library",
    "Sports Facilities",
    "Career Counseling",
    "Extracurricular Activities",
    "Safe & Secure Campus",
    "Transportation Service"
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-700 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About <span className="text-yellow-300">Daulatpur High School</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Nurturing young minds since 1973 with excellence in education and character building
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Overview Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
          >
            <motion.div variants={itemVariants} className="lg:pr-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-green-600">Journey</span> of Excellence
              </h2>
              <p className="text-gray-700 text-lg mb-6">
                Established in 1973, Daulatpur High School has been a beacon of quality education 
                in Homna, Cumilla for over five decades. What began as a small institution with 
                just 50 students has grown into a premier educational center nurturing thousands 
                of young minds.
              </p>
              <p className="text-gray-700 text-lg mb-6">
                Our school stands on the pillars of academic excellence, moral integrity, and 
                holistic development. We believe that education should not only impart knowledge 
                but also shape character and instill values that last a lifetime.
              </p>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-gray-900">50+ Years</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-gray-900">5000+ Alumni</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-gray-900">Award Winning</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop"
                alt="School Campus"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-full">
                    <GraduationCap className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Established 1973</h4>
                    <p className="text-sm text-gray-600">Five decades of excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Mission, Vision, Values */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {missionValues.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className={`mb-6 p-4 bg-gradient-to-br ${item.color} rounded-2xl w-16 h-16 flex items-center justify-center`}>
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-green-600">Facilities</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Modern infrastructure designed to support comprehensive learning and development
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
                >
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-green-600">Milestones</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                A journey of continuous growth and achievement
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>
              
              <div className="space-y-12">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className="w-1/2 px-8">
                      <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-200 ${
                        index % 2 === 0 ? 'text-right' : 'text-left'
                      }`}>
                        <div className="text-2xl font-bold text-green-600 mb-2">{achievement.year}</div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h4>
                        <p className="text-gray-600">{achievement.description}</p>
                      </div>
                    </div>
                    
                    <div className="absolute left-1/2 transform -translate-x-1/2">
                      <div className="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-lg"></div>
                    </div>
                    
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 md:p-12 text-center border border-green-100"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Join Our Educational Community
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Be part of a legacy that shapes future leaders, innovators, and responsible citizens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                Apply for Admission
              </button>
              <button className="px-8 py-4 bg-white text-gray-800 font-semibold rounded-2xl border border-gray-300 hover:border-green-500 hover:shadow-lg transition-all duration-300">
                Schedule a Visit
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default About;