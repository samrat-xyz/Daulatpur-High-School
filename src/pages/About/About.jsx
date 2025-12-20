import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { 
  Award, 
  Users, 
  BookOpen,
  GraduationCap,
  Star,
  CheckCircle,
  Target,
  Heart
} from "lucide-react";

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

  const features = [
    "আধুনিক বিজ্ঞান গবেষণাগার",
    "ডিজিটাল ক্লাসরুম প্রযুক্তি",
    "সুসজ্জিত লাইব্রেরি",
    "ক্রীড়া সুবিধা",
    
    "পাঠক্রম বহির্ভূত কার্যকলাপ",
    "নিরাপদ ও সুরক্ষিত ক্যাম্পাস",
    
  ];

  const missionValues = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "আমাদের লক্ষ্য",
      description: "শিক্ষার্থীদের দায়িত্বশীল নাগরিক এবং আজীবন শিক্ষার্থী হিসেবে গড়ে তোলার জন্য মানসম্মত শিক্ষা প্রদান করা।"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "আমাদের দৃষ্টিভঙ্গি",
      description: "উদ্ভাবন, উৎকর্ষতা এবং চরিত্র বিকাশকে লালন করে এমন একটি শীর্ষস্থানীয় শিক্ষা প্রতিষ্ঠান হওয়া।"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "আমাদের মূল্যবোধ",
      description: "সততা, শ্রেষ্ঠত্ব, শ্রদ্ধা এবং সম্প্রদায় সেবা আমাদের শিক্ষা দর্শনের মূল বিষয়।"
    }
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
              ১৯৭৩ সাল থেকে শিক্ষা এবং চরিত্র গঠনে উৎকর্ষতার মাধ্যমে তরুণ মনকে লালন করা
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main About Section - Your Original Style */}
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
                  ৫০ বছরেরও বেশি সময় ধরে, কুমিল্লার হোমনায় দৌলতপুর উচ্চ বিদ্যালয় শিক্ষাগত উৎকর্ষতার ভিত্তিপ্রস্তর হয়ে দাঁড়িয়েছে। আমরা কেবল একাডেমিক কৃতিত্বই নয়, বরং সমগ্র শিক্ষার্থীর লালন-পালনে বিশ্বাস করি—সমালোচনামূলক চিন্তাবিদ, সহানুভূতিশীল নেতা এবং আজীবন শিক্ষার্থী গড়ে তোলা।
                </motion.p>
                
                <motion.p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8" variants={textVariants}>
                  আমাদের নিবেদিতপ্রাণ অনুষদ, অত্যাধুনিক সুযোগ-সুবিধা এবং উদ্ভাবনের প্রতি অঙ্গীকার এমন একটি পরিবেশ তৈরি করে যেখানে প্রতিটি শিক্ষার্থী উন্নতি করতে পারে এবং তাদের পূর্ণ সম্ভাবনায় পৌঁছাতে পারে।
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
                  src="https://i.ibb.co/7xTQBg4c/feb0a941-c282-4039-9abd-3a4082c2dc7d.jpg"
                  alt="Daulatpur High School Campus"
                  className="w-full h-auto rounded-3xl object-cover shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* <motion.div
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
                    
                  </div>
                </motion.div> */}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mission, Vision, Values Section */}
      <div className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-green-600">Philosophy</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              আমাদের শিক্ষা পদ্ধতিকে রূপদানকারী নির্দেশক নীতিগুলি
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionValues.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="mb-6 p-4 bg-green-100 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto">
                    <div className="text-green-600">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                  <p className="text-gray-600 text-center">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Facilities Section */}
      <div className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-green-600">Facilities</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
             ব্যাপক শিক্ষা ও উন্নয়নে সহায়তা করার জন্য পরিকল্পিত আধুনিক অবকাঠামো
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-green-200 transition-all duration-300"
              >
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700 font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 md:py-24 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Join Our Educational Community
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Be part of a legacy that shapes future leaders, innovators, and responsible citizens.
            </p>
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default About;