"use client"

import { SocialIcons } from "@/components/ui/SocialIcons"
import { profile } from "@/data"
import { navItems } from "./nav"

interface SidebarProps {
  activeSection: string
  onSectionClick: (section: string) => void
}

export const Sidebar = ({ activeSection, onSectionClick }: SidebarProps) => {
  return (
    <aside className="sticky top-0 w-72 h-screen overflow-y-auto bg-nord6 border-r border-nord4 text-nord1 px-6 py-8 hidden md:flex md:flex-col shrink-0">
      <div className="mb-10 text-center">
        <picture>
          <source srcSet="/skaliy.webp" type="image/webp" />
          <img
            src="/skaliy.png"
            alt={`Portrait of ${profile.name}`}
            className="mx-auto mb-5 rounded-full w-36 h-36 object-cover object-[50%_20%]"
            width={144}
            height={144}
          />
        </picture>
        <p className="font-serif text-xl leading-snug tracking-tight">{profile.name}</p>
        <ul className="mt-2 text-sm leading-relaxed text-nord3">
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>

      <nav className="flex-grow" aria-label="Main navigation">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.name
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-h-10 items-center pl-4 pr-3 py-2 rounded-md text-sm transition-colors
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-nord5 text-accent font-semibold"
                        : "text-nord2 hover:bg-nord5/70 hover:text-nord0"
                    }`}
                  onClick={() => onSectionClick(item.name)}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-accent"
                    />
                  )}
                  {item.name}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-auto pt-6 flex flex-col items-center gap-3 border-t border-nord4">
        <SocialIcons />
      </div>
    </aside>
  )
}
