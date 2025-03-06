"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Menu, X } from "lucide-react"; // Importing icons for menu toggle

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="container mx-auto px-4 sm:px-6 md:px-10 py-4">
      <div className="container  flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/footerLogo.svg"
            alt="Eagle Marketing Logo"
            width={150}
            height={30}
            className="object-contain"
            priority
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="hover:text-primary">HOME</a>
          <a href="#services" className="hover:text-primary">SERVICES</a>
          <a href="#about" className="hover:text-primary">ABOUT</a>
          <a href="#contact" className="hover:text-primary">CONTACT</a>
          <a href="#work" className="hover:text-primary">WORK</a>
        </nav>

        {/* Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          {/* Desktop-only button */}
          <div className="hidden md:block">
            <Button variant="primary" size="md">LET'S TALK</Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md focus:outline-none" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <nav className="md:hidden border-t shadow-md">
          <ul className="flex flex-col space-y-4 p-4 text-center">
            <li><a href="#home" className="block hover:text-primary" onClick={() => setIsOpen(false)}>HOME</a></li>
            <li><a href="#services" className="block hover:text-primary" onClick={() => setIsOpen(false)}>SERVICES</a></li>
            <li><a href="#about" className="block hover:text-primary" onClick={() => setIsOpen(false)}>ABOUT</a></li>
            <li><a href="#contact" className="block hover:text-primary" onClick={() => setIsOpen(false)}>CONTACT</a></li>
            <li><a href="#work" className="block hover:text-primary" onClick={() => setIsOpen(false)}>WORK</a></li>
            <li><Button variant="primary" fullWidth onClick={() => setIsOpen(false)}>LET'S TALK</Button></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
