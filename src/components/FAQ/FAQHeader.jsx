const FAQHeader = () => {
  return (
    <div className="bg-brand-gradient page-container min-h-screen flex flex-col justify-center">
      <div className="mx-auto max-w-4xl w-full">
        <h1 className="text-[50px] md:text-[60px] leading-[70px] font-bold text-text-active mb-6">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-text-muted mb-12">
          Find answers to common questions about Taskio Dashboard. If you don't find what you're looking for, feel free to contact our support team.
        </p>
      </div>
    </div>
  );
};

export default FAQHeader;
