import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";


const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  // Navigation items
  const navItems = [
    // { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },

    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}>
        <div className="max-w-7xl mx-auto flex p-3 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link to="/">
              <img
                src="/bsoft.png"
                alt="BSoft IT Solutions"
                className="w-16 h-auto sm:w-20 md:w-20"
              />
            </Link>
            <span className="text-base sm:text-lg font-bold text-blue-500">BSoft IT Solutions</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex  items-center gap-4 lg:gap-6">
            {navItems.map(({ name, path }) => (
              <Button
                key={path}
                onClick={() => handleNavigation(path)}
                className={`text-sm font-medium hover:bg-transparent bg-transparent shadow-none border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 hover:outline-none ${location.pathname === path ? "text-blue-600 font-bold hover:outline-none " : "text-muted-foreground  hover:text-blue-500 hover:outline-none"
                  }`}
              >
                {name}
              </Button>
            ))}
          </nav>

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
          <div className="md:hidden bg-white border-t">
            <div className="py-2 px-4 flex flex-col">
              {navItems.map(({ name, path }) => (
                <Button
                  key={path}
                  onClick={() => handleNavigation(path)}
                  className={`justify-start text-sm font-medium py-3 hover:bg-blue-50 bg-transparent focus:outline-none shadow-none ${location.pathname === path ? "text-blue-600 font-bold hover:outline-none" : "text-muted-foreground"
                    }`}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;