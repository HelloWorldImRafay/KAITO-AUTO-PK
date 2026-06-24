import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function DetailFooter() {
  const links = [
    { label: 'About Us', href: '#' },
    { label: 'How It Works', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Support', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-black border-t border-[#C81D25]/20 mt-24">
      {/* Red Backlit Strip */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C81D25] to-transparent" />

      <div className="max-w-[1800px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-['Montserrat'] bg-gradient-to-r from-[#B5B5B5] via-white to-[#B5B5B5] bg-clip-text text-transparent mb-4">
              KAITO AUTO PK
            </h3>
            <p className="text-[#B5B5B5] mb-6 leading-relaxed">
              Your trusted partner for premium Japanese vehicle imports. Experience the perfect blend of luxury, performance, and reliability.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-[#B5B5B5] hover:text-[#C81D25] transition-colors duration-300 cursor-pointer">
                <Mail className="w-4 h-4" />
                <span>info@kaitoautopk.com</span>
              </div>
              <div className="flex items-center space-x-3 text-[#B5B5B5] hover:text-[#C81D25] transition-colors duration-300 cursor-pointer">
                <Phone className="w-4 h-4" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-3 text-[#B5B5B5] hover:text-[#C81D25] transition-colors duration-300 cursor-pointer">
                <MapPin className="w-4 h-4" />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-['Urbanist'] mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {links.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-[#B5B5B5] hover:text-[#C81D25] transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-0 h-[2px] bg-[#C81D25] group-hover:w-4 transition-all duration-300" />
                    <span>{link.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-['Urbanist'] mb-6 uppercase tracking-wider">
              Connect With Us
            </h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-lg bg-[#1A1A1A] border border-[#2B2B2B] flex items-center justify-center text-[#B5B5B5] hover:border-[#C81D25] hover:text-[#C81D25] hover:bg-[#C81D25]/10 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C81D25]/0 to-[#C81D25]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <social.icon className="w-5 h-5 relative z-10" />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-[#B5B5B5] mb-4">
                Subscribe to our newsletter for exclusive deals and updates.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-[#1A1A1A] border border-[#2B2B2B] rounded-l-lg px-4 py-3 text-[#B5B5B5] placeholder:text-[#B5B5B5]/40 focus:outline-none focus:border-[#C81D25] transition-all duration-300"
                />
                <button className="px-6 py-3 bg-[#C81D25] text-white rounded-r-lg hover:bg-[#C81D25]/90 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-[#2B2B2B] text-center"
        >
          <p className="text-[#B5B5B5] font-['Space_Grotesk']">
            © {new Date().getFullYear()} Kaito Auto PK. All rights reserved. Built with precision and passion.
          </p>
        </motion.div>
      </div>

      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#C81D25]/5 to-transparent pointer-events-none" />
    </footer>
  );
}
