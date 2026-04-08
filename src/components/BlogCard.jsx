import { Clock, User } from "lucide-react";

const BlogCard = ({ blog }) => {
  const formattedDate = new Date(blog.date).toLocaleDateString();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer">
      <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />
      <div className="p-5">
        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium inline-block">
          {blog.category}
        </span>
        <div className="flex items-center gap-1 mt-2">
          <Clock className="w-3 h-3 text-gray-400" />
          <span className="text-gray-500 text-xs">{blog.readTime}</span>
        </div>
        <h3 className="font-bold text-base text-slate-800 mt-2 line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{blog.excerpt}</p>
        <div className="flex items-center gap-1 mt-4 text-xs text-gray-500">
          <User className="w-3 h-3" />
          <span>{blog.author}</span>
          <span>•</span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
