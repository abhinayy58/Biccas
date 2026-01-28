const CTASection = () => {
  return (
    <div className="page-container py-16 md:py-24 text-center">
      <h2 className="text-4xl font-bold text-text-active mb-6">
        Join Our Mission
      </h2>
      <p className="text-text-muted text-lg mb-8 max-w-2xl mx-auto">
        Start your journey to better productivity. Join millions of users who are already transforming how they work.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-primary text-white px-8 py-3 rounded-full font-medium transition hover:opacity-90">
          Get Started Free
        </button>
        <button className="border-2 border-primary text-primary px-8 py-3 rounded-full font-medium transition hover:bg-primary hover:text-white">
          Schedule Demo
        </button>
      </div>
    </div>
  );
};

export default CTASection;
