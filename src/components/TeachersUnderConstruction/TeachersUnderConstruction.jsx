import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

function TeachersUnderConstruction() {
 

 

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Simple Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">👨‍🏫</span>
            <h1 className="text-2xl font-bold text-white">শিক্ষকবৃন্দ</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            {/* Construction Icon */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-6xl">📚</span>
              </div>
            </motion.div>

            {/* Funny Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              <span className="text-blue-600">শিক্ষকদের পৃষ্ঠা</span>
              <br />
              <span className="text-2xl text-yellow-600">এখনো তৈরি হচ্ছে! 🚧</span>
            </h1>

           

            {/* Simple Message */}
            <p className="text-gray-600 text-lg mb-8">
              আমাদের অভিজ্ঞ শিক্ষকমন্ডলীর তথ্য সংগ্রহ ও আপডেট করা হচ্ছে। 
              শীঘ্রই তাদের সাথে পরিচিত হতে পারবেন!
            </p>


            

            {/* Simple Actions */}
            <div className="space-y-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 w-full max-w-xs mx-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <span>🏠 হোমপেজে ফিরে যান</span>
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-gray-500">
                <span>☕</span>
                <span className="text-sm">এক কাপ চা পান করুন এবং অপেক্ষা করুন!</span>
              </div>
            </div>

            {/* Simple Decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mt-8 opacity-10"
            >
              <span className="text-6xl">🎓</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Simple Footer */}
      <div className="border-t border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} দৌলতপুর উচ্চ বিদ্যালয়
            </p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span>😉</span>
              <span className="text-gray-400 text-xs">শীঘ্রই দেখা হবে!</span>
              <span>🎉</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Emojis */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{
              x: Math.random() * 100 + 'vw',
              y: Math.random() * 100 + 'vh',
              rotate: 0
            }}
            animate={{
              y: [null, Math.random() * 100 + 'vh'],
              rotate: [0, 360]
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {i % 3 === 0 ? "📝" : i % 3 === 1 ? "✏️" : "📚"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default TeachersUnderConstruction;