import { Menu, X } from "lucide-react";
import Button from "../components/Button";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "Sobre Mi" },
  { href: "#projects", label: "Proyectos" },
  { href: "#experience", label: "Experiencia" },
  { href: "#testimonials", label: "Testimonios" },
  //   { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      } z-50`}
    >
      <nav className="container mx-auto flex px-6 items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary"
        >
          Masaquiza<span className="text-primary">.Dev</span>
        </a>

        {/* destop nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface/50 transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* cta button */}
        <div className="hidden md:block">
          <Button size="sm">Mi Contacto</Button>
        </div>

        {/* mobile */}

        <div
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </nav>
      {/* menu de mobile */}
      {isMobileOpen && (
        <div className="md:hidden glass-strong animate-fade-in ">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-lg text-muted-foreground hover:text-foreground py-2"
              >
                {link.label}
              </a>
            ))}
            <Button onClick={() => setIsMobileOpen(false)}>Contactame</Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
