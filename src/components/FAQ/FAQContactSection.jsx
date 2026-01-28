const FAQContactSection = () => {
  return (
    <div className="mt-16 p-8 bg-white border border-gray-200 rounded-lg text-center">
      <h2 className="text-3xl font-bold text-text-active mb-4">
        Still have questions?
      </h2>
      <p className="text-text-muted mb-6">
        Can't find the answer you're looking for? Our support team is here to help.
      </p>
      <button className="bg-primary text-white px-8 py-3 rounded-full font-medium transition hover:opacity-90">
        Contact Support
      </button>
    </div>
  );
};

export default FAQContactSection;
