import { NavLink } from "react-router-dom";
import { PencilLine, MapPin, Phone, Mail, ChevronUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PencilLine className="w-5 h-5 text-blue-400" />
              <span className="text-white font-bold text-lg">BusinessBlog</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your premier source for business insights, industry trends, and
              corporate innovation stories. Stay ahead with expert analysis and
              in-depth reporting.
            </p>
          </div>

          <div>
            <h4 className="text-blue-400 font-semibold text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-1">
              <li>
                <NavLink
                  to="/"
                  className="text-gray-400 hover:text-white transition text-sm py-1 block"
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/blog"
                  className="text-gray-400 hover:text-white transition text-sm py-1 block"
                >
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="text-gray-400 hover:text-white transition text-sm py-1 block"
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition text-sm py-1 block cursor-pointer">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition text-sm py-1 block cursor-pointer">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-blue-400 font-semibold text-sm mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-pink-500 mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Business Ave
                  <br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-500 shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink-300 shrink-0" />
                <span className="text-gray-400 text-sm">
                  hello@businessblog.com
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2026 BusinessBlog. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition text-sm"
          >
            Back to top
            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
              <ChevronUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
