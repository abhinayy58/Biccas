import TeamCard from "./TeamCard";

const TeamSection = ({ teamMembers }) => {
  return (
    <div className="page-container py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-text-active text-center mb-4">
          Meet Our Team
        </h2>
        <p className="text-text-muted text-center mb-16 max-w-2xl mx-auto">
          Talented individuals passionate about building the best productivity tools
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
