import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Heart,
} from "lucide-react";
import { Link } from "react-router";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Teachers", href: "/teachers" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* School Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-green-400">
              Daulatpur High School
            </h3>
            <p className="text-gray-300 mb-6">
              Established in 1973, providing quality education in Daulatpur,
              Homna, Cumilla, Bangladesh.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">
                  Daulatpur, Homna, Cumilla, Bangladesh
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">+880 1234-567890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">daulatpurhighschool95@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">
              Connect With Us
            </h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="bg-gray-800/50 p-4 rounded-lg">
              <h5 className="font-semibold mb-2">Office Hours</h5>
              <p className="text-gray-300 text-sm">
                Sunday - Thursday: 9:00 AM - 4:00 PM
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Friday & Saturday: Closed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-gray-400 text-center md:text-left mb-2">
                © {currentYear} Daulatpur High School. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-gray-500 text-sm text-center md:text-left">
                Website by <span className="text-green-300"><a
                target="_blank"
                href="https://www.facebook.com/mohammad.samrat0">Mohammad Samrat</a></span>{" "}
                (SSC 2023) • Proud Alumni
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
