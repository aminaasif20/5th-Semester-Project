import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaHeart, FaLeaf } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiChevronRight } from "react-icons/fi";

const Footer = () => {
  const [language, setLanguage] = useState("EN");
  const [hoveredLink, setHoveredLink] = useState(null);
  const [email, setEmail] = useState("");

  const toggleLanguage = () => {
    setLanguage(language === "EN" ? "FR" : "EN");
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(language === "EN" 
        ? `Thank you for subscribing with: ${email}` 
        : `Merci de vous être abonné avec : ${email}`);
      setEmail("");
    }
  };

  const links = [
    { id: 1, name: "Privacy Policy", href: "#" },
    { id: 2, name: "Terms of Service", href: "#" },
    { id: 3, name: "About Us", href: "#" },
    { id: 4, name: "Contact", href: "#" },
    { id: 5, name: "FAQs", href: "#" },
    { id: 6, name: "Shipping", href: "#" },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: "https://www.facebook.com/creativitymixture3334", color: "#1877F2" },
    { icon: <FaTwitter />, href: "https://twitter.com/YourTwitterHandle", color: "#1DA1F2" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/YourInstagramUsername", color: "#E4405F" },
  ];

  const contactInfo = [
    { icon: <FiMail />, text: "naturenest@gmail.com" },
    { icon: <FiPhone />, text: "+123 456 789" },
    { icon: <FiMapPin />, text: "123 Nature Street, Forest City" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#856c5f] to-[#73594d] text-white pt-16 pb-8 mt-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating leaves */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-[#a58878]/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${24 + Math.random() * 20}px`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <FaLeaf />
          </motion.div>
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-[#a58878]/10 to-[#856c5f]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <motion.div
                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#a58878] to-[#856c5f] flex items-center justify-center shadow-lg"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <FaLeaf className="text-xl" />
              </motion.div>
              <h2 className="text-3xl font-bold tracking-wider">NatureNest</h2>
            </div>
            
            <p className="text-[#e8d5c8] text-sm leading-relaxed">
              {language === "EN"
                ? "Designs inspired by nature, crafted for life. Bringing the beauty of outdoors into your everyday living spaces."
                : "Des designs inspirés de la nature, créés pour la vie. Apportez la beauté du plein air dans vos espaces de vie quotidiens."}
            </p>

            {/* Language Toggle */}
            <motion.button
              onClick={toggleLanguage}
              className="group relative px-6 py-3 rounded-xl border-2 border-white/30 hover:border-white/50 bg-white/5 backdrop-blur-sm text-sm font-medium transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">
                {language === "EN" ? "Switch to Français" : "Passer à l'Anglais"}
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-white/20 flex items-center gap-2">
              <FiChevronRight className="text-[#a58878]" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <motion.li
                  key={link.id}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative"
                >
                  <motion.a
                    href={link.href}
                    className="flex items-center gap-3 text-[#e8d5c8] hover:text-white text-sm py-2 transition-colors"
                  >
                    <motion.span
                      animate={{ 
                        x: hoveredLink === link.id ? 5 : 0,
                        opacity: hoveredLink === link.id ? 1 : 0.7
                      }}
                      transition={{ duration: 0.2 }}
                      className="w-1.5 h-1.5 rounded-full bg-[#a58878]"
                    />
                    {link.name}
                    {hoveredLink === link.id && (
                      <motion.span
                        className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#a58878] to-transparent"
                        layoutId="underline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      />
                    )}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-white/20 flex items-center gap-2">
              <FiMail className="text-[#a58878]" />
              {language === "EN" ? "Stay Updated" : "Restez Informé"}
            </h3>
            
            <p className="text-[#e8d5c8] text-sm">
              {language === "EN"
                ? "Subscribe to get special offers and nature-inspired updates"
                : "Abonnez-vous pour recevoir des offres spéciales et des mises à jour inspirées de la nature"}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === "EN" ? "Your email address" : "Votre adresse email"}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#a58878] focus:ring-1 focus:ring-[#a58878] text-white placeholder-white/50 transition-all"
                  required
                />
                <FiMail className="absolute right-3 top-3 text-white/50" />
              </div>
              
              <motion.button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#a58878] to-[#856c5f] text-white font-medium rounded-lg hover:from-[#856c5f] hover:to-[#73594d] transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {language === "EN" ? "Subscribe Now" : "S'abonner"}
              </motion.button>
            </form>

            <p className="text-xs text-white/60">
              {language === "EN"
                ? "We respect your privacy. Unsubscribe at any time."
                : "Nous respectons votre vie privée. Désabonnez-vous à tout moment."}
            </p>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-white/20 flex items-center gap-2">
              <FiPhone className="text-[#a58878]" />
              {language === "EN" ? "Contact Us" : "Contactez-nous"}
            </h3>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-[#e8d5c8] group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#a58878] transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-[#e8d5c8] text-sm mb-4">
                {language === "EN" ? "Follow our journey" : "Suivez notre parcours"}
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all group"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: social.color }}
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 text-white group-hover:scale-110 transition-transform">
                      {social.icon}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6"
        >
          <div className="text-[#e8d5c8] text-sm text-center md:text-left">
            © 2025 NatureNest.{" "}
            {language === "EN" ? "All rights reserved." : "Tous droits réservés."}
            <span className="ml-2">•</span>
            <span className="ml-2">
              {language === "EN" ? "Made with" : "Fait avec"}
              <motion.span
                className="inline-block mx-1 text-red-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <FaHeart />
              </motion.span>
              {language === "EN" ? "and nature" : "et la nature"}
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <motion.a
              href="#"
              className="text-[#e8d5c8] hover:text-white transition-colors"
              whileHover={{ x: 3 }}
            >
              {language === "EN" ? "Cookie Policy" : "Politique des cookies"}
            </motion.a>
            <span className="text-white/30">•</span>
            <motion.a
              href="#"
              className="text-[#e8d5c8] hover:text-white transition-colors"
              whileHover={{ x: 3 }}
            >
              {language === "EN" ? "Accessibility" : "Accessibilité"}
            </motion.a>
            <span className="text-white/30">•</span>
            <motion.a
              href="#"
              className="text-[#e8d5c8] hover:text-white transition-colors"
              whileHover={{ x: 3 }}
            >
              {language === "EN" ? "Sitemap" : "Plan du site"}
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-[#a58878] to-[#856c5f] rounded-full shadow-2xl flex items-center justify-center text-white z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.span
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↑
        </motion.span>
      </motion.button>
    </footer>
  );
};

export default Footer;