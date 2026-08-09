
import { Link } from "react-router-dom";

function Navbar() {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={goToTop}
          className="text-2xl font-bold text-blue-600"
        >
          ScholarSense AI
        </button>


        {/* Navigation */}
        <div className="flex items-center gap-8">

          {/* Home */}
          <button
            onClick={goToTop}
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Home
          </button>


          {/* How It Works */}
          <a
            href="#how-it-works"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            How It Works
          </a>


          {/* Login */}
          <Link
            to="/login"
            className="
              bg-blue-600
              text-white
              px-5
              py-2
              rounded-lg
              font-semibold
              hover:bg-blue-700
              transition
            "
          >
            Login
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
