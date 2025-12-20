import React, { useState } from "react";
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Users,
  Mail,
  Phone,
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  Star,
  Filter,
  Search
} from "lucide-react";
import { motion } from "framer-motion";

function Teachers() {
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const departments = ["All", "Science", "Arts", "Commerce", "ICT", "Mathematics", "Languages"];

  const teachers = [
    {
      id: 1,
      name: "Dr. Mohammad Rahman",
      designation: "Principal",
      department: "Administration",
      qualification: "Ph.D. in Education, University of Dhaka",
      experience: "25+ years",
      specialization: "Educational Leadership & Management",
      bio: "Dedicated educator with a vision for holistic development of students.",
      email: "principal@daulatpurhigh.edu.bd",
      phone: "+880 1711-XXXXXX",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop",
      rating: 4.9,
      courses: ["Physics", "Advanced Mathematics"],
      achievements: ["National Teacher Award 2020", "Best Principal 2022"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 2,
      name: "Ms. Fatima Begum",
      designation: "Senior Teacher",
      department: "Science",
      qualification: "M.Sc. in Chemistry, BUET",
      experience: "18 years",
      specialization: "Organic Chemistry & Biochemistry",
      bio: "Passionate about making science accessible and exciting for all students.",
      email: "fatima.begum@daulatpurhigh.edu.bd",
      phone: "+880 1712-XXXXXX",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&auto=format&fit=crop",
      rating: 4.8,
      courses: ["Chemistry", "Biology"],
      achievements: ["Science Olympiad Coordinator", "Research Publication Award"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 3,
      name: "Mr. Abdul Karim",
      designation: "Head of Department",
      department: "Mathematics",
      qualification: "M.Sc. in Mathematics, University of Chittagong",
      experience: "22 years",
      specialization: "Calculus & Statistics",
      bio: "Believes in developing logical thinking through mathematical concepts.",
      email: "abdul.karim@daulatpurhigh.edu.bd",
      phone: "+880 1713-XXXXXX",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
      rating: 4.7,
      courses: ["Mathematics", "Statistics"],
      achievements: ["Math Olympiad Trainer", "Author of 3 Mathematics Books"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 4,
      name: "Ms. Sharmin Akter",
      designation: "Senior Teacher",
      department: "Arts",
      qualification: "M.A. in English Literature, University of Rajshahi",
      experience: "15 years",
      specialization: "English Literature & Linguistics",
      bio: "Committed to developing communication skills and literary appreciation.",
      email: "sharmin.akter@daulatpurhigh.edu.bd",
      phone: "+880 1714-XXXXXX",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&auto=format&fit=crop",
      rating: 4.9,
      courses: ["English", "Bangla"],
      achievements: ["Debate Club Coordinator", "Creative Writing Workshop Leader"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 5,
      name: "Mr. Kamal Hossain",
      designation: "ICT Teacher",
      department: "ICT",
      qualification: "M.Sc. in Computer Science, North South University",
      experience: "12 years",
      specialization: "Programming & Web Development",
      bio: "Tech enthusiast dedicated to preparing students for the digital age.",
      email: "kamal.hossain@daulatpurhigh.edu.bd",
      phone: "+880 1715-XXXXXX",
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?w=400&auto=format&fit=crop",
      rating: 4.8,
      courses: ["Computer Science", "ICT"],
      achievements: ["Robotics Club Mentor", "App Development Workshop"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 6,
      name: "Ms. Jahanara Islam",
      designation: "Commerce Teacher",
      department: "Commerce",
      qualification: "MBA, University of Dhaka",
      experience: "20 years",
      specialization: "Accounting & Business Studies",
      bio: "Focused on developing practical business skills and financial literacy.",
      email: "jahanara.islam@daulatpurhigh.edu.bd",
      phone: "+880 1716-XXXXXX",
      image: "https://images.unsplash.com/photo-1544717305-99670f9c28f4?w=400&auto=format&fit=crop",
      rating: 4.7,
      courses: ["Accounting", "Business Studies"],
      achievements: ["Young Entrepreneur Program", "Commerce Fair Organizer"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 7,
      name: "Mr. Rahim Ahmed",
      designation: "Science Teacher",
      department: "Science",
      qualification: "M.Sc. in Physics, Jahangirnagar University",
      experience: "16 years",
      specialization: "Physics & Electronics",
      bio: "Makes complex physics concepts simple and understandable.",
      email: "rahim.ahmed@daulatpurhigh.edu.bd",
      phone: "+880 1717-XXXXXX",
      image: "https://images.unsplash.com/photo-1506919258185-6078bba55d2a?w=400&auto=format&fit=crop",
      rating: 4.6,
      courses: ["Physics", "Electronics"],
      achievements: ["Science Fair Judge", "Physics Olympiad Trainer"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      id: 8,
      name: "Ms. Nasrin Sultana",
      designation: "Languages Teacher",
      department: "Languages",
      qualification: "M.A. in Arabic, Islamic University",
      experience: "14 years",
      specialization: "Arabic & Islamic Studies",
      bio: "Promotes multilingual education and cultural understanding.",
      email: "nasrin.sultana@daulatpurhigh.edu.bd",
      phone: "+880 1718-XXXXXX",
      image: "https://images.unsplash.com/photo-1551836026-d5c2e0c49b61?w=400&auto=format&fit=crop",
      rating: 4.8,
      courses: ["Arabic", "Islamic Studies"],
      achievements: ["Language Olympiad", "Cultural Exchange Program"],
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    }
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesDepartment = activeDepartment === "All" || teacher.department === activeDepartment;
    const matchesSearch = searchQuery === "" || 
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesDepartment && matchesSearch;
  });

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "50+", label: "Qualified Teachers" },
    { icon: <Award className="w-8 h-8" />, value: "15+", label: "Years Average Experience" },
    { icon: <BookOpen className="w-8 h-8" />, value: "100%", label: "Graduate Faculty" },
    { icon: <GraduationCap className="w-8 h-8" />, value: "10+", label: "Ph.D. Holders" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  const TeacherCard = ({ teacher }) => {
    const [expanded, setExpanded] = useState(false);

    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -10 }}
        className="group bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl"
      >
        {/* Teacher Image & Basic Info */}
        <div className="relative">
          <img
            src={teacher.image}
            alt={teacher.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-full">
                  {teacher.department}
                </span>
                <div className="flex items-center ml-auto">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 font-semibold">{teacher.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Name & Designation */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
            <p className="text-green-600 font-semibold">{teacher.designation}</p>
          </div>

          {/* Quick Info */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <GraduationCap className="w-4 h-4" />
              <span className="text-sm">{teacher.qualification.split(',')[0]}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Award className="w-4 h-4" />
              <span className="text-sm">{teacher.experience} Experience</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {teacher.courses.slice(0, 2).map((course, idx) => (
                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Expandable Bio */}
          <div className="mb-6">
            <p className={`text-gray-600 text-sm ${!expanded ? 'line-clamp-3' : ''}`}>
              {teacher.bio}
            </p>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-green-600 text-sm font-semibold mt-2 hover:text-green-700"
            >
              {expanded ? 'Show Less' : 'Read More'}
            </button>
          </div>

          {/* Contact & Social */}
          <div className="border-t border-gray-100 pt-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{teacher.phone}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <a href={teacher.social.facebook} className="p-2 bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600 rounded-full transition-colors duration-300">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href={teacher.social.twitter} className="p-2 bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600 rounded-full transition-colors duration-300">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href={teacher.social.linkedin} className="p-2 bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600 rounded-full transition-colors duration-300">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-700 py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Meet Our <span className="text-yellow-300">Dedicated</span> Faculty
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-green-100 max-w-3xl mx-auto mb-8"
          >
            Highly qualified educators committed to nurturing young minds and shaping future leaders
          </motion.p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-10 z-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200 text-center"
              >
                <div className="text-green-600 mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Search and Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Faculty Members</h2>
                <p className="text-gray-600">Browse through our team of experienced educators</p>
              </div>
              
              {/* Search Bar */}
              <div className="relative w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search teachers by name or subject..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-3 w-full md:w-96 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <Filter className="w-5 h-5" />
                <span>Filter by Department:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setActiveDepartment(dept)}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      activeDepartment === dept
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Teachers Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredTeachers.map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </motion.div>

          {/* No Results Message */}
          {filteredTeachers.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Teachers Found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Join Our Team Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Want to Join Our Teaching Team?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We're always looking for passionate educators who want to make a difference. 
              Join our team of dedicated professionals and help shape the future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                View Current Openings
              </button>
              <button className="px-8 py-4 bg-white text-gray-800 font-semibold rounded-2xl border border-gray-300 hover:border-green-500 hover:shadow-lg transition-all duration-300">
                Contact HR Department
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Teachers;