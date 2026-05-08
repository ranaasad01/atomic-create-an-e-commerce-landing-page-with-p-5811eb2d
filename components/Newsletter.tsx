"use client";

import { useState } from "react";
import { Mail, ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-2xl mb-6">
          <Mail className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          Stay in the Loop
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
          Subscribe to our newsletter and get exclusive deals, new arrivals, and style tips delivered straight to your inbox.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 bg-green-500/20 border border-green-500/30 rounded-2xl px-6 py-5 max-w-md mx-auto">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-green-400">{"You're subscribed!"}</div>
              <div className="text-sm text-gray-400">Check your inbox for a welcome gift.</div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="Enter your email address"
                className={
                  "w-full px-5 py-3.5 rounded-xl bg-white/10 border text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all " +
                  (error ? "border-red-500" : "border-white/20 focus:border-orange-500")
                }
              />
              {error && <p className="text-red-400 text-xs mt-1.5 text-left">{error}</p>}
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 whitespace-nowrap"
            >
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-gray-600 text-xs mt-4">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
