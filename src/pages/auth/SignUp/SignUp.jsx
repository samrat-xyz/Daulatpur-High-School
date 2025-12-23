import React from 'react';
import { Mail, Lock, User, Phone, Calendar, School, Eye, EyeOff } from 'lucide-react';
import RegisterUnderConstruction from '../../../components/RegisterUnderConstruction/RegisterUnderConstruction';

function SignUp() {
  return (
    // <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
    //   <div className="max-w-4xl mx-auto">
    //     {/* Header */}
    //     <div className="text-center mb-10">
    //       <h1 className="text-3xl md:text-4xl font-bold text-green-700 mb-3">
    //         দৌলতপুর উচ্চ বিদ্যালয়
    //       </h1>
    //       <p className="text-gray-600 text-lg">Student Registration Portal</p>
    //     </div>

    //     <div className="flex flex-col lg:flex-row gap-10">
    //       {/* Left Side - Form */}
    //       <div className="lg:w-2/3">
    //         <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
    //           <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Student Account</h2>
    //           <p className="text-gray-600 mb-6">Fill in your details to register as a student</p>

    //           <form className="space-y-6">
    //             {/* Student Information */}
    //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //               {/* Full Name */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <User className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Full Name *
    //                 </label>
    //                 <input
    //                   type="text"
    //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                   placeholder="Enter your full name"
    //                 />
    //               </div>

    //               {/* Email */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <Mail className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Email Address *
    //                 </label>
    //                 <input
    //                   type="email"
    //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                   placeholder="student@example.com"
    //                 />
    //               </div>

    //               {/* Phone */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <Phone className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Phone Number *
    //                 </label>
    //                 <input
    //                   type="tel"
    //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                   placeholder="01XXXXXXXXX"
    //                 />
    //               </div>

    //               {/* Date of Birth */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <Calendar className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Date of Birth *
    //                 </label>
    //                 <input
    //                   type="date"
    //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                 />
    //               </div>

    //               {/* Grade */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <School className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Class/Grade *
    //                 </label>
    //                 <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all">
    //                   <option value="">Select your grade</option>
    //                   <option>Class 6</option>
    //                   <option>Class 7</option>
    //                   <option>Class 8</option>
    //                   <option>Class 9</option>
    //                   <option>Class 10</option>
    //                   <option>Class 11</option>
    //                   <option>Class 12</option>
    //                 </select>
    //               </div>
    //             </div>

    //             {/* Guardian Information */}
    //             <div className="pt-6 border-t">
    //               <h3 className="text-lg font-semibold text-gray-800 mb-4">Guardian Information</h3>
    //               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //                 <div>
    //                   <label className="block text-sm font-medium text-gray-700 mb-2">
    //                     Guardian's Name *
    //                   </label>
    //                   <input
    //                     type="text"
    //                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                     placeholder="Guardian's full name"
    //                   />
    //                 </div>

    //                 <div>
    //                   <label className="block text-sm font-medium text-gray-700 mb-2">
    //                     Guardian's Phone (Optional)
    //                   </label>
    //                   <input
    //                     type="tel"
    //                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                     placeholder="01XXXXXXXXX"
    //                   />
    //                 </div>
    //               </div>
    //             </div>

    //             {/* Password Fields */}
    //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //               {/* Password */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   <Lock className="inline w-4 h-4 mr-2 text-green-600" />
    //                   Password *
    //                 </label>
    //                 <div className="relative">
    //                   <input
    //                     type="password"
    //                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12"
    //                     placeholder="Minimum 8 characters"
    //                   />
    //                   <button
    //                     type="button"
    //                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
    //                   >
    //                     <Eye size={20} />
    //                   </button>
    //                 </div>
    //               </div>

    //               {/* Confirm Password */}
    //               <div>
    //                 <label className="block text-sm font-medium text-gray-700 mb-2">
    //                   Confirm Password *
    //                 </label>
    //                 <div className="relative">
    //                   <input
    //                     type="password"
    //                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12"
    //                     placeholder="Confirm your password"
    //                   />
    //                   <button
    //                     type="button"
    //                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
    //                   >
    //                     <EyeOff size={20} />
    //                   </button>
    //                 </div>
    //               </div>
    //             </div>

    //             {/* Address */}
    //             <div>
    //               <label className="block text-sm font-medium text-gray-700 mb-2">
    //                 Address *
    //               </label>
    //               <textarea
    //                 rows="3"
    //                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
    //                 placeholder="Enter your full address"
    //               />
    //             </div>

    //             {/* Terms and Conditions */}
    //             <div className="flex items-start space-x-3">
    //               <input
    //                 type="checkbox"
    //                 id="terms"
    //                 className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-green-500"
    //               />
    //               <label htmlFor="terms" className="text-gray-700 text-sm">
    //                 I agree to the <a href="#" className="text-green-600 hover:text-green-700 font-medium">Terms & Conditions</a> and <a href="#" className="text-green-600 hover:text-green-700 font-medium">Privacy Policy</a> of দৌলতপুর উচ্চ বিদ্যালয়
    //               </label>
    //             </div>

    //             {/* Submit Button */}
    //             <button
    //               type="submit"
    //               className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
    //             >
    //               Create Account
    //             </button>

    //             {/* Login Link */}
    //             <div className="text-center">
    //               <p className="text-gray-600">
    //                 Already have an account? 
    //                 <a href="#" className="text-green-600 hover:text-green-700 font-medium ml-2">
    //                   Sign In
    //                 </a>
    //               </p>
    //             </div>
    //           </form>
    //         </div>
    //       </div>

    //       {/* Right Side - Info Panel */}
    //       <div className="lg:w-1/3">
    //         <div className="bg-gradient-to-br from-green-600 to-green-800 text-white rounded-2xl shadow-xl p-8 h-full">
    //           <div className="mb-8">
    //             <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
    //               <School size={40} />
    //             </div>
    //             <h3 className="text-2xl font-bold text-center mb-3">Why Register?</h3>
    //             <p className="text-center text-green-100">
    //               Join our digital learning community and access exclusive resources
    //             </p>
    //           </div>

    //           <div className="space-y-6 mb-8">
    //             <div className="flex items-start">
    //               <div className="bg-white/20 p-2 rounded-lg mr-4">
    //                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    //                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //                 </svg>
    //               </div>
    //               <div>
    //                 <h4 className="font-semibold mb-1">Digital Library Access</h4>
    //                 <p className="text-sm text-green-100">Access thousands of e-books and study materials</p>
    //               </div>
    //             </div>

    //             <div className="flex items-start">
    //               <div className="bg-white/20 p-2 rounded-lg mr-4">
    //                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    //                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //                 </svg>
    //               </div>
    //               <div>
    //                 <h4 className="font-semibold mb-1">Online Class Schedule</h4>
    //                 <p className="text-sm text-green-100">Get real-time updates about class schedules</p>
    //               </div>
    //             </div>

    //             <div className="flex items-start">
    //               <div className="bg-white/20 p-2 rounded-lg mr-4">
    //                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    //                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //                 </svg>
    //               </div>
    //               <div>
    //                 <h4 className="font-semibold mb-1">Result Tracking</h4>
    //                 <p className="text-sm text-green-100">Track your academic progress and results</p>
    //               </div>
    //             </div>

    //             <div className="flex items-start">
    //               <div className="bg-white/20 p-2 rounded-lg mr-4">
    //                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    //                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //                 </svg>
    //               </div>
    //               <div>
    //                 <h4 className="font-semibold mb-1">Parent-Teacher Communication</h4>
    //                 <p className="text-sm text-green-100">Direct communication channel with teachers</p>
    //               </div>
    //             </div>
    //           </div>

    //           {/* Contact Info */}
    //           <div className="pt-6 border-t border-white/20">
    //             <h4 className="font-semibold mb-3">Need Help?</h4>
    //             <div className="space-y-2">
    //               <p className="text-sm text-green-100">
    //                 📞 Call us: +880 1234-567890
    //               </p>
    //               <p className="text-sm text-green-100">
    //                 ✉️ Email: admin@daulatpurhigh.edu
    //               </p>
    //               <p className="text-sm text-green-100">
    //                 🏢 Visit: দৌলতপুর উচ্চ বিদ্যালয়, আপনার শহর
    //               </p>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <>
    <RegisterUnderConstruction></RegisterUnderConstruction>
    </>
  );
}

export default SignUp;