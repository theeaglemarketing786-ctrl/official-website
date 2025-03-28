"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import Button from "@/components/ui/Button";
import FAQSection from "@/components/sections/FAQSection";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      
      // Show success toast
      toast.success('Message sent successfully!');
      
      // Clear form fields
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error(
        error instanceof Error 
          ? error.message 
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container bg-black rounded-b-2xl min-h-screen mx-auto px-4 sm:px-6 py-8 md:py-16">
      <section className="max-w-4xl mx-auto">
        {/* Updated header with centered title and tagline */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 md:mb-4">
            Get In Touch
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            A plan for any stage of your product-led growth journey
          </p>
        </div>

        {/* Contact info cards with icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Phone */}
          <div className="bg-[#1A1A1A]/80 rounded-lg p-4 sm:p-6 text-center shadow-md">
            <div className="flex justify-center mb-3 md:mb-4">
              <FaPhone className="text-2xl sm:text-3xl text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
              Phone
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">+918421371281</p>
          </div>

          {/* Email */}
          <div className="bg-[#1A1A1A]/80 rounded-lg p-4 sm:p-6 text-center shadow-md">
            <div className="flex justify-center mb-3 md:mb-4">
              <FaEnvelope className="text-2xl sm:text-3xl text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
              Email
            </h3>
            <p className="text-gray-400 text-sm sm:text-base break-words">
              theeaglemarketing786@gmail.com
            </p>
          </div>

          {/* Location */}
          <div className="bg-[#1A1A1A]/80 rounded-lg p-4 sm:p-6 text-center shadow-md sm:col-span-2 md:col-span-1">
            <div className="flex justify-center mb-3 md:mb-4">
              <FaMapMarkerAlt className="text-2xl sm:text-3xl text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
              Address
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              CSN, Maharashtra
              <br className="hidden sm:block" /> Business District, City
            </p>
          </div>
        </div>

        {/* Contact form section - Updated with lighter, slightly transparent background */}
        <div className="bg-[#1A1A1A]/80 backdrop-blur-sm rounded-lg p-4 sm:p-6 md:p-8 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 text-center">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block mb-1 font-medium text-sm sm:text-base"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 border rounded-md bg-[#040403] text-white border-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-sm sm:text-base"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block mb-1 font-medium text-sm sm:text-base"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 border rounded-md bg-[#040403] text-white border-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-sm sm:text-base"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="block mb-1 font-medium text-sm sm:text-base"
              >
                Company (Optional)
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2 border rounded-md bg-[#040403] text-white border-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-sm sm:text-base"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mb-1 font-medium text-sm sm:text-base"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 sm:px-4 py-2 border rounded-md bg-[#040403] text-white border-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-sm sm:text-base"
              />
            </div>

            <div className="flex justify-center mt-4 sm:mt-6">
              <Button
                type="submit"
                variant="white"
                disabled={isSubmitting}
                className="hover:bg-opacity-90 text-black transition-all px-6 sm:px-8 py-2 text-sm sm:text-base"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </form>
        </div>

        {/* FAQ Section */}
        <FAQSection />
      </section>
    </main>
  );
}
