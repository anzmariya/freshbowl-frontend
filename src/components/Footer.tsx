import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Delivery', href: '#delivery' },
    { name: 'Contact', href: '#contact' }
  ];

  const menuCategories = [
    'Classic Salads',
    'Protein Bowls',
    'Vegan Bowls',
    'Build Your Own',
    'Seasonal Specials'
  ];

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, href: '#', label: 'Instagram' },
    { icon: <Facebook className="h-5 w-5" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', label: 'Twitter' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Fresh Bowl</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Dubai's premier destination for fresh, healthy salads and bowls. We're committed to bringing you the finest ingredients and exceptional taste in every bite.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-primary-foreground/80">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">Business Bay, Dubai, UAE</span>
              </div>
              <div className="flex items-center space-x-3 text-primary-foreground/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">+971 50 123 4567</span>
              </div>
              <div className="flex items-center space-x-3 text-primary-foreground/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">hello@freshbowldubai.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Menu Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6">Our Menu</h4>
            <ul className="space-y-3">
              {menuCategories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => scrollToSection('#menu')}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 text-sm"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter & Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-lg font-semibold mb-6">Stay Connected</h4>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Follow us on social media for the latest updates, new menu items, and special offers!
              </p>
              
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="bg-primary-foreground/10 rounded-2xl p-4">
              <h5 className="font-semibold mb-2">Download Our App</h5>
              <p className="text-primary-foreground/80 text-sm mb-3">
                Order faster with our mobile app (Coming Soon!)
              </p>
              <div className="space-y-2">
                <div className="bg-primary-foreground/20 rounded-lg p-2 text-center text-sm">
                  App Store - Coming Soon
                </div>
                <div className="bg-primary-foreground/20 rounded-lg p-2 text-center text-sm">
                  Google Play - Coming Soon
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-primary-foreground/80 text-sm text-center md:text-left">
              © {currentYear} Fresh Bowl Dubai. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-2 text-primary-foreground/80 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>in Dubai</span>
            </div>
            
            <div className="text-primary-foreground/80 text-sm">
              <a href="#" className="hover:text-primary-foreground transition-colors duration-200 mr-4">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;