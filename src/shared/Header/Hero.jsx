import React from "react";

function Hero() {
  return (
    <div className="relative w-full h-[90vh]">
      {/* Banner Image */}
      <img
        src="https://i.ibb.co/20zv30CQ/41702f03-5fef-45ad-8cca-83608fb0095f.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Scroll Down Indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-white animate-bounce
"
      >
        <span className="mb-2 text-md tracking-wide opacity-80 text-black font-bold">
          Scroll Down
        </span>

        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <span className="w-1.5 h-1.5 bg-white rounded-full mt-2 animate-scroll" />
        </div>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes scroll {
            0% {
              opacity: 1;
              transform: translateY(0);
            }
            100% {
              opacity: 0;
              transform: translateY(16px);
            }
          }
          .animate-scroll {
            animation: scroll 1.5s infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Hero;
