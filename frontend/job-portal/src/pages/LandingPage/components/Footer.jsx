import React from "react";
import { Briefcase } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <Briefcase className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-semibold text-gray-800">
            JobPortal
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-500 max-w-xl mx-auto mb-6">
          Connecting talented professionals with innovative companies worldwide.
          <br />
          Your career success is our mission.
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="h-1 w-8 bg-gray-300 rounded-full"
            />
          ))}
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © 2025 Time To Program.
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Made with <span className="text-red-500">❤️</span> Happy Coding
        </p>
      </div>
    </footer>
  );
};

export default Footer;
