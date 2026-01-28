const StatsSection = () => {
  const stats = [
    { value: "2M+", label: "Active Users" },
    { value: "150+", label: "Countries" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <div className="page-container py-16 md:py-24 bg-brand-gradient">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <p className="text-5xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-text-active font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
