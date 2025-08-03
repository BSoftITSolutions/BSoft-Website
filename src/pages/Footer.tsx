import { Link } from "react-router-dom";
import { FaWhatsapp, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  // WhatsApp configuration - same as in your WhatsApp chat component
  const WHATSAPP_NUMBER = '917989653304';
  // const GROUP_LINK = 'https://chat.whatsapp.com/IkGdLFvWqgv5wt2x2FgzdF';

  // Function to handle WhatsApp direct chat
  const handleWhatsAppChat = () => {
    const message = `Hello! I'm interested in BSoft IT Solutions services and would like to discuss my requirements.\n\nWebsite: ${window.location.href}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
  };

  // Function to handle WhatsApp group join (uncomment if needed)
  // const handleWhatsAppGroup = () => {
  //   window.open(GROUP_LINK, '_blank');
  // };

  return (
    <footer className="bg-[#0F253A] text-white w-full">
      <div className="max-w-7xl mx-auto py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4">BSoft IT Solutions</h3>
            <p className="text-white/80 mb-3 lg:mb-4 text-sm lg:text-base">
              Your Idea Our Implementation
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-3 lg:mb-4 text-base lg:text-lg">Quick Links</h4>
            <ul className="space-y-1 lg:space-y-2">
              <li>
                <Link to="/" className="text-white/80 hover:text-white text-sm lg:text-base">Home</Link>
              </li>
              <li>
                <Link to="/about-us" className="text-white/80 hover:text-white text-sm lg:text-base">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-white/80 hover:text-white text-sm lg:text-base">Services</Link>
              </li>
              <li>
                <Link to="/projects" className="text-white/80 hover:text-white text-sm lg:text-base">Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white text-sm lg:text-base">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-medium mb-3 lg:mb-4 text-base lg:text-lg">Let's Connect!</h4>
            <p className="text-white/80 mb-3 lg:mb-4 text-sm lg:text-base">
              Connect with our team, share your ideas and success stories, make great impact and build amazing connections!
            </p>

            <div className="flex gap-3 lg:gap-4">
              {/* WhatsApp Direct Chat Button */}
              <button 
                onClick={handleWhatsAppChat}
                className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-green-500 transition-colors duration-200 group"
                title="Chat with us on WhatsApp"
              >
                <FaWhatsapp size={16} className="group-hover:text-white" />
              </button>
              
              {/* Alternative: WhatsApp Group Button (uncomment if you prefer group link) */}
              {/* 
              <button 
                onClick={handleWhatsAppGroup}
                className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-green-500 transition-colors duration-200 group"
                title="Join our WhatsApp community"
              >
                <FaWhatsapp size={16} className="group-hover:text-white" />
              </button>
              */}
              
              <Link to="#" className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200">
                <FaLinkedinIn size={16} />
              </Link>
              <Link to="#" className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-pink-500 transition-colors duration-200">
                <FaInstagram size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-6 lg:mt-8 pt-4 lg:pt-6 flex flex-col lg:flex-row justify-between items-center">
          <p className="text-xs lg:text-sm text-white/80 mb-2 lg:mb-0">
            Copyright © 2025 BSoft IT Solutions
          </p>
          <p className="text-xs lg:text-sm text-white/80">Powered by BSoft</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;