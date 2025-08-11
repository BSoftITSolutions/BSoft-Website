import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <>
      {/* Sticky header wrapper */}
      <header
        className={`w-full sticky top-0 z-50 transition-all duration-200
          ${scrolled
            ? "bg-white/90 backdrop-blur supports-[backdrop-filter]:backdrop-blur border-b border-gray-200 shadow-sm"
            : "bg-gray-50"
          }`}
      >
        <div className="max-w-8xl mx-auto flex py-4 items-center justify-between px-4 sm:px-6 lg:px-8">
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

          {/* Desktop Navigation - centered */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8 absolute left-1/2 -translate-x-1/2">
            {navItems.map(({ name, path }) => (
              <Button
                key={path}
                onClick={() => handleNavigation(path)}
                className={`text-sm font-medium hover:bg-transparent bg-transparent shadow-none border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 hover:outline-none ${
                  location.pathname === path
                    ? "text-blue-600 font-bold"
                    : "text-gray-700 hover:text-blue-500"
                }`}
              >
                {name}
              </Button>
            ))}
          </nav>

          {/* Contact Us (desktop) */}
          <div className="hidden md:block">
            <div className="inline-block rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] p-0.5">
              <Link to="/contact" className="block rounded-full bg-white px-5 xl:px-6 2xl:px-8 py-2">
                <span className="block bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent font-medium text-sm xl:text-base 2xl:text-lg">
                  Contact Us
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden">
            <Button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="bg-transparent hover:bg-blue-50 focus:outline-none text-blue-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation (sticks under the header because it's inside the sticky container) */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-50 border-t border-gray-200">
            <div className="py-2 px-4 flex flex-col">
              {navItems.map(({ name, path }) => (
                <Button
                  key={path}
                  onClick={() => handleNavigation(path)}
                  className={`justify-start text-sm font-medium py-3 hover:bg-gray-100 bg-transparent focus:outline-none shadow-none ${
                    location.pathname === path
                      ? "text-blue-600 font-bold"
                      : "text-muted-foreground"
                  }`}
                >
                  {name}
                </Button>
              ))}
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
