import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ClientOnly from "@/components/ui/ClientOnly";
import { Toaster } from "react-hot-toast";
import LoaderWrapper from "@/components/ui/LoaderWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eagle Marketing",
  description: "Strategic marketing solutions for businesses of all sizes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LoaderWrapper>
          <div className="min-h-screen  md:m-6 mx-auto bg-black rounded-b-2xl md:rounded-2xl text-white">
            <Navbar />
            {children}
          </div>
          <Footer />
        </LoaderWrapper>
        
        {/* Wrap Toaster in client-only component to prevent hydration mismatch */}
        <ClientOnly>
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 5000,
              style: {
                background: '#333',
                color: '#fff',
                border: '1px solid #444',
              },
              success: {
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </ClientOnly>
      </body>
    </html>
  );
}
