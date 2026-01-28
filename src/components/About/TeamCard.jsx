const TeamCard = ({ member }) => {
  return (
    <div className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition">
      <div className="h-64 bg-gray-200 overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-text-active mb-2">
          {member.name}
        </h3>
        <p className="text-primary font-medium">{member.role}</p>
      </div>
    </div>
  );
};

export default TeamCard;
