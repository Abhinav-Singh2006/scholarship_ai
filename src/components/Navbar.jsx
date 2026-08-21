import { Link } from "react-router-dom";

function Navbar() {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="h-20 flex items-center justify-between">

          {/* ================= LOGO ================= */}

          <button
            onClick={goToTop}
            className="flex items-center gap-3 group"
          >

            {/* Logo Icon */}
            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-gradient-to-br
                from-blue-600
                to-indigo-600
                text-white
                flex
                items-center
                justify-center
                text-xl
                shadow-lg
                shadow-blue-200
                group-hover:scale-105
                transition-all
                duration-300
              "
            >
              🎓
            </div>

            {/* Logo Text */}
            <div className="text-left">

              <p className="text-lg sm:text-xl font-bold text-slate-900 leading-none">
                ScholarSense
                <span className="text-blue-600 ml-1">
                  AI
                </span>
              </p>

              <p className="hidden sm:block text-[9px] uppercase tracking-[0.18em] text-slate-400 mt-1.5">
                Scholarship Intelligence
              </p>

            </div>

          </button>


          {/* ================= NAVIGATION ================= */}

          <div className="flex items-center gap-2 sm:gap-4">

            {/* Home */}

            <button
              onClick={goToTop}
              className="
                hidden
                sm:inline-flex
                items-center
                px-4
                py-2.5
                rounded-xl
                text-sm
                font-semibold
                text-slate-600
                hover:text-blue-600
                hover:bg-blue-50
                transition-all
                duration-200
              "
            >
              Home
            </button>


            {/* How It Works */}

            <a
              href="#how-it-works"
              className="
                hidden
                sm:inline-flex
                items-center
                px-4
                py-2.5
                rounded-xl
                text-sm
                font-semibold
                text-slate-600
                hover:text-blue-600
                hover:bg-blue-50
                transition-all
                duration-200
              "
            >
              How It Works
            </a>


            {/* Login */}

            <Link
              to="/login"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                bg-[#102f54]
                text-white
                px-5
                sm:px-6
                py-2.5
                rounded-xl
                font-semibold
                text-sm
                shadow-lg
                shadow-slate-200
                hover:bg-blue-600
                hover:-translate-y-0.5
                transition-all
                duration-300
              "
            >
              Login

              <span className="text-base">
                →
              </span>
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;