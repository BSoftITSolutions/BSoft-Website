import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [_scrolled, setScrolled] = useState(false);

  // Handle scrolling effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when navigating
  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  // Navigation items (excluding contact as it's now a button)
  const navItems = [
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <>
      <header className="w-full bg-gray-50">
        <div className="max-w-8xl mx-auto flex py-4 items-center justify-between px-4 sm:px-6 lg:px-8 border border-b-gray-200 shadow-sm">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
                src="/bsoft.png"
                alt="BSoft IT Solutions"
                className="w-16 h-auto sm:w-20 md:w-20"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map(({ name, path }) => (
              <Button
                key={path}
                onClick={() => handleNavigation(path)}
                className={`text-sm font-medium hover:bg-transparent bg-transparent shadow-none border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 hover:outline-none ${
                  location.pathname === path
                    ? "text-blue-600 font-bold hover:outline-none"
                    : "text-gray-700 hover:text-blue-500 hover:outline-none"
                }`}
              >
                {name}
              </Button>
            ))}
          </nav>

          {/* Contact Us Button - Desktop */}
          <div className="hidden md:block">
            <div className="inline-block rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] p-0.5">
              <Link
                to="/contactUs"
                className="block rounded-full bg-white px-5 xl:px-6 2xl:px-8 py-2"
              >
                <span className="block bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent font-medium text-sm xl:text-base 2xl:text-lg">
                  Contact Us
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="bg-transparent hover:bg-blue-50 focus:outline-none text-blue-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-50">
            <div className="py-2 px-4 flex flex-col">
              {navItems.map(({ name, path }) => (
                <Button
                  key={path}
                  onClick={() => handleNavigation(path)}
                  className={`justify-start text-sm font-medium py-3 hover:bg-gray-100 bg-transparent focus:outline-none shadow-none ${
                    location.pathname === path
                      ? "text-blue-600 font-bold hover:outline-none"
                      : "text-muted-foreground"
                  }`}
                >
                  {name}
                </Button>
              ))}
              {/* Contact Us button in mobile menu */}
              <Button
                onClick={() => handleNavigation("/contact")}
                className="justify-start mt-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium text-sm"
              >
                Contact Us
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
