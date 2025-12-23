import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

function RegisterUnderConstruction() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      {/* Simple Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">📝</span>
            <h1 className="text-2xl font-bold text-white">রেজিস্ট্রেশন</h1>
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
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-6xl">🔐</span>
              </div>
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              <span className="text-green-600">রেজিস্ট্রেশন সিস্টেম</span>
              <br />
              <span className="text-2xl text-yellow-600">আপগ্রেড চলছে! 🚀</span>
            </h1>

            

            {/* Progress Bar */}
            

            {/* Actions */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 w-full max-w-xs mx-auto px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <span>🏠 হোমপেজে ফিরে যান</span>
                </Link>
              </motion.div>

             

              

              <div className="flex items-center justify-center gap-2 text-gray-500 mt-4">
                <span>☕</span>
                <span className="text-sm">একটু ধৈর্য ধরে অপেক্ষা করুন!</span>
                <span>🙏</span>
              </div>
            </div>

            {/* Decorative Element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="mt-8 opacity-10"
            >
              <span className="text-6xl">🎓</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} দৌলতপুর উচ্চ বিদ্যালয়
            </p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span>⏳</span>
              <span className="text-gray-400 text-xs">
                দ্রুত ফিরে আসছি উন্নত সেবা নিয়ে!
              </span>
              <span>✨</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterUnderConstruction;