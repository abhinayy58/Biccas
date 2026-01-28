import ValueCard from "./ValueCard";

const ValuesSection = ({ values }) => {
  return (
    <div className="page-container py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-text-active text-center mb-16">
          Our Values
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <ValueCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ValuesSection;
