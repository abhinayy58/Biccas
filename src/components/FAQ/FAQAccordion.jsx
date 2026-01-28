import FAQItem from "./FAQItem";

const FAQAccordion = ({ faqData, openIndex, onToggle }) => {
  return (
    <div className="space-y-4">
      {faqData.map((item, index) => (
        <FAQItem
          key={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onToggle={() => onToggle(index)}
        />
      ))}
    </div>
  );
};

export default FAQAccordion;
