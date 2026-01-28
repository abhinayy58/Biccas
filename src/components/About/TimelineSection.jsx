import TimelineItem from "./TimelineItem";

const TimelineSection = ({ milestones }) => {
  return (
    <div className="page-container py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-text-active text-center mb-16">
          Our Journey
        </h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/30 transform -translate-x-1/2"></div>

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <TimelineItem key={index} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineSection;
