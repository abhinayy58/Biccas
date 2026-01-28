import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const BlogCard = ({ post }) => {
  return (
    <article className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category & Date */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-primary bg-green-50 px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-text-muted">{post.date}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-text-active mb-3 line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-text-muted mb-4 line-clamp-2">{post.excerpt}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex flex-col">
            <p className="text-sm font-medium text-text-active">{post.author}</p>
            <p className="text-xs text-text-muted">{post.readTime}</p>
          </div>
          <Link to="#" className="text-primary hover:text-primary/80 transition">
            <FiArrowRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
