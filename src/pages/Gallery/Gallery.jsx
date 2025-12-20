import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  Calendar,
  MapPin,
  Users,
  BookOpen,
  Award,
  Heart,
  Download,
  Share2,
  Maximize2,
} from "lucide-react";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const categories = [
    "All",
    "Campus",
    "Events",
    "Academics",
    "Sports",
    "Cultural",
    "Students",
  ];

  const galleryImages = [
    {
      id: 1,
      url: "https://i.ibb.co/20zv30CQ/41702f03-5fef-45ad-8cca-83608fb0095f.jpg",
      title: "Main Building",
      category: "Campus",
      featured: true,
    },

    {
      id: 2,
      url: "https://i.ibb.co/mV0zbWVN/Whats-App-Image-2025-12-19-at-10-51-40-PM.jpg",
      title: "Sports Day (9 VS 10)",
      category: "Students",
    },
    {
      id: 4,
      url: "https://i.ibb.co/LX6Xb4RH/Whats-App-Image-2025-12-19-at-10-40-19-PM.jpg",
      title:"বিদায় অনুষ্ঠান (Batch : 2023)",
      category: "Students",
    },
    {
      id: 14,
      url: "https://i.ibb.co/dJ08JDVS/480359154-1176681827281585-6617999586303017166-n.jpg",
      title:"Physical Training(PT)",
      category: "Campus",
    },
   

    {
      id: 5,
      url: "https://i.ibb.co.com/mFtCQGVJ/483831341-9535362473220966-3601767704841636604-n.jpg",
      title: "Classroom",
      category: "Academics",
    },

    {
      id: 6,
      url: "https://i.ibb.co.com/N6XtcHxY/Whats-App-Image-2025-12-19-at-9-54-36-PM.jpg",
      title: "Sports Day",
      category: "Sports",
    },

    {
      id: 10,
      url: "https://scontent.fdac147-1.fna.fbcdn.net/v/t39.30808-6/490349080_1823815211793117_5629537394637757430_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHc2GqgxE2w6-xCZM913joPD2zZJz7MXqMPbNknPsxeo5uD6iQ3X2XyQ2B18TYSw4ynmPMM7Kk-oeqa3rEn3Slx&_nc_ohc=opugPOIFbw0Q7kNvwGHQkrZ&_nc_oc=AdmhwKMGeectb53273nSrJuQfoeg4SkgKsXUxAFkQNkUd8oazIYq4vWJTVdkQQ0BFxg&_nc_zt=23&_nc_ht=scontent.fdac147-1.fna&_nc_gid=FODIz_yNSsznQyhXgfJgeg&oh=00_Afn4exw12RpLufiyLoZCPe0-f-jJy5yozqP-BEJrIWMqJg&oe=694B5F6E",
      title: "শুভ নববর্ষ",
      category: "Cultural",
    },
    {
      id: 11,
      url: "https://i.ibb.co.com/4n2YksQN/405531ca-01b4-4ba5-bc61-990d967b5043.jpg",
      title: "Playground",
      category: "Sports",
      featured: true,
    },
    {
      id: 12,
      url: "https://scontent.fdac147-1.fna.fbcdn.net/v/t39.30808-6/486141634_1806012486906723_3902699061250672613_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEh_bXoykrNkhBAaKtl8lexWHZLZ5gf-DxYdktnmB_4PDWJr6eStC4mUsWDgCV04IcLUCl70MqD_g7NhmZ5hxEp&_nc_ohc=Jy8hM_iBafgQ7kNvwH4XjLM&_nc_oc=Adm_NQ1Brosrhb9FJtz6Jd7hPZ2cKPY-0VgZT77vg3na-TktyDaAXYsJ5Udno_u4NMk&_nc_zt=23&_nc_ht=scontent.fdac147-1.fna&_nc_gid=WctzLOt4jdR8-GOJ_TfUfA&oh=00_AflXiEZy9pwOjGWlvBA5KEPTxtsI05JrYw-fOa8ZNSZ8Vg&oe=694B2E1C",
      title: "শহীদ দিবস",
      category: "Events",
    },
    {
      id: 13,
      url: "https://scontent.fdac147-1.fna.fbcdn.net/v/t39.30808-6/598989715_2020757905432179_6329205114116625525_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEs2zgFK12djfyot8YcTJ7wU6AqBavVVGJToCoFq9VUYkxymWf9GNVRW0WVda4LJEufqEaW3Z7o6ksce9sXFb7q&_nc_ohc=syKFSsK_eHoQ7kNvwGFzhXk&_nc_oc=Adm31nADsz4F9wSL7SZVGEGDsbXxgXN9klT4MSFfP7E3ysmAioAIIHvHYliK10DeDnk&_nc_zt=23&_nc_ht=scontent.fdac147-1.fna&_nc_gid=gx15mBNOOTKN9qGfmbrLYg&oh=00_AfmAkViuErHsm7iZpj1kSQR9_Z_MO24ojiBrHDPuXl7EsQ&oe=694B5F62",
      title: "বিজয় দিবস",
      category: "Events",
    },
    {
      id:15,
      url:"https://i.ibb.co/C3dW76kS/Whats-App-Image-2025-12-20-at-6-23-28-PM.jpg",
      title:"পহেলা বৈশাখ",
      category:"Cultural"
    },
    {
      id:16,
      url:"https://i.ibb.co/nqmF7D5t/Whats-App-Image-2025-12-20-at-6-23-29-PM.jpg",
      title:"পহেলা বৈশাখ",
      category:"Cultural"
    }
  ];

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction) => {
    const newIndex =
      direction === "next"
        ? (lightboxIndex + 1) % filteredImages.length
        : (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;

    setLightboxIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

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
              School <span className="text-yellow-300">Gallery</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Explore our campus life, events, and achievements through photos
            </p>
          </motion.div>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Photo Collection
              </h2>
              <p className="text-gray-600">
                {filteredImages.length} photos available
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg ${
                    viewMode === "grid" ? "bg-white shadow" : ""
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg ${
                    viewMode === "list" ? "bg-white shadow" : ""
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      activeCategory === category
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Images */}
          {filteredImages.filter((img) => img.featured).length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-500" />
                Featured Photos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredImages
                  .filter((img) => img.featured)
                  .map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-200 cursor-pointer"
                      onClick={() => {
                        const allFiltered = filteredImages;
                        const index = allFiltered.findIndex(
                          (img) => img.id === image.id
                        );
                        openLightbox(image, index);
                      }}
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={image.url}
                          alt={image.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4 text-white">
                            <h4 className="font-bold text-lg mb-1">
                              {image.title}
                            </h4>
                            <p className="text-sm text-gray-200">
                              {image.description}
                            </p>
                          </div>
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-yellow-500 text-white text-xs font-semibold rounded-full">
                            Featured
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          )}

          {/* Main Gallery Grid */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "space-y-6"
            }
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group ${
                  viewMode === "grid"
                    ? "relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-200 cursor-pointer"
                    : "flex items-center gap-6 bg-white rounded-2xl p-4 shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-all duration-300"
                }`}
                onClick={() => openLightbox(image, index)}
              >
                {viewMode === "grid" ? (
                  <>
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h4 className="font-bold mb-1">{image.title}</h4>
                          <p className="text-xs text-gray-200 line-clamp-2">
                            {image.description}
                          </p>
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 bg-green-600 text-white text-xs font-semibold rounded-full">
                          {image.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-900 mb-1">
                        {image.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {image.category}
                        </span>
                        {/* <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Calendar className="w-3 h-3" />
                          {new Date(image.date).toLocaleDateString()}
                        </div> */}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-xl">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-gray-900 text-lg">
                          {image.title}
                        </h4>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          {image.category}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{image.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        {/* <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(image.date).toLocaleDateString()}
                        </div> */}
                        <div className="flex items-center gap-2">
                          <Maximize2 className="w-4 h-4" />
                          <span>Click to view</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <Filter className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                No Photos Found
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Try selecting a different category or check back later for more
                photos.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-6xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-300 z-10"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateLightbox("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={() => navigateLightbox("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Lightbox Content */}
              <div className="relative">
                <motion.img
                  key={selectedImage.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />

                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {selectedImage.title}
                      </h3>
                      <p className="text-gray-200">
                        {selectedImage.description}
                      </p>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="px-3 py-1 bg-green-600 text-white text-sm font-semibold rounded-full">
                          {selectedImage.category}
                        </span>
                        {/* <div className="flex items-center gap-2 text-gray-300">
                          <Calendar className="w-4 h-4" />
                          {new Date(selectedImage.date).toLocaleDateString()}
                        </div> */}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3">
                      <div className="text-white text-center">
                        <div className="text-2xl font-bold mb-1">
                          {lightboxIndex + 1}
                        </div>
                        <div className="text-gray-300 text-sm">
                          of {filteredImages.length}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
