"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { SocialIcons } from "@/components/ui/SocialIcons"
import { profile } from "@/data"
import { navItems } from "./nav"

interface MobileHeaderProps {
  activeSection: string
  onSectionClick: (section: string) => void
}

export const MobileHeader = ({ activeSection, onSectionClick }: MobileHeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev)
  }

  const handleNavClick = (sectionName: string) => {
    setIsMobileMenuOpen(false)
    onSectionClick(sectionName)
  }

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 backdrop-blur-sm p-3 z-50 bg-nord5/95 border-b border-nord4 text-nord1">
        <div className="flex justify-between items-center">
          <a
            href="#main-content"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex min-h-11 items-center gap-3 px-1 min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <picture className="flex-shrink-0">
              <source srcSet="/skaliy.webp" type="image/webp" />
              <img
                src="/skaliy.png"
                alt=""
                className="rounded-full w-9 h-9 object-cover ring-1 ring-nord4"
                width={36}
                height={36}
              />
            </picture>
            <span className="text-base font-semibold truncate">{profile.shortName}</span>
          </a>
          <div className="flex items-center gap-1">
            <button
              onClick={toggleMobileMenu}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-nord2 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        {...(!isMobileMenuOpen && { inert: true })}
        className={`md:hidden fixed inset-0 bg-nord6 text-nord1 z-40 pt-14 flex flex-col transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="p-4 flex-grow overflow-y-auto" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              aria-current={activeSection === item.name ? "location" : undefined}
              className={`flex min-h-11 items-center px-4 py-4 mb-2 rounded-lg text-lg transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeSection === item.name
                    ? "bg-nord5 text-accent font-semibold"
                    : "text-nord2 hover:text-accent"
                }`}
              onClick={() => handleNavClick(item.name)}
            >
              <span>{item.name}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto p-6 border-t border-nord4">
          <SocialIcons size="large" />
        </div>
      </div>
    </>
  )
}
