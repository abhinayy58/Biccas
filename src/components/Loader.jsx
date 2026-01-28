const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="relative h-20 w-20">
        {/* Pulsing Ring */}
        <div className="absolute inset-0 animate-ping rounded-full border-4 border-[#54BD95]/30" />

        {/* Static Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-[#54BD95]/40" />

        {/* Orbiting Dot */}
        <div className="absolute inset-0 animate-spin">
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#54BD95]" />
        </div>
      </div>
    </div>
  );
};

export default Loader;
