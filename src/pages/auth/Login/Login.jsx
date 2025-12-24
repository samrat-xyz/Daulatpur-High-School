import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, Eye, EyeOff, School, BookOpen, Users, Shield, ArrowRight, LogIn } from 'lucide-react';
import { Link } from 'react-router';

function Login() {
  const [userType, setUserType] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      userType: 'student',
      email: '',
      password: '',
      rememberMe: false
    }
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    console.log('Login Data:', data);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert(`Login successful! Welcome ${data.email}`);
    setIsLoading(false);
    reset();
  };

  const handleForgotPassword = () => {
    alert(`Password reset link sent to your ${userType} email`);
  };

  const handleGoogleLogin = () => {
    alert(`Redirecting to Google login for ${userType}`);
  };

  const handleMicrosoftLogin = () => {
    alert(`Redirecting to Microsoft login for ${userType}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center">
              <School size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            দৌলতপুর উচ্চ বিদ্যালয়
          </h1>
          <p className="text-gray-600 text-lg">Digital Learning Management System</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Side - Login Form */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
                  <p className="text-gray-600 mt-1">
                    Sign in to your {userType} account to continue
                  </p>
                </div>
                <div className="hidden md:block">
                  <LogIn size={48} className="text-green-600" />
                </div>
              </div>

              {/* User Type Selection */}
              <div className="mb-10">
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Select Account Type *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { id: 'student', label: 'Student', icon: School, color: 'from-blue-500 to-blue-600' },
                    { id: 'teacher', label: 'Teacher', icon: BookOpen, color: 'from-green-500 to-green-600' },
                    { id: 'guardian', label: 'Guardian', icon: Users, color: 'from-purple-500 to-purple-600' },
                    { id: 'admin', label: 'Admin', icon: Shield, color: 'from-red-500 to-red-600' }
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setUserType(type.id)}
                      className={`relative px-4 py-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
                        userType === type.id 
                          ? `border-transparent bg-gradient-to-r ${type.color} text-white shadow-lg` 
                          : 'border-gray-200 hover:border-gray-300 bg-white text-gray-700 hover:shadow-md'
                      }`}
                    >
                      <type.icon className={`inline w-5 h-5 mr-2 ${userType === type.id ? 'text-white' : 'text-gray-500'}`} />
                      <span className="font-medium">{type.label}</span>
                      
                      {userType === type.id && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${type.color}`}></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <input type="hidden" {...register('userType', { required: true })} value={userType} />
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Email/Username Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="inline w-4 h-4 mr-2 text-green-600" />
                    {userType === 'student' ? 'Student ID / Email' : 
                     userType === 'teacher' ? 'Teacher ID / Email' : 
                     userType === 'guardian' ? 'Guardian ID / Email' : 
                     'Admin Username / Email'} *
                  </label>
                  <input
                    type="text"
                    className={`w-full px-4 py-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder={
                      userType === 'student' ? 'student@daulatpurhigh.edu' : 
                      userType === 'teacher' ? 'teacher@daulatpurhigh.edu' : 
                      userType === 'guardian' ? 'guardian@example.com' : 
                      'admin@daulatpurhigh.edu'
                    }
                    {...register('email', { 
                      required: `${userType === 'student' ? 'Student ID' : 
                                userType === 'teacher' ? 'Teacher ID' : 
                                userType === 'guardian' ? 'Guardian ID' : 'Admin username'} is required`,
                      pattern: {
                        value: userType === 'admin' ? 
                          /^[a-zA-Z0-9._-]+$/ : 
                          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: userType === 'admin' ? 
                          'Invalid username format' : 
                          'Invalid email address'
                      }
                    })}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Lock className="inline w-4 h-4 mr-2 text-green-600" />
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className={`w-full px-4 py-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg pr-12 ${
                        errors.password ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your password"
                      {...register('password', { 
                        required: 'Password is required',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters'
                        }
                      })}
                    />
                    <button
                      type="button"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      className="w-5 h-5 text-green-600 rounded focus:ring-green-500 border-gray-300"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label htmlFor="rememberMe" className="ml-2 text-gray-700 font-medium">
                      Remember me
                    </label>
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-green-600 hover:text-green-700 font-semibold transition-colors flex items-center"
                  >
                    Forgot Password?
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                    isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:from-green-700 hover:to-green-800'
                  }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    `Sign In as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`
                  )}
                </button>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>

                {/* Social Login Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span className="font-medium text-gray-700">Google</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMicrosoftLogin}
                    className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-6 h-6 mr-3" viewBox="0 0 23 23">
                      <path fill="#f3f3f3" d="M0 0h23v23H0z"/>
                      <path fill="#f35325" d="M1 1h10v10H1z"/>
                      <path fill="#81bc06" d="M12 1h10v10H12z"/>
                      <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                      <path fill="#ffba08" d="M12 12h10v10H12z"/>
                    </svg>
                    <span className="font-medium text-gray-700">Microsoft</span>
                  </button>
                </div>

                {/* Registration Link */}
                <div className="text-center pt-6 border-t border-gray-200">
                  <p className="text-gray-600">
                    Don't have an account? 
                    <Link 
                      to="/signup" 
                      className="ml-2 text-green-600 hover:text-green-700 font-bold transition-colors"
                    >
                      Register Now
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Quick Links */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="#" className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="text-green-600 font-semibold">Visitor Access</div>
                <div className="text-sm text-gray-600">Browse without login</div>
              </a>
              <a href="#" className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="text-green-600 font-semibold">Help & Support</div>
                <div className="text-sm text-gray-600">Get assistance</div>
              </a>
              <a href="#" className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="text-green-600 font-semibold">System Status</div>
                <div className="text-sm text-gray-600">Check server status</div>
              </a>
            </div>
          </div>

          {/* Right Side - Information Panel */}
          <div className="lg:w-1/3">
            <div className="bg-gradient-to-br from-green-600 to-green-800 text-white rounded-2xl shadow-2xl p-8 h-full">
              <div className="mb-10">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  {userType === 'student' ? <School size={48} /> :
                   userType === 'teacher' ? <BookOpen size={48} /> :
                   userType === 'guardian' ? <Users size={48} /> :
                   <Shield size={48} />}
                </div>
                <h3 className="text-2xl font-bold text-center mb-3">
                  {userType === 'student' ? 'Student Portal' : 
                   userType === 'teacher' ? 'Teacher Dashboard' : 
                   userType === 'guardian' ? 'Parent Portal' : 
                   'Admin Panel'}
                </h3>
                <p className="text-center text-green-100">
                  {userType === 'student' ? 'Access your courses, assignments, and grades' :
                   userType === 'teacher' ? 'Manage classes, assignments, and student progress' :
                   userType === 'guardian' ? 'Monitor your child\'s academic journey' :
                   'Manage school operations and users'}
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6 mb-10">
                {(userType === 'student' ? [
                  { title: 'Course Materials', desc: 'Access all study materials and resources' },
                  { title: 'Assignment Submission', desc: 'Submit assignments online' },
                  { title: 'Grade Tracking', desc: 'Monitor your academic performance' },
                  { title: 'Online Classes', desc: 'Join virtual classroom sessions' }
                ] : userType === 'teacher' ? [
                  { title: 'Class Management', desc: 'Create and manage your classes' },
                  { title: 'Grade Assignment', desc: 'Evaluate and grade student work' },
                  { title: 'Attendance Tracking', desc: 'Monitor student attendance' },
                  { title: 'Resource Sharing', desc: 'Share materials with students' }
                ] : userType === 'guardian' ? [
                  { title: 'Progress Reports', desc: 'View detailed progress reports' },
                  { title: 'Attendance Monitor', desc: 'Track your child\'s attendance' },
                  { title: 'Teacher Communication', desc: 'Communicate with teachers' },
                  { title: 'Fee Status', desc: 'Check fee payment status' }
                ] : [
                  { title: 'User Management', desc: 'Manage all user accounts' },
                  { title: 'System Configuration', desc: 'Configure school settings' },
                  { title: 'Reports & Analytics', desc: 'View comprehensive reports' },
                  { title: 'Data Management', desc: 'Manage school data' }
                ]).map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-white/20 p-2 rounded-lg mr-4">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-green-100">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">1,500+</div>
                  <div className="text-sm text-green-100">Active Students</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">85+</div>
                  <div className="text-sm text-green-100">Faculty Members</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-sm text-green-100">Satisfaction Rate</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-green-100">Support Available</div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-6 border-t border-white/20">
                <h4 className="font-semibold mb-4">Need Assistance?</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <span className="text-sm">+880 1234-567890</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <span className="text-sm">support@daulatpurhigh.edu</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm">দৌলতপুর, আপনার শহর</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} দৌলতপুর উচ্চ বিদ্যালয়. All rights reserved.</p>
          <div className="mt-2 space-x-6">
            <a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-green-600 transition-colors">Accessibility</a>
            <a href="#" className="hover:text-green-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;