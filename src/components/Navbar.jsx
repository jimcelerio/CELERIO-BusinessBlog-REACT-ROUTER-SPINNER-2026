import { NavLink } from "react-router-dom";
import { PencilLine } from "lucide-react";

const navLinkClass = ({ isActive }) =>
  `px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
    isActive
      ? "bg-blue-600 text-white shadow-lg"
      : "text-gray-700 hover:bg-gray-100"
  }`;

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <PencilLine className="w-6 h-6 text-blue-600" />
          <span className="text-blue-600 font-bold text-lg">BusinessBlog</span>
        </NavLink>
        <div className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
