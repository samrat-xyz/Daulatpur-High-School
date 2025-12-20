import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Clock,
  Navigation,
  Users,
  School,
  Calendar,
  CheckCircle
} from "lucide-react";

function Contact() {
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const contactInfo = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "School Location",
      details: [
        "Daulatpur High School",
        "Daulatpur, Homna",
        "Cumilla, Bangladesh",
      ],
      description: "Located near Homna Bazaar",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email Addresses",
      details: ["daulatpurhighschool95@gmail.com"],
      description: "We respond within 24 hours",
      color: "from-green-500 to-emerald-400",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Office Hours",
      details: [
        "Sunday - Thursday",
        "9:00 AM - 4:00 PM",
        "Academic Year: January - December",
      ],
      description: "Closed on Friday, Saturday & Public Holidays",
      color: "from-purple-500 to-pink-400",
    },
  ];

  const schoolInfo = [
    {
      title: "Established",
      value: "1973",
      description: "Over 50 years of educational excellence",
    },
    {
      title: "Students",
      value: "2000+",
      description: "Active student population",
    },
    {
      title: "Teaching Staff",
      value: "20+",
      description: "Qualified and experienced educators",
    },
    {
      title: "Academic Year",
      value: "Jan - Dec",
      description: "Annual academic calendar",
    },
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
              Contact <span className="text-yellow-300">Information</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Find all the information you need to connect with Daulatpur High
              School
            </p>
          </motion.div>
        </div>
      </div>

      {/* School Statistics */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {schoolInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center border border-green-100"
              >
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {info.value}
                </div>
                <div className="text-gray-900 font-semibold mb-1">
                  {info.title}
                </div>
                <div className="text-gray-600 text-sm">{info.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Information Cards */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 h-full">
                  <div
                    className={`mb-6 p-4 bg-gradient-to-br ${info.color} rounded-2xl w-20 h-20 flex items-center justify-center mx-auto`}
                  >
                    <div className="text-white">{info.icon}</div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                    {info.title}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {info.details.map((detail, idx) => (
                      <p
                        key={idx}
                        className="text-gray-700 text-center text-sm md:text-base"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>

                  <p className="text-gray-500 text-sm text-center mb-4">
                    {info.description}
                  </p>

                  {info.title === "Email Addresses" && (
                    <a
                      href="mailto:daulatpurhighschool95@gmail.com"
                      className="inline-flex items-center justify-center w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                    >
                      Send Email
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map Section - Updated with Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="p-8 border-b border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <Navigation className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Campus Location
                    </h2>
                    <p className="text-gray-600">Interactive map to locate our school</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                {/* Loading Overlay */}
                {!isMapLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center z-10">
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-gray-600 font-medium">Loading map...</p>
                    </div>
                  </div>
                )}

                {/* Google Maps Embed */}
                <div className="relative h-96">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232116.825905249!2d91.0853474!3d24.4768772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3751f1a5b5f5b5b5%3A0x5b5b5b5b5b5b5b5b!2sHomna%2C%20Cumilla!5e0!3m2!1sen!2sbd!4v1641234567890!5m2!1sen!2sbd"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Daulatpur High School Location"
                    onLoad={() => setIsMapLoaded(true)}
                    className="absolute inset-0"
                  ></iframe>
                  
                  {/* Map Overlay Info */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg max-w-xs">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <MapPin className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Our Location</h4>
                        <p className="text-sm text-gray-600 mt-1">Daulatpur, Homna, Cumilla, Bangladesh</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-center sm:text-left">
                    <h4 className="font-bold text-gray-900 mb-1">Get Directions</h4>
                    <p className="text-gray-600 text-sm">Navigate to our campus easily</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Daulatpur+High+School+Homna+Cumilla+Bangladesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                  >
                    <Navigation className="w-5 h-5 mr-2" />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 border border-green-100 mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h3>
                <p className="text-gray-600">Common inquiries answered</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  q: "What are the admission requirements?",
                  a: "Visit our administration office or contact via email for detailed requirements including academic records and documents."
                },
                {
                  q: "What is the school fee structure?",
                  a: "Complete fee structure is available at the administration office. Contact us via email for more information."
                },
                {
                  q: "What are the school timings?",
                  a: "School operates from 9:00 AM to 4:00 PM, Sunday through Thursday."
                },
                {
                  q: "How can parents contact teachers?",
                  a: "Parent-teacher meetings are scheduled regularly. You can also contact through email for appointments."
                }
              ].map((faq, index) => (
                <div key={index} className="p-6 bg-white/70 rounded-2xl border border-gray-100">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-50 rounded-lg mt-1">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                      <p className="text-gray-600 text-sm">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Academic Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Academic Calendar</h3>
               
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { event: "New Academic Year Starts", date: "January", color: "bg-green-100 text-green-700" },
                { event: "Annual Sports Competition", date: "February-March", color: "bg-blue-100 text-blue-700" },
                { event: "Mid-term Examinations", date: "June", color: "bg-purple-100 text-purple-700" },
                { event: "Annual Cultural Program", date: "September", color: "bg-pink-100 text-pink-700" },
                { event: "Final Examinations", date: "November", color: "bg-amber-100 text-amber-700" },
                { event: "Winter Vacation", date: "December", color: "bg-cyan-100 text-cyan-700" }
              ].map((item, index) => (
                <div key={index} className="bg-white/70 rounded-xl p-4 border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-2">{item.event}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Schedule</span>
                    <span className={`px-3 py-1 ${item.color} text-sm font-semibold rounded-full`}>
                      {item.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Info Section */}
      <div className="bg-gradient-to-r from-gray-50 to-green-50 py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <School className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">
                Daulatpur High School
              </h3>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Committed to providing quality education and holistic development
              for students since 1973. Our doors are always open for inquiries
              and assistance.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900 mb-1">
                  Email
                </div>
                <div className="text-gray-600">daulatpurhighschool95@gmail.com</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900 mb-1">
                  Location
                </div>
                <div className="text-gray-600">Daulatpur, Homna, Cumilla</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900 mb-1">
                  Established
                </div>
                <div className="text-gray-600">1973</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;