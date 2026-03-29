import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

const AnimatedButton = ({ children, className }) => {
  return (
    <button
      className={cn(
        "relative overflow-hidden rounded-3xl border-1 border-gray-300 bg-background w-55  px-2 py-2 transition-all duration-300 group",
        className
      )}
    >
      <div className="relative overflow-hidden rounded-2xl bg-background  px-6 py-4 transition-all duration-300 ">
            {/* Indigo background initially behind arrow, expands on hover */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #6B7CFF, #8C87FF)",
                willChange: "width, transform",
              }}
              className="absolute top-0 left-0 h-full w-16 group-hover:w-full transition-all duration-500 ease-out z-0 rounded-2xl"
            />

            {/* Inner content */}
            <div className="relative flex items-center gap-3 z-10">
              {/* Arrow container */}
              <div className="relative w-8 h-6 overflow-hidden"> 
        {/* First arrow (slides out) */}
        <ArrowRight className="absolute right-2 top-0 w-6 h-6 text-white transition-all duration-300 group-hover:-translate-y-6 group-hover:translate-x-6" />
        {/* Second arrow (slides in, white) */}
            <ArrowRight className="absolute right-2 top-0 w-6 h-6 text-white translate-y-6 -translate-x-6 transition-all duration-300 group-hover:translate-y-0 group-hover:translate-x-0" />
    </div>

        {/* Text container */}
        <div className="relative h-6 overflow-hidden">
          {/* First text (slides out) */}
          <span className="block text-foreground font-medium transition-all duration-300 group-hover:-translate-y-6">
            {children}
          </span>
          {/* Second text (slides in, white) */}
          <span className="block text-white font-medium absolute top-0 left-0 translate-y-6 transition-all duration-300 group-hover:translate-y-0">
            {children}
          </span>
        </div>
      </div>

      </div>
    </button>
  );
};

export default AnimatedButton;
