const BlogHeader = () => {
  return (
    <div className="bg-brand-gradient page-container min-h-[60vh] flex flex-col justify-center">
      <div className="mx-auto max-w-4xl w-full">
        <h1 className="text-[50px] md:text-[60px] leading-[70px] font-bold text-text-active mb-6">
          Blog & Resources
        </h1>
        <p className="text-lg text-text-muted mb-12">
          Stay updated with the latest tips, trends, and insights about productivity and task management.
        </p>
      </div>
    </div>
  );
};

export default BlogHeader;
