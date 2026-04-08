import { Outlet, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useTransition } from "react";
import { CircleLoader } from "react-spinners";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  const location = useLocation();
  const [isPending, startTransition] = useTransition();
  const [showSpinner, setShowSpinner] = useState(false);
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      prevPathRef.current = location.pathname;
      startTransition(() => {
        setShowSpinner(true);
      });
      const timer = setTimeout(() => {
        startTransition(() => {
          setShowSpinner(false);
        });
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, startTransition]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      {(isPending || showSpinner) && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-50 backdrop-blur-sm">
          <CircleLoader color="#2563eb" size={50} />
          <p className="ml-4 text-lg font-semibold text-gray-700">
            Teka malapit na...
          </p>
        </div>
      )}
    </>
  );
};

export default Layout;
