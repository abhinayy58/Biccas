import { useState } from "react";
import FAQHeader from "../components/FAQ/FAQHeader";
import FAQAccordion from "../components/FAQ/FAQAccordion";
import FAQContactSection from "../components/FAQ/FAQContactSection";

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "What is Taskio Dashboard?",
      answer:
        "Taskio Dashboard is a comprehensive productivity tool designed to help you organize, manage, and track your daily work tasks efficiently. It combines modern features with an intuitive interface to streamline your workflow.",
    },
    {
      id: 2,
      question: "How do I get started with Taskio?",
      answer:
        "Getting started is simple! Sign up for a free account, set up your workspace, and start creating tasks. Our onboarding tutorial will guide you through all the essential features in just a few minutes.",
    },
    {
      id: 3,
      question: "Is there a free trial available?",
      answer:
        "Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can explore Taskio and decide if it's the right fit for your productivity needs.",
    },
    {
      id: 4,
      question: "Can I collaborate with my team?",
      answer:
        "Absolutely! Taskio Dashboard supports team collaboration. You can invite team members, assign tasks, set deadlines, and track progress together in real-time.",
    },
    {
      id: 5,
      question: "What payment plans do you offer?",
      answer:
        "We offer three plans: Free (for personal use), Professional ($9.99/month), and Enterprise (custom pricing). Each plan comes with different features and storage limits.",
    },
    {
      id: 6,
      question: "How secure is my data?",
      answer:
        "Your data security is our top priority. We use end-to-end encryption, regular security audits, and comply with international data protection standards including GDPR and CCPA.",
    },
    {
      id: 7,
      question: "Can I export my tasks?",
      answer:
        "Yes, you can export your tasks in multiple formats including CSV, PDF, and JSON. This gives you complete control over your data.",
    },
    {
      id: 8,
      question: "What integrations are available?",
      answer:
        "Taskio integrates with popular tools like Slack, Google Calendar, Microsoft Teams, Asana, Monday.com, and more. Check our integration marketplace for the complete list.",
    },
    {
      id: 9,
      question: "Is mobile app available?",
      answer:
        "Yes! Taskio is available on iOS and Android. Download the app from the App Store or Google Play to manage your tasks on the go.",
    },
    {
      id: 10,
      question: "How can I contact support?",
      answer:
        "You can reach our support team via email at support@taskio.com, live chat on our website, or through your account dashboard. Response time is typically within 2 hours.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <FAQHeader />
      <div className="page-container py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <FAQAccordion
            faqData={faqData}
            openIndex={openIndex}
            onToggle={toggleAccordion}
          />
          <FAQContactSection />
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
