const BlogCategoryFilter = ({ categories, onCategorySelect }) => {
  return (
    <div className="page-container py-8 md:py-12 border-b border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-4 overflow-x-auto pb-2">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => onCategorySelect(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition ${
                index === 0
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-text-muted hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogCategoryFilter;
