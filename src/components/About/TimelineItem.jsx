const TimelineItem = ({ milestone, index }) => {
  return (
    <div className="relative">
      <div className="md:flex md:gap-12">
        <div className={`md:w-1/2 ${index % 2 === 1 ? "md:order-2" : ""}`}>
          <p className="text-primary font-bold text-lg">{milestone.year}</p>
          <p className="text-text-active text-xl font-semibold">
            {milestone.event}
          </p>
        </div>
        <div className="hidden md:flex md:w-1/2 md:justify-center">
          <div className="absolute left-1/2 top-0 w-6 h-6 bg-primary rounded-full border-4 border-white transform -translate-x-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;
