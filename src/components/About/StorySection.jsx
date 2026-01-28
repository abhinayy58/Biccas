const StorySection = () => {
  return (
    <div className="page-container py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-text-active mb-6">
              Our Story
            </h2>
            <p className="text-text-muted mb-4 leading-relaxed">
              Taskio was born from a simple idea: productivity tools shouldn't be complicated.
              Our founder, John Davidson, struggled with existing task management solutions that
              were either too complex or lacked essential features.
            </p>
            <p className="text-text-muted mb-4 leading-relaxed">
              After months of research and development, Taskio Dashboard was launched as a
              solution that combines simplicity with powerful features. Today, we're proud to
              serve professionals, teams, and organizations of all sizes.
            </p>
            <p className="text-text-muted leading-relaxed">
              Our journey has been incredible, and we're just getting started. Every day, we're
              inspired by our users' stories and their achievements.
            </p>
          </div>
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="/Images/BannerImage.svg"
              alt="Our story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorySection;
