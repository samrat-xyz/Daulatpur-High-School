import React from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  BookOpen, 
  GraduationCap, 
  Quote,
  Calendar,
  Users,
  Mail,
  Phone
} from "lucide-react";

function Headmaster({ 
  name = "Dr. Mohammad Rahman",
  title = "Principal",
  experience = "25+ years",
  qualification = "Ph.D. in Education",
  imageUrl = "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop",
  quote = "Education is not the learning of facts, but the training of the mind to think.",
  achievements = [
    "National Teacher Award 2020",
    "Best Principal Award 2022",
    "Education Excellence Award 2021"
  ],
  contact = {
    email: "principal@daulatpurhigh.edu.bd",
    phone: "+880 1711-XXXXXX"
  }
}) {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-green-600">Headmaster</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            Leading with vision, inspiring with dedication
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Image and Basic Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={imageUrl}
                  alt={`${name}, ${title}`}
                  className="w-full h-auto aspect-[4/5] object-cover transition-transform duration-500 hover:scale-105"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="w-5 h-5" />
                      <span className="text-sm">{qualification}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Experience Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-2xl shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold">{experience}</div>
                  <div className="text-sm">Experience</div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-green-100 rounded-full -z-10"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-100 rounded-full -z-10"></div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow border border-gray-200 text-center">
                <div className="flex justify-center mb-2">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">3</div>
                <div className="text-gray-600 text-sm">National Awards</div>
              </div>
              
              <div className="bg-white p-4 rounded-2xl shadow border border-gray-200 text-center">
                <div className="flex justify-center mb-2">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">15+</div>
                <div className="text-gray-600 text-sm">Publications</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Name and Title */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{name}</h3>
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 bg-green-100 text-green-700 font-semibold rounded-full">
                  {title}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Since 2010</span>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Quote className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-700 text-lg italic">"{quote}"</p>
                  <p className="text-gray-500 text-sm mt-2">- {name}</p>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Educational Philosophy
              </h4>
              <p className="text-gray-600 mb-4">
                With over {experience} of experience in educational leadership, {name} believes in 
                holistic development of students. His vision focuses on creating an environment 
                where every student can discover their potential and excel in their chosen fields.
              </p>
              <p className="text-gray-600">
                Under his leadership, Daulatpur High School has achieved remarkable progress in 
                academic excellence, infrastructure development, and student welfare programs.
              </p>
            </div>

            {/* Achievements */}
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Key Achievements</h4>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl p-6 shadow border border-gray-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <a 
                    href={`mailto:${contact.email}`}
                    className="text-green-600 hover:text-green-700 transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">{contact.phone}</span>
                </div>
              </div>
            </div>

            {/* Message Button */}
            <button className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              Send Message to Principal
            </button>
          </motion.div>
        </div>

        {/* Leadership Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12 border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
              Leadership Philosophy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/70 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👨‍🎓</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Student-Centered</h4>
                <p className="text-gray-600 text-sm">Prioritizing student growth and development</p>
              </div>
              
              <div className="bg-white/70 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏫</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Academic Excellence</h4>
                <p className="text-gray-600 text-sm">Commitment to highest educational standards</p>
              </div>
              
              <div className="bg-white/70 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Community Building</h4>
                <p className="text-gray-600 text-sm">Fostering strong school-community relationships</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Headmaster;