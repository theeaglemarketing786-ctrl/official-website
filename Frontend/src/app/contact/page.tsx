"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import Button from "@/components/ui/Button";
import FAQSection from "@/components/sections/FAQSection";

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
    <main className="container bg-[#110101] rounded-b-2xl  min-h-screen  mx-auto px-4 py-12 md:py-20">
      <section className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#110101] text-white p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Get In Touch</h2>
            <p className="mb-6">
              Ready to take your marketing to the next level? Fill out the form and one of our 
              marketing specialists will get back to you within 24 hours.
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Address</h3>
                <p className="text-gray-600">123 Marketing Avenue, Business District, City, Country</p>
              </div>
              
              <div>
                <h3 className="font-medium">Email</h3>
                <p className="text-gray-600">hello@eaglemarketing.com</p>
              </div>
              
              <div>
                <h3 className="font-medium">Phone</h3>
                <p className="text-gray-600">+1 (123) 456-7890</p>
              </div>
            </div>
          </div>
          
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="company" className="block mb-1 font-medium">
                  Company (Optional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block mb-1 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border rounded-md bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
                />
              </div>
              
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <FAQSection />
      </section>
    </main>
  );
}
