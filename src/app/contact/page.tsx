"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setSubmitted(true), 1000);
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <header className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter">Get in Touch</h1>
        <p className="text-gray-500 font-light text-lg">
          Available for commissions and collaborations worldwide.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-medium uppercase tracking-wide">Contact Details</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
                <Mail className="w-5 h-5" />
                <span>hello@portfolio.com</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
                <MapPin className="w-5 h-5" />
                <span>New York, NY</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-medium uppercase tracking-wide">Socials</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-gray-200 dark:border-neutral-800 rounded-full flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">In</a>
              <a href="#" className="w-10 h-10 border border-gray-200 dark:border-neutral-800 rounded-full flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Tw</a>
              <a href="#" className="w-10 h-10 border border-gray-200 dark:border-neutral-800 rounded-full flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Ig</a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 dark:bg-green-900/20 p-8 rounded-sm text-center border border-green-100 dark:border-green-800"
            >
              <h3 className="text-xl font-medium text-green-800 dark:text-green-400 mb-2">Message Sent!</h3>
              <p className="text-green-600 dark:text-green-300">Thank you for reaching out. I'll get back to you shortly.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 text-sm underline hover:text-black dark:hover:text-white">Send another</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium uppercase tracking-wide block">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-gray-300 dark:border-neutral-700 py-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium uppercase tracking-wide block">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-gray-300 dark:border-neutral-700 py-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  placeholder="jane@example.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium uppercase tracking-wide block">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-neutral-700 py-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black text-sm uppercase tracking-widest font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors w-full md:w-auto"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
