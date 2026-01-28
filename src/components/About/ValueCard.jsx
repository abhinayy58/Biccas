const ValueCard = ({ icon: IconComponent, title, description }) => {
  return (
    <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-lg transition">
      <IconComponent size={40} className="text-primary mb-4" />
      <h3 className="text-xl font-bold text-text-active mb-3">{title}</h3>
      <p className="text-text-muted">{description}</p>
    </div>
  );
};

export default ValueCard;
