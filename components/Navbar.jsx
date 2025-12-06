"use client";

import { useState } from "react";
import { Home, FileText, LogIn, UserPlus, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.7)",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              background: "linear-gradient(90deg, var(--primary), var(--secondary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              cursor: "pointer",
            }}
          >
            INTERN-MARKETPLACE
          </div>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
            className="hidden-mobile"
          >
            {[
              { icon: <Home size={20} />, label: "Home" },
              { icon: <FileText size={20} />, label: "Report" },
              { icon: <LogIn size={20} />, label: "Login" },
              { icon: <UserPlus size={20} />, label: "Signup" },
            ].map((link, index) => (
              <a
                key={index}
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  textDecoration: "none",
                  color: "#333",
                  fontWeight: "500",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
              >
                {link.icon} {link.label}
              </a>
            ))}
          </div>

          {/* Hamburger Menu (Mobile) */}
          <div
            onClick={toggleMenu}
            style={{
              display: "none",
              cursor: "pointer",
              padding: "5px",
              borderRadius: "50%",
              transition: "background 0.3s ease",
            }}
            className="mobile-menu-icon"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          style={{
            display: isMenuOpen ? "block" : "none",
            position: "absolute",
            top: "60px",
            left: 0,
            right: 0,
            background: "rgba(255, 255, 255, 0.9)",
            boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
            borderRadius: "0 0 10px 10px",
            overflow: "hidden",
            animation: "fadeIn 0.3s ease",
          }}
          className="mobile-menu"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              padding: "20px",
            }}
          >
            {[
              { icon: <Home size={20} />, label: "Home" },
              { icon: <FileText size={20} />, label: "Report" },
              { icon: <LogIn size={20} />, label: "Login" },
              { icon: <UserPlus size={20} />, label: "Signup" },
            ].map((link, index) => (
              <a
                key={index}
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textDecoration: "none",
                  color: "#333",
                  fontWeight: "500",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
              >
                {link.icon} {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <style>
        {`
          @media (max-width: 768px) {
            .hidden-mobile {
              display: none;
            }
            .mobile-menu-icon {
              display: block;
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </>
  );
}