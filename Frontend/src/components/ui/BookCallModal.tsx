"use client";

import { useState, lazy, Suspense } from "react";
import Button from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { motion, AnimationControls, TargetAndTransition, VariantLabels } from "framer-motion";
// import Modal from "@/components/ui/Modal";

// Lazy load the Modal component for better performance
const LazyModal = lazy(() => import("@/components/ui/Modal"));

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/book-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phone, email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        toast.success('Call booked successfully!');
        setName('');
        setPhone('');
        setEmail('');
        onClose();
      } else {
        toast.error(data.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error('Failed to send message');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Suspense fallback={null}>
      <LazyModal 
        isOpen={isOpen} 
        onClose={onClose}
        title="Book a Call"
        className="z-50" // Add high z-index to ensure modal appears above all content
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-300">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-white rounded-lg border border-gray-800 text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-base"
              required
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1 text-gray-300">Phone Number (with country code)</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+911234567890"
              className="w-full px-3 py-2 bg-white rounded-lg border border-gray-800 text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-base"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-300">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 bg-white rounded-lg border border-gray-800 text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all text-base"
              required
            />
          </div>
          
          <div className="pt-2">
            <Button 
              variant="primary" 
              size="md" 
              className="w-full rounded-lg text-base" 
              type="submit"
              disabled={isSubmitting}
              isLoading={isSubmitting}
            >
              Book Now
            </Button>
          </div>
        </form>
      </LazyModal>
    </Suspense>
  );
}

// Optimize BookCallButton with better type definitions and performance
export function BookCallButton({ 
  className,
  animate, 
  transition,
  text = "BOOK A FREE STRATEGY CALL",
  variant = "primary",
  ...motionProps
}: { 
  className?: string;
  animate?: boolean | AnimationControls | TargetAndTransition | VariantLabels;
  transition?: Record<string, unknown>;
  text?: string;
  variant?: "primary" | "amber";
  [key: string]: unknown;
}) {
  // const [showModal, setShowModal] = useState(false);
  
  // Open Cal.com scheduling page
  const openCalLink = () => {
    window.open("https://cal.com/eagle-marketing-bzndge/30min", "_blank");
  };
  
  // Memoize the modal component to prevent unnecessary re-renders
  // Currently commented out in favor of Cal.com integration
  /* 
  const modal = showModal && (
    <BookCallModal 
      isOpen={showModal} 
      onClose={() => setShowModal(false)} 
    />
  );
  */
  
  // If animation props are provided, use motion.div wrapper
  if (animate || Object.keys(motionProps).length > 0) {
    return (
      <>
        <motion.div
          animate={animate}
          transition={transition}
          {...motionProps}
        >
          <Button 
            variant={variant}
            size="md" 
            className={className}
            onClick={openCalLink}
          >
            {text}
          </Button>
        </motion.div>
        {/* {modal} */}
      </>
    );
  }
  
  // Otherwise render without motion wrapper
  return (
    <>
      <Button 
        variant={variant}
        size="md" 
        className={className}
        onClick={openCalLink}
      >
        {text}
      </Button>
      {/* {modal} */}
    </>
  );
}
