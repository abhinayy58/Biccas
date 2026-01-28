const NewsletterSection = () => {
  return (
    <div className="page-container py-16 md:py-24 bg-brand-gradient2 rounded-2xl mx-8 md:mx-24">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-text-active mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-text-muted mb-8">
          Get the latest productivity tips and insights delivered to your inbox weekly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-primary"
          />
          <button className="bg-primary text-white px-8 py-3 rounded-full font-medium transition hover:opacity-90 whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSection;
