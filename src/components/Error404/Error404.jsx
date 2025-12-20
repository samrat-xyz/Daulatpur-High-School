import React from "react";
import { motion } from "framer-motion";
import { 
  Home, 
  Search, 
  AlertCircle,
  ArrowLeft,
  School,
  RefreshCw
} from "lucide-react";
import { Link } from "react-router";

function Error404() {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <School className="w-6 h-6 text-white" />
              </div>
              <span className="text-white font-bold text-xl">Daulatpur High School</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Error Icon */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="relative inline-block">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle className="w-20 h-20 md:w-24 md:h-24 text-red-500" />
                </div>
                <motion.div
                  className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <span className="text-white font-bold text-lg">404</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Error Message */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
            >
              Page <span className="text-red-500">Not Found</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            >
              Oops! The page you're looking for seems to have wandered off. 
              It might have been moved, deleted, or perhaps never existed.
            </motion.p>

            {/* Search Suggestion */}
            <motion.div 
              variants={itemVariants}
              className="mb-12"
            >
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100 max-w-md mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <Search className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-gray-900">Search Suggestions</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Try searching for what you're looking for, or check if there's a typo in the URL.
                </p>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Back to Homepage
              </Link>
              
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-800 font-semibold rounded-2xl border border-gray-300 hover:border-green-500 hover:shadow-lg transition-all duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
              
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Page
              </button>
            </motion.div>

            {/* Help Section */}
            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-200 max-w-2xl mx-auto"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Need Help?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900 mb-2">Common Pages</h4>
                  <ul className="space-y-2">
                    <li>
                      <Link to="/" className="text-green-600 hover:text-green-700">
                        Home Page
                      </Link>
                    </li>
                    <li>
                      <Link to="/about" className="text-green-600 hover:text-green-700">
                        About School
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="text-green-600 hover:text-green-700">
                        Contact Information
                      </Link>
                    </li>
                    <li>
                      <Link to="/gallery" className="text-green-600 hover:text-green-700">
                        Photo Gallery
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900 mb-2">Quick Tips</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Check the URL for typos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Use the navigation menu</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span>Contact us if the problem persists</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-12 text-center"
            >
              <p className="text-gray-400 text-sm">
                Error Code: 404 • Page Not Found • Daulatpur High School
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="border-t border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Daulatpur High School. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs mt-1">
              If you believe this is an error, please contact the website administrator.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-green-300 rounded-full opacity-20"
            initial={{
              x: Math.random() * 100 + 'vw',
              y: Math.random() * 100 + 'vh',
            }}
            animate={{
              x: [null, Math.random() * 100 + 'vw'],
              y: [null, Math.random() * 100 + 'vh'],
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Error404;