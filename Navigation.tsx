"use client";

import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // <-- Ajouter ces imports

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation(); // <-- Hook pour détecter la route active
  const navigate = useNavigate(); // <-- Hook pour navigation programmatique

  // Mettre à jour le lien actif quand la route change
  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  const navLinks = [
    { id: "services", label: "Services", path: "/Services" },
    { id: "Features", label: "Features", path: "/Features" }, // ou '/features' si tu as une page dédiée
    { id: "blog", label: "Blog", path: "/Blog" },
    { id: "resources", label: "Resources", path: "/Results" }, // Crée cette page si besoin
    { id: "about", label: "About", path: "/About" },
    { id: "pricing", label: "Pricing", path: "/Pricing" },
    { id: "contact", label: "Contact", path: "/Contact" },
  ];

  // Diviser les liens en deux groupes
  const midIndex = Math.floor(navLinks.length / 2);
  const leftLinks = navLinks.slice(0, midIndex);
  const rightLinks = navLinks.slice(midIndex);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('button[aria-label="Toggle menu"]')
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const styles = `
    /* Garder tous tes styles CSS existants */
    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-100%);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @keyframes scaleIn {
      from {
        transform: scale(0.95);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
    .animate-slideInDown {
      animation: slideInDown 0.3s ease-out forwards;
    }
    .animate-slideInUp {
      animation: slideInUp 0.3s ease-out forwards;
    }
    .animate-fadeIn {
      animation: fadeIn 0.2s ease-out forwards;
    }
    .animate-scaleIn {
      animation: scaleIn 0.2s ease-out forwards;
    }
    
    /* Mobile menu styles */
    .mobile-menu-container {
      position: fixed;
      top: 60px;
      left: 0;
      right: 0;
      bottom: auto;
      max-height: calc(100vh - 80px);
      overflow-y: auto;
      z-index: 40;
      padding: 16px;
    }
    
    /* Custom scrollbar for mobile menu */
    .mobile-menu-container::-webkit-scrollbar {
      width: 4px;
    }
    
    .mobile-menu-container::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.05);
      border-radius: 10px;
    }
    
    .mobile-menu-container::-webkit-scrollbar-thumb {
      background: rgba(59, 130, 246, 0.5);
      border-radius: 10px;
    }
  `;

  const handleLinkClick = (path: string) => {
    setActiveLink(path);
    setIsMobileMenuOpen(false);
    navigate(path); // <-- Utiliser navigate au lieu de scrollIntoView
  };

  // Fonction pour vérifier si un lien est actif
  const isActive = (path: string) => {
    return activeLink === path || (path === "/" && location.pathname === "/");
  };

  return (
    <>
      <style jsx>{styles}</style>

      {/* Navigation principale */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 backdrop-blur-xl bg-white/95 shadow-md"
            : "py-3 backdrop-blur-lg bg-white/90"
        }`}
        style={{
          height: "60px",
        }}
      >
        <div className="px-4 max-w-[1400px] mx-auto h-full flex items-center justify-between">
          {/* Liens à GAUCHE du logo (Services, Features, Blog) */}
          <div className="hidden md:flex items-center gap-6">
            {leftLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-sm transition-colors ${
                  isActive(link.path)
                    ? "text-blue-600 font-semibold"
                    : "text-neutral-700 hover:text-blue-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo - Centré */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link
              to="/"
              className="relative"
              onClick={() => handleLinkClick("/")}
            >
              <span
                className="
    text-xl font-bold
    bg-gradient-to-r from-blue-600 to-purple-600
    bg-clip-text text-transparent
    [-webkit-background-clip:text]
    [-webkit-text-fill-color:transparent]
  "
              >
                FlowBox
              </span>
            </Link>
          </div>
          {/* Liens à DROITE du logo (Resources, About, Pricing, Contact + CTA) */}
          <div className="hidden md:flex items-center gap-6">
            {rightLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-sm transition-colors ${
                  isActive(link.path)
                    ? "text-blue-600 font-semibold"
                    : "text-neutral-700 hover:text-blue-600"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* CTA Desktop */}
            <button
              onClick={() => handleLinkClick("/contact")}
              className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all duration-300"
            >
              Get started
            </button>
          </div>

          {/* Bouton menu mobile - Gauche */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1 z-50"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-neutral-700 transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>

          {/* Espaceur pour alignement mobile */}
          <div className="w-8 md:hidden" />
        </div>
      </nav>

      {/* Menu Mobile Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop avec blur */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 animate-fadeIn"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Menu mobile compact */}
          <div
            ref={mobileMenuRef}
            className="mobile-menu-container animate-slideInDown"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-4 max-w-sm mx-auto">
              {/* En-tête du menu */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                <span className="text-lg font-semibold text-gray-800">
                  Menu
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  aria-label="Close menu"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Liens de navigation compacts */}
              <div className="space-y-1 mb-4">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.id}
                    to={link.path}
                    onClick={() => handleLinkClick(link.path)}
                    className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                      isActive(link.path)
                        ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                    style={{
                      animationDelay: `${index * 0.03}s`,
                      animation: "slideInUp 0.2s ease-out forwards",
                    }}
                  >
                    <span className="flex-1 text-sm font-medium">
                      {link.label}
                    </span>
                    {isActive(link.path) && (
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                    )}
                  </Link>
                ))}
              </div>

              {/* CTA Mobile compact */}
              <button
                onClick={() => {
                  handleLinkClick("/contact");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium py-3 rounded-lg hover:shadow-lg transition-all duration-300 mb-4"
              >
                Get Started Free
              </button>

              {/* Info de contact compacte */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+1 (234) 567-890</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>hello@flowbox.com</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Progress bar minimaliste - MODIFIER pour SPA */}
      <div className="fixed top-[60px] left-0 right-0 h-0.5 z-40">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
          style={{
            width: `${Math.min(
              (window.scrollY /
                (document.body.scrollHeight - window.innerHeight)) *
                100,
              100
            )}%`,
          }}
        />
      </div>
    </>
  );
}
