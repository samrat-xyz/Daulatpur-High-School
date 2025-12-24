import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, Phone, Calendar, School, Eye, EyeOff, BookOpen, Users } from 'lucide-react';
import { Link } from 'react-router';

function SignUp() {
  const [userType, setUserType] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      userType: 'student',
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      grade: '',
      subject: '',
      employeeId: '',
      guardianName: '',
      guardianPhone: '',
      password: '',
      confirmPassword: '',
      address: '',
      terms: false
    }
  });

  const password = watch('password');

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    // Here you would typically send the data to your backend
    alert(`Registration successful for ${data.userType}!`);
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green-700 mb-3">
            দৌলতপুর উচ্চ বিদ্যালয়
          </h1>
          <p className="text-gray-600 text-lg">Registration Portal</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Side - Form */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Account</h2>
              <p className="text-gray-600 mb-6">Fill in your details to register</p>

              {/* User Type Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  I am registering as *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserType('student')}
                    className={`px-4 py-3 rounded-lg border transition-all ${userType === 'student' 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : 'border-gray-300 hover:border-green-300'}`}
                  >
                    <School className="inline w-4 h-4 mr-2" />
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType('teacher')}
                    className={`px-4 py-3 rounded-lg border transition-all ${userType === 'teacher' 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : 'border-gray-300 hover:border-green-300'}`}
                  >
                    <BookOpen className="inline w-4 h-4 mr-2" />
                    Teacher
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType('guardian')}
                    className={`px-4 py-3 rounded-lg border transition-all ${userType === 'guardian' 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : 'border-gray-300 hover:border-green-300'}`}
                  >
                    <Users className="inline w-4 h-4 mr-2" />
                    Guardian
                  </button>
                </div>
                <input type="hidden" {...register('userType', { required: true })} value={userType} />
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="inline w-4 h-4 mr-2 text-green-600" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                      {...register('fullName', { 
                        required: 'Full name is required',
                        minLength: {
                          value: 3,
                          message: 'Name must be at least 3 characters'
                        }
                      })}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="inline w-4 h-4 mr-2 text-green-600" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="user@example.com"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="inline w-4 h-4 mr-2 text-green-600" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="01XXXXXXXXX"
                      {...register('phone', { 
                        required: 'Phone number is required',
                        pattern: {
                          value: /^01[3-9]\d{8}$/,
                          message: 'Please enter a valid Bangladeshi phone number'
                        }
                      })}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Conditional Fields based on User Type */}
                  {userType === 'student' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Calendar className="inline w-4 h-4 mr-2 text-green-600" />
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                          }`}
                          {...register('dateOfBirth', { 
                            required: 'Date of birth is required'
                          })}
                        />
                        {errors.dateOfBirth && (
                          <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <School className="inline w-4 h-4 mr-2 text-green-600" />
                          Class/Grade *
                        </label>
                        <select
                          className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.grade ? 'border-red-500' : 'border-gray-300'
                          }`}
                          {...register('grade', { 
                            required: 'Grade is required'
                          })}
                        >
                          <option value="">Select your grade</option>
                          <option value="6">Class 6</option>
                          <option value="7">Class 7</option>
                          <option value="8">Class 8</option>
                          <option value="9">Class 9</option>
                          <option value="10">Class 10</option>
                          <option value="11">Class 11</option>
                          <option value="12">Class 12</option>
                        </select>
                        {errors.grade && (
                          <p className="mt-1 text-sm text-red-600">{errors.grade.message}</p>
                        )}
                      </div>
                    </>
                  )}

                  {userType === 'teacher' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <BookOpen className="inline w-4 h-4 mr-2 text-green-600" />
                          Subject *
                        </label>
                        <input
                          type="text"
                          className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.subject ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter your subject"
                          {...register('subject', { 
                            required: 'Subject is required'
                          })}
                        />
                        {errors.subject && (
                          <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Employee ID *
                        </label>
                        <input
                          type="text"
                          className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.employeeId ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter employee ID"
                          {...register('employeeId', { 
                            required: 'Employee ID is required'
                          })}
                        />
                        {errors.employeeId && (
                          <p className="mt-1 text-sm text-red-600">{errors.employeeId.message}</p>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Guardian Information (Only for Student Registration) */}
                {userType === 'student' && (
                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Guardian Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Guardian's Name *
                        </label>
                        <input
                          type="text"
                          className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.guardianName ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Guardian's full name"
                          {...register('guardianName', { 
                            required: 'Guardian name is required'
                          })}
                        />
                        {errors.guardianName && (
                          <p className="mt-1 text-sm text-red-600">{errors.guardianName.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Guardian's Phone (Optional)
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                          placeholder="01XXXXXXXXX"
                          {...register('guardianPhone')}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Password Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Lock className="inline w-4 h-4 mr-2 text-green-600" />
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12 ${
                          errors.password ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Minimum 8 characters"
                        {...register('password', { 
                          required: 'Password is required',
                          minLength: {
                            value: 8,
                            message: 'Password must be at least 8 characters'
                          }
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12 ${
                          errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Confirm your password"
                        {...register('confirmPassword', { 
                          required: 'Please confirm your password',
                          validate: value => value === password || 'Passwords do not match'
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <textarea
                    rows="3"
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                      errors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full address"
                    {...register('address', { 
                      required: 'Address is required',
                      minLength: {
                        value: 10,
                        message: 'Address must be at least 10 characters'
                      }
                    })}
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-green-500"
                    {...register('terms', { 
                      required: 'You must agree to the terms and conditions'
                    })}
                  />
                  <label htmlFor="terms" className="text-gray-700 text-sm">
                    I agree to the <a href="#" className="text-green-600 hover:text-green-700 font-medium">Terms & Conditions</a> and <a href="#" className="text-green-600 hover:text-green-700 font-medium">Privacy Policy</a> of দৌলতপুর উচ্চ বিদ্যালয়
                  </label>
                </div>
                {errors.terms && (
                  <p className="text-sm text-red-600">{errors.terms.message}</p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Create {userType.charAt(0).toUpperCase() + userType.slice(1)} Account
                </button>

                {/* Login Link */}
                <div className="text-center">
                  <p className="text-gray-600">
                    Already have an account? 
                    <Link to="/login" className="text-green-600 hover:text-green-700 font-medium ml-2">
                      Log In
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Right Side - Info Panel */}
          <div className="lg:w-1/3">
            <div className="bg-gradient-to-br from-green-600 to-green-800 text-white rounded-2xl shadow-xl p-8 h-full">
              <div className="mb-8">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <School size={40} />
                </div>
                <h3 className="text-2xl font-bold text-center mb-3">
                  {userType === 'student' ? 'Student Benefits' : 
                   userType === 'teacher' ? 'Teacher Portal' : 
                   'Guardian Access'}
                </h3>
                <p className="text-center text-green-100">
                  {userType === 'student' ? 'Join our digital learning community' :
                   userType === 'teacher' ? 'Manage your classes and students' :
                   'Stay connected with your child\'s education'}
                </p>
              </div>

              <div className="space-y-6 mb-8">
                {userType === 'student' && (
                  <>
                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Digital Library Access</h4>
                        <p className="text-sm text-green-100">Access thousands of e-books and study materials</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Online Class Schedule</h4>
                        <p className="text-sm text-green-100">Get real-time updates about class schedules</p>
                      </div>
                    </div>
                  </>
                )}

                {userType === 'teacher' && (
                  <>
                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Class Management</h4>
                        <p className="text-sm text-green-100">Manage your classes, assignments, and schedules</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Student Progress Tracking</h4>
                        <p className="text-sm text-green-100">Monitor student performance and progress</p>
                      </div>
                    </div>
                  </>
                )}

                {userType === 'guardian' && (
                  <>
                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Child Progress Monitoring</h4>
                        <p className="text-sm text-green-100">Track your child's academic progress and attendance</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Direct Teacher Communication</h4>
                        <p className="text-sm text-green-100">Communicate directly with your child's teachers</p>
                      </div>
                    </div>
                  </>
                )}

                {/* Common Benefits */}
                <div className="flex items-start">
                  <div className="bg-white/20 p-2 rounded-lg mr-4">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Result Tracking</h4>
                    <p className="text-sm text-green-100">Track academic progress and results</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-white/20 p-2 rounded-lg mr-4">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Notification System</h4>
                    <p className="text-sm text-green-100">Get important updates and announcements</p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-6 border-t border-white/20">
                <h4 className="font-semibold mb-3">Need Help?</h4>
                <div className="space-y-2">
                  <p className="text-sm text-green-100">
                    📞 Call us: +880 1234-567890
                  </p>
                  <p className="text-sm text-green-100">
                    ✉️ Email: admin@daulatpurhigh.edu
                  </p>
                  <p className="text-sm text-green-100">
                    🏢 Visit: দৌলতপুর উচ্চ বিদ্যালয়, আপনার শহর
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;