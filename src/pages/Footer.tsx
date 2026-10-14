import { Link } from "react-router-dom";
import { FaWhatsapp, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  // Social config
  const WHATSAPP_NUMBER = '917989653304';
  const LINKEDIN_URL = 'https://www.linkedin.com/in/bsoft-it-solutions/';
  const INSTAGRAM_USERNAME = 'BSoft_IT_Solutions';

  // WhatsApp direct chat
  const handleWhatsAppChat = () => {
    const message = `Hello! I'm interested in BSoft IT Solutions services and would like to discuss my requirements.\n\nWebsite: ${window.location.href}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  // LinkedIn: open company/profile page
  const handleLinkedIn = () => {
    window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
  };

  // Instagram: try DM deep link, fallback to public profile
  const handleInstagram = () => {
    const dm = `https://ig.me/m/${INSTAGRAM_USERNAME}`;
    const profile = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
    const win = window.open(dm, '_blank', 'noopener,noreferrer');
    // Fallback in case DM link is blocked/unsupported
    setTimeout(() => {
      if (!win || win.closed) {
        window.open(profile, '_blank', 'noopener,noreferrer');
      }
    }, 400);
  };

  return (
    <footer className="bg-[#0F253A] text-white w-full">
      <div className="max-w-7xl mx-auto py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6">
          
          <div>
            <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4">BSoft IT Solutions</h3>
            <p className="text-white/80 mb-3 lg:mb-4 text-sm lg:text-base">
              Your Idea Our Implementation
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-3 lg:mb-4 text-base lg:text-lg">Quick Links</h4>
            <ul className="space-y-1 lg:space-y-2">
              <li><Link to="/" className="text-white/80 hover:text-white text-sm lg:text-base">Home</Link></li>
              <li><Link to="/about-us" className="text-white/80 hover:text-white text-sm lg:text-base">About Us</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white text-sm lg:text-base">Services</Link></li>
              <li><Link to="/projects" className="text-white/80 hover:text-white text-sm lg:text-base">Projects</Link></li>
              <li><Link to="/contact" className="text-white/80 hover:text-white text-sm lg:text-base">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3 lg:mb-4 text-base lg:text-lg">Let's Connect!</h4>
            <p className="text-white/80 mb-3 lg:mb-4 text-sm lg:text-base">
              Connect with our team, share your ideas and success stories, make great impact and build amazing connections!
            </p>
            <div className="flex gap-3 lg:gap-4 justify-center">
              {/* WhatsApp */}
              <button
                onClick={handleWhatsAppChat}
                className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-green-500 transition-colors duration-200 group"
                title="Chat with us on WhatsApp"
                aria-label="Chat with us on WhatsApp"
              >
                <FaWhatsapp size={16} className="group-hover:text-white" />
              </button>

              {/* LinkedIn */}
              <button
                onClick={handleLinkedIn}
                className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                title="Visit us on LinkedIn"
                aria-label="Visit us on LinkedIn"
              >
                <FaLinkedinIn size={16} />
              </button>

              {/* Instagram */}
              <button
                onClick={handleInstagram}
                className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-pink-500 transition-colors duration-200"
                title="Message us on Instagram"
                aria-label="Message us on Instagram"
              >
                <FaInstagram size={16} />
              </button>
            </div>
          </div>

          <div className="border-t border-white/20 pt-4 lg:pt-6 text-center">
            <p className="text-xs lg:text-sm text-white/80">
              Copyright © 2025 BSoft IT Solutions
            </p>
            <p className="text-xs lg:text-sm text-white/80">Powered by BSoft</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
