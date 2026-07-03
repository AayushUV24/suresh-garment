
const Hero = () => {
  return (
    <section className="w-full">
      <div
        className="
          relative 
          w-full
          h-[220px] 
          sm:h-[300px] 
          md:h-[340px] 
          lg:h-[400px]
          xl:h-[420px]
          max-h-[400px]
          bg-cover 
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/Hero3.png')",
        }}
      >
        {/* Overlay (optional for readability) */}
        <div className="absolute inset-0 bg-black/5"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="px-6 sm:px-10 md:px-12 lg:px-16 w-[52%]">
            
            <p className="text-[#FF6B00] text-[10px] sm:text-sm md:text-lg font-semibold tracking-[2px] sm:tracking-[4px] uppercase mb-2 md:mb-4">
              New Collection
            </p>

            <h1 className="text-[#0D1B2A] font-bold text-2xl sm:text-4xl md:text-4xl lg:text-[72px]">
              Style that Fits
              <br />
              Your Family
            </h1>

            <p className="hidden min-[490px]:block text-gray-700 mt-2 md:mt-3 lg:mt-4 text-sm md:text-lg">
              Explore the latest trends in ethnic
              <br />
              and western wear.
            </p>

            <button className="mt-3 md:mt-5 lg:mt-6 bg-[#FF6B00] hover:bg-orange-600 text-white px-4 py-1.5 md:px-6 md:py-3 rounded-md font-semibold text-sm md:text-lg transition shadow-md">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;