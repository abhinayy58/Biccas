import { FiAward, FiUsers, FiTarget, FiHeart } from "react-icons/fi";
import AboutHeader from "../components/About/AboutHeader";
import StorySection from "../components/About/StorySection";
import ValuesSection from "../components/About/ValuesSection";
import TimelineSection from "../components/About/TimelineSection";
import TeamSection from "../components/About/TeamSection";
import StatsSection from "../components/About/StatsSection";
import CTASection from "../components/About/CTASection";

const AboutPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: "John Davidson",
      role: "Founder & CEO",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 2,
      name: "Sarah Wilson",
      role: "Product Manager",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 3,
      name: "Mike Johnson",
      role: "Lead Developer",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 4,
      name: "Emma Brown",
      role: "Design Lead",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 5,
      name: "Alex Chen",
      role: "Marketing Manager",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 6,
      name: "Lisa Taylor",
      role: "Customer Success",
      image: "/Images/BannerImage.svg",
    },
  ];

  const values = [
    {
      icon: FiTarget,
      title: "Mission-Driven",
      description:
        "We're committed to empowering individuals and teams to achieve their goals through smarter task management.",
    },
    {
      icon: FiUsers,
      title: "User-Centric",
      description:
        "Every feature is designed with our users in mind. Your feedback directly shapes our product roadmap.",
    },
    {
      icon: FiAward,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, from product quality to customer support.",
    },
    {
      icon: FiHeart,
      title: "Community",
      description:
        "We believe in building a supportive community where users can learn, share, and grow together.",
    },
  ];

  const milestones = [
    { year: "2020", event: "Taskio Founded" },
    { year: "2021", event: "1M+ Users Milestone" },
    { year: "2023", event: "Series A Funding Raised" },
    { year: "2024", event: "Global Expansion" },
  ];

  return (
    <div>
      <AboutHeader />
      <StorySection />
      <ValuesSection values={values} />
      <TimelineSection milestones={milestones} />
      <TeamSection teamMembers={teamMembers} />
      <StatsSection />
      <CTASection />
    </div>
  );
};

export default AboutPage;
