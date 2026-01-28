import { FiPlus, FiMinus } from "react-icons/fi";

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-text-active text-left">
          {question}
        </h3>
        <div className="ml-4 flex-shrink-0">
          {isOpen ? (
            <FiMinus size={24} className="text-primary" />
          ) : (
            <FiPlus size={24} className="text-primary" />
          )}
        </div>
      </button>
      {isOpen && (
        <div className="px-6 py-5 bg-gray-50 border-t border-gray-200">
          <p className="text-text-muted leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

export default FAQItem;
