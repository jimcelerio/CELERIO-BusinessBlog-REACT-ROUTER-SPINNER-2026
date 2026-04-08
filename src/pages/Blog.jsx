import { useState } from "react";
import { BookOpen, FileX } from "lucide-react";
import blogs from "../data/blogs.json";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <span className="text-blue-600 text-sm font-medium tracking-wide uppercase">
            Business Insights
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mt-3">
          Latest Articles & Analysis
        </h1>
        <p className="text-gray-600 text-base mt-3 max-w-2xl">
          Explore our collection of in-depth business articles, market analysis,
          and industry trends from leading experts.
        </p>
        <div className="border-b border-gray-200 mt-8" />
      </section>

      <section className="bg-gray-50 py-8">
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {filteredBlogs.length > 0 ? (
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white rounded-2xl shadow border border-gray-200 p-16 text-center">
              <FileX className="w-16 h-16 text-gray-300 mx-auto" />
              <h2 className="text-2xl font-bold text-slate-800 mt-4">
                No blogs found
              </h2>
              <p className="text-gray-600 text-sm mt-2">
                We couldn't find any articles matching "{searchQuery}"
              </p>
              <button
                onClick={clearFilters}
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold mt-6 hover:bg-blue-700 transition"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Blog;
