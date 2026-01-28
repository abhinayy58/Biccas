import BlogHeader from "../components/Blog/BlogHeader";
import BlogCategoryFilter from "../components/Blog/BlogCategoryFilter";
import BlogGrid from "../components/Blog/BlogGrid";
import NewsletterSection from "../components/Blog/NewsletterSection";

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Productivity Tips to Boost Your Workflow",
      excerpt:
        "Discover proven strategies to enhance your productivity and manage your tasks more effectively using Taskio Dashboard.",
      date: "Jan 25, 2026",
      author: "Sarah Johnson",
      category: "Productivity",
      readTime: "5 min read",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 2,
      title: "How to Organize Your Team's Workflow",
      excerpt:
        "Learn best practices for team organization and collaboration to ensure smooth project execution and better communication.",
      date: "Jan 20, 2026",
      author: "Mike Chen",
      category: "Team Management",
      readTime: "7 min read",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 3,
      title: "The Future of Work: Remote Collaboration Tools",
      excerpt:
        "Explore the latest trends in remote work tools and how Taskio is shaping the future of distributed team collaboration.",
      date: "Jan 15, 2026",
      author: "Emma Wilson",
      category: "Trends",
      readTime: "6 min read",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 4,
      title: "Mastering Task Prioritization Techniques",
      excerpt:
        "Learn effective prioritization methods to focus on what matters most and achieve your goals faster with Taskio.",
      date: "Jan 10, 2026",
      author: "David Brown",
      category: "Tips & Tricks",
      readTime: "5 min read",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 5,
      title: "Case Study: How TechCorp Increased Productivity by 40%",
      excerpt:
        "Discover how a leading tech company transformed their workflow and achieved remarkable productivity gains using Taskio.",
      date: "Jan 5, 2026",
      author: "Lisa Anderson",
      category: "Case Studies",
      readTime: "8 min read",
      image: "/Images/BannerImage.svg",
    },
    {
      id: 6,
      title: "Integrating Taskio with Your Favorite Tools",
      excerpt:
        "Step-by-step guide to integrating Taskio with popular applications to create a seamless workflow ecosystem.",
      date: "Dec 30, 2025",
      author: "Tom Martinez",
      category: "Guides",
      readTime: "6 min read",
      image: "/Images/BannerImage.svg",
    },
  ];

  const categories = [
    "All",
    "Productivity",
    "Team Management",
    "Trends",
    "Tips & Tricks",
    "Case Studies",
    "Guides",
  ];

  return (
    <div>
      <BlogHeader />
      <BlogCategoryFilter categories={categories} onCategorySelect={() => {}} />
      <div className="page-container py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <BlogGrid posts={blogPosts} />
        </div>
      </div>
      <NewsletterSection />
    </div>
  );
};

export default BlogPage;
