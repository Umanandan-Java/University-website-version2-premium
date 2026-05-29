/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { GraduationCap, Award, BookOpen, Menu, X, Landmark, Compass, Sparkles } from "lucide-react";
import anuEmblem from "../assets/logo-anu.png";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { id: "hero", label: "The University", icon: Landmark },
    { id: "courses", label: "Faculties & Courses", icon: BookOpen },
    { id: "admissions", label: "Admissions Wizard", icon: GraduationCap },
    { id: "research", label: "Research & Innovation", icon: Award },
    { id: "campus", label: "Campus Life Guide", icon: Compass },
  ];

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 80);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;

    const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-8 bg-anu-blue border-b border-anu-gold/30">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-end">
          <div className="flex items-center gap-4 sm:gap-6 text-[10px] font-bold uppercase tracking-wider text-white/90">
            <button className="hover:text-anu-gold transition-colors cursor-pointer">Ranking</button>
            <button className="hover:text-anu-gold transition-colors cursor-pointer">Student Services</button>
            <button className="hover:text-anu-gold transition-colors cursor-pointer">Employee Services</button>
          </div>
        </div>
      </div>
      <nav
        className={`fixed top-8 left-0 right-0 z-50 bg-bg-cream/95 transition-all duration-300 ${
          isScrolled
            ? "h-20 min-h-20 border-b border-anu-gold/30 shadow-lg backdrop-blur-xl"
            : "h-24 min-h-24 border-b border-ink/8 backdrop-blur-md"
        }`}
      >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          onClick={() => setActiveTab("hero")}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <img
            src={anuEmblem}
            alt="Acharya Nagarjuna University emblem"
            className={`${isScrolled ? "h-16 w-16" : "h-18 w-18"}  transition-all duration-300 group-hover:rotate-3`}
          />
          <div>
            <h1 className="font-serif font-extrabold text-base sm:text-lg tracking-sm text-anu-blue leading-none">
              ACHARYA NAGARJUNA
            </h1>
            <p className="font-sans text-[10px] tracking-[2px] uppercase text-anu-gold font-bold mt-1">
              University 
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 rounded-sm ${
                  isActive 
                    ? "text-anu-blue bg-anu-gold/10 font-bold" 
                    : "text-ink/80 hover:text-anu-blue hover:bg-ink/5"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-anu-gold animate-pulse" : "text-ink/50"}`} />
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-anu-gold rounded-full" />
                )}
              </button>
            );
          })}
          
          <button 
            onClick={() => setActiveTab("admissions")}
            className="ml-4 bg-anu-blue hover:bg-anu-blue-light text-white text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 border border-anu-gold/45 shadow-lg active:scale-95 transition-all text-center rounded-sm"
            id="nav-apply-btn"
          >
            Apply Online
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-anu-blue rounded-md focus:outline-none focus:ring-2 focus:ring-anu-gold/50"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`lg:hidden absolute ${isScrolled ? "top-20" : "top-24"} left-0 right-0 bg-bg-cream border-b border-ink/10 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200 z-40`}
        >
          <div className="px-4 py-6 space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-tab-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-3 transition-colors ${
                    isActive 
                      ? "bg-anu-blue text-white" 
                      : "text-ink/85 hover:bg-ink/5"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-anu-gold" : "text-ink/60"}`} />
                  {item.label}
                </button>
              );
            })}
            
            <button
              onClick={() => {
                setActiveTab("admissions");
                setIsOpen(false);
              }}
              className="w-full bg-anu-blue text-white text-xs font-bold uppercase tracking-widest py-4 border border-anu-gold text-center rounded-sm transition-transform hover:scale-[1.02]"
              id="mobile-apply-btn"
            >
              Apply Online
            </button>
          </div>
        </div>
      )}
      </nav>
    </>
  );
}
