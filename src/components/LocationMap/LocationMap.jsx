import React, { useState } from "react";
import { MapPin, Navigation, Phone, Mail, Globe, Clock } from "lucide-react";
import { motion } from "framer-motion";

function LocationMap() {
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const schoolLocation = {
    name: "Daulatpur High School",
    address: "Daulatpur, Homna, Cumilla, Bangladesh",
    coordinates: "23.4241° N, 91.1611° E",
    googleMapsLink: "https://maps.google.com/?q=Daulatpur+High+School+Homna+Cumilla+Bangladesh",
    phone: "+880 XXX-XXXXXXX",
    email: "info@daulatpurhigh.edu.bd",
    website: "www.daulatpurhigh.edu.bd",
    hours: "Sunday-Thursday: 9:00 AM - 4:00 PM"
  };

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
    <div className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-green-600">Find</span> Our Campus
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Visit our beautiful campus in the heart of Daulatpur, Homna
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Map Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
          >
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
            <div className="relative h-96 md:h-full min-h-[400px]">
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
                    <p className="text-sm text-gray-600 mt-1">{schoolLocation.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Information Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <motion.div 
              variants={itemVariants}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">School Address</h3>
              </div>
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
                Situated in the peaceful area of Daulatpur, Homna, our campus provides 
                an ideal environment for learning and growth. The school is easily 
                accessible from all major areas of Cumilla district.
              </p>
            </motion.div>

            {/* Contact Details */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Address Card */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors duration-300">
                    <Navigation className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Full Address</h4>
                    <p className="text-gray-700">{schoolLocation.address}</p>
                    <p className="text-sm text-gray-500 mt-1">Coordinates: {schoolLocation.coordinates}</p>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 rounded-xl group-hover:bg-purple-200 transition-colors duration-300">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Contact Information</h4>
                    <div className="space-y-2">
                      <p className="text-gray-700 flex items-center gap-2">
                        <Phone className="w-4 h-4" /> {schoolLocation.phone}
                      </p>
                      <p className="text-gray-700 flex items-center gap-2">
                        <Mail className="w-4 h-4" /> {schoolLocation.email}
                      </p>
                      <p className="text-gray-700 flex items-center gap-2">
                        <Globe className="w-4 h-4" /> {schoolLocation.website}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-100 rounded-xl group-hover:bg-amber-200 transition-colors duration-300">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Visiting Hours</h4>
                    <p className="text-gray-700">{schoolLocation.hours}</p>
                    <p className="text-sm text-gray-500 mt-1">Friday & Saturday: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants} className="mt-8">
              <a
                href={schoolLocation.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg"
              >
                <Navigation className="w-5 h-5" />
                Get Directions on Google Maps
              </a>
              <p className="text-gray-500 text-sm mt-3">
                Opens navigation to our campus location
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Transportation Tips */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 border border-green-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Reach Us</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚌</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">By Bus</h4>
              <p className="text-gray-600">Take any Cumilla-bound bus and get down at Homna</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚗</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">By Car</h4>
              <p className="text-gray-600">30 minutes drive from Cumilla city center</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏍️</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Local Transport</h4>
              <p className="text-gray-600">Auto-rickshaws available from Homna bus stand</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default LocationMap;