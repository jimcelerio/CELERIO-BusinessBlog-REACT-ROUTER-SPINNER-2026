import { Link } from "react-router-dom";
import { TrendingUp, Award, ArrowRight, Clock, Star } from "lucide-react";
import blogs from "../data/blogs.json";
import businesses from "../data/businesses.json";
import BusinessCard from "../components/BusinessCard";

const Home = () => {
  const featuredBlogs = blogs.filter((blog) => blog.featured);
  const featuredBusinesses = businesses.filter((b) => b.featured);
  const otherBusinesses = businesses.filter((b) => !b.featured);

  return (
    <>
      <section className="bg-linear-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-white/80" />
            <span className="text-white/80 text-sm font-medium tracking-wide uppercase">
              Top Business Insights
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Discover Industry Leaders
            <br />& Market Trends
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mt-6">
            Explore in-depth analysis of Fortune 500 companies, emerging
            startups, and the strategies driving global business success.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/blog"
              className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:shadow-lg transition"
            >
              Read Articles
              <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-8">
          <Award className="w-6 h-6 text-amber-500" />
          <h2 className="text-2xl font-bold text-slate-800">
            Featured Stories
          </h2>
        </div>
        <div className="space-y-6">
          {featuredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="md:w-1/2">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-64 md:h-auto w-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center md:w-1/2">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                    {blog.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500 text-sm">
                    <Clock className="w-3 h-3 text-gray-400" />
                    {blog.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mt-3">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mt-2">
                  {blog.excerpt}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold">
                      {blog.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">
                        {blog.author}
                      </p>
                      <p className="text-xs text-gray-500">{blog.authorRole}</p>
                    </div>
                  </div>
                  <Link
                    to="/blog"
                    className="text-blue-600 font-medium text-sm flex items-center gap-1 hover:text-blue-800 transition"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Featured Businesses
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Leading companies shaping industries and driving innovation across
              sectors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} featured />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/blog"
              className="text-blue-600 font-medium inline-flex items-center gap-1 hover:text-blue-800 transition"
            >
              View All Businesses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              More Top Performers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherBusinesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                featured={false}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Stay Ahead of the Curve
          </h2>
          <p className="text-white/90 text-lg max-w-xl mx-auto mt-4">
            Get weekly insights on market trends, business strategies, and
            industry analysis delivered to your inbox.
          </p>
          <Link
            to="/contact"
            className="bg-white text-indigo-600 font-semibold px-8 py-4 rounded-full mt-8 hover:shadow-lg transition inline-flex items-center"
          >
            Subscribe Now
            <ArrowRight className="inline w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
