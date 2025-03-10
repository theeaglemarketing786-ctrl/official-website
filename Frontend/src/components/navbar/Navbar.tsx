"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link"; // Added Link import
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
          <Link href="/" className="hover:text-primary">HOME</Link>
          <Link href="/blog" className="hover:text-primary">BLOG</Link>
          {/* <Link href="/work" className="hover:text-primary">WORK</Link> */}
          <Link href="/about" className="hover:text-primary">ABOUT</Link>
          <Link href="/contact" className="hover:text-primary">CONTACT</Link>
        </nav>

        {/* Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          {/* Desktop-only button */}
          <div className="hidden md:block">
            <Button isWhatsappButton  variant="primary" size="md">LET&apos;S TALK</Button>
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
            <li><Link href="/" className="block hover:text-primary" onClick={() => setIsOpen(false)}>HOME</Link></li>
            <li><Link href="/blog" className="block hover:text-primary" onClick={() => setIsOpen(false)}>BLOG</Link></li>
            {/* <li><Link href="/work" className="block hover:text-primary" onClick={() => setIsOpen(false)}>WORK</Link></li> */}
            <li><Link href="/about" className="block hover:text-primary" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
            <li><Link href="/contact" className="block hover:text-primary" onClick={() => setIsOpen(false)}>CONTACT</Link></li>
            <li><Button isWhatsappButton  variant="primary"  onClick={() => setIsOpen(false)}>LET&apos;S TALK</Button></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
