import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

function LoginUnderConstruction() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">🔑</span>
            <h1 className="text-2xl font-bold text-white">লগইন সিস্টেম</h1>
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
            {/* Animated Key Icon */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotateY: [0, 180, 360]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-6xl">🔒</span>
              </div>
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              <span className="text-blue-600">লগইন পোর্টাল</span>
              <br />
              <span className="text-2xl text-yellow-600">নিরাপত্তা আপগ্রেড চলছে! 🛡️</span>
            </h1>

            {/* Security Message */}
            <div className="mb-8 space-y-4">
              <p className="text-gray-600 text-lg">
                আপনার নিরাপত্তা আমাদের অগ্রাধিকার! আমরা আমাদের লগইন সিস্টেমে 
                নতুন নিরাপত্তা স্তর যোগ করছি।
              </p>
              
              <div className="inline-block bg-blue-50 border-l-4 border-blue-500 p-4 text-left">
                <p className="text-blue-800 font-medium">
                  🚀 নতুন নিরাপত্তা বৈশিষ্ট্য:
                </p>
                <ul className="mt-2 space-y-1 text-sm text-blue-700">
                  <li>• দ্বি-স্তরীয় প্রমাণীকরণ (2FA)</li>
                  <li>• বায়োমেট্রিক লগইন সাপোর্ট</li>
                  <li>• রিয়েল-টাইম সিকিউরিটি মনিটরিং</li>
                  <li>• মোবাইল OTP ভেরিফিকেশন</li>
                  <li>• ডিভাইস পরিচালনা সিস্টেম</li>
                </ul>
              </div>
            </div>

            {/* Security Level Indicator */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-blue-700">
                  নিরাপত্তা লেভেল
                </span>
                <span className="text-sm font-medium text-blue-700">
                  ৯০% সম্পূর্ণ
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "90%" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full"
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">পুরাতন</span>
                <span className="text-xs text-gray-500">নতুন</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                আনুমানিক সময়: ১-২ কার্যদিবস
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="mb-8 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-4">
              <p className="text-blue-800 font-medium mb-2">
                ⏳ প্রত্যাবর্তনের সময়:
              </p>
              <div className="flex justify-center gap-4">
                <div className="text-center">
                  <div className="bg-white rounded-lg p-2 shadow">
                    <span className="text-2xl font-bold text-blue-600">2</span>
                  </div>
                  <span className="text-xs text-gray-600 mt-1">দিন</span>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-lg p-2 shadow">
                    <span className="text-2xl font-bold text-blue-600">12</span>
                  </div>
                  <span className="text-xs text-gray-600 mt-1">ঘণ্টা</span>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-lg p-2 shadow">
                    <span className="text-2xl font-bold text-blue-600">45</span>
                  </div>
                  <span className="text-xs text-gray-600 mt-1">মিনিট</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 w-full max-w-xs mx-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <span>🏠 হোমপেজে ফিরে যান</span>
                </Link>
              </motion.div>

              {/* Admin Access Notice */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-4">
                <p className="text-yellow-800 text-sm">
                  <span className="font-medium">পরীক্ষামূলক অ্যাক্সেস:</span>
                  শুধুমাত্র এডমিন ও শিক্ষকবৃন্দ নির্দিষ্ট লিঙ্কের মাধ্যমে অ্যাক্সেস পাবেন।
                </p>
              </div>

              {/* Contact Info */}
              <div className="pt-4 space-y-2">
                <p className="text-gray-500 text-sm">
                  জরুরী সাহায্যের প্রয়োজন?
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <p className="text-blue-700 font-medium text-sm">
                    📞 হেল্পডেস্ক: +৮৮০ ১৬৭৭-৭৭৭৭৭৭
                  </p>
                  <p className="text-blue-700 font-medium text-sm">
                    📧 IT সাপোর্ট: it-support@daulatpurhigh.edu
                  </p>
                </div>
              </div>

              {/* Fun Message */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center justify-center gap-2 text-gray-500 mt-4"
              >
                <span>⏰</span>
                <span className="text-sm">শীঘ্রই আপনার জন্য অপেক্ষা করছে!</span>
                <span>✨</span>
              </motion.div>
            </div>

            {/* Decorative Security Shield */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-8"
            >
              <span className="text-4xl">🛡️</span>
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
              <span>🔐</span>
              <span className="text-gray-400 text-xs">
                আপনার তথ্য নিরাপদে সংরক্ষিত
              </span>
              <span>✅</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginUnderConstruction;