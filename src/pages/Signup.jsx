import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    // Backend account creation will be connected here later.
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 flex items-center justify-center px-6 py-12 relative overflow-hidden">

      {/* Background decorations */}
      <div className="absolute top-10 right-10 w-48 h-48 bg-indigo-200 rounded-full blur-3xl opacity-40"></div>

      <div className="absolute bottom-10 left-10 w-56 h-56 bg-blue-200 rounded-full blur-3xl opacity-40"></div>


      {/* Main Card */}
      <div className="relative w-full max-w-5xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden md:flex bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-12 flex-col justify-between">

          <div>

            <Link
              to="/"
              className="text-2xl font-bold"
            >
              🎓 ScholarSense AI
            </Link>


            <h2 className="text-4xl font-bold mt-20 leading-tight">
              Discover opportunities
              <br />
              made for you.
            </h2>


            <p className="mt-6 text-indigo-100 leading-relaxed">
              Create your account and let ScholarSense AI help you
              discover scholarships based on your unique profile.
            </p>

          </div>


          {/* Benefits */}
          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center">
                ✓
              </div>

              <p className="text-sm">
                Personalized scholarship matches
              </p>
            </div>


            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center">
                🤖
              </div>

              <p className="text-sm">
                AI-powered eligibility checking
              </p>
            </div>


            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center">
                🎓
              </div>

              <p className="text-sm">
                One place for scholarship discovery
              </p>
            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="p-8 md:p-12">

          {/* Mobile Logo */}
          <Link
            to="/"
            className="md:hidden text-xl font-bold text-blue-600"
          >
            🎓 ScholarSense AI
          </Link>


          <div className="mt-6 md:mt-0">

            <p className="text-indigo-600 font-semibold">
              Start your journey 🚀
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Create your account
            </h1>

            <p className="text-gray-500 mt-3">
              Join ScholarSense AI and find scholarships made for you.
            </p>

          </div>


          {/* Form */}
          <form
            onSubmit={handleSignup}
            className="mt-8 space-y-5"
          >

            {/* Name */}
            <div>

              <label className="block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <div className="relative mt-2">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  👤
                </span>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3.5
                    border
                    border-gray-200
                    rounded-xl
                    bg-gray-50
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-100
                  "
                />

              </div>

            </div>


            {/* Email */}
            <div>

              <label className="block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="relative mt-2">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  ✉️
                </span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3.5
                    border
                    border-gray-200
                    rounded-xl
                    bg-gray-50
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-100
                  "
                />

              </div>

            </div>


            {/* Password */}
            <div>

              <label className="block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative mt-2">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  className="
                    w-full
                    pl-11
                    pr-12
                    py-3.5
                    border
                    border-gray-200
                    rounded-xl
                    bg-gray-50
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-100
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>


            {/* Terms */}
            <div className="flex items-start gap-2">

              <input
                type="checkbox"
                required
                className="w-4 h-4 mt-1 accent-indigo-600"
              />

              <p className="text-sm text-gray-500">
                I agree to the terms and conditions of ScholarSense AI.
              </p>

            </div>


            {/* Create Account */}
            <button
              type="submit"
              className="
                w-full
                bg-gradient-to-r
                from-indigo-600
                to-blue-600
                text-white
                py-3.5
                rounded-xl
                font-semibold
                shadow-lg
                shadow-indigo-200
                hover:shadow-xl
                hover:-translate-y-0.5
                active:translate-y-0
                transition-all
                duration-300
              "
            >
              Create Account →
            </button>

          </form>


          {/* Login */}
          <div className="text-center mt-8">

            <p className="text-gray-500">
              Already have an account?
              {" "}

              <Link
                to="/login"
                className="text-indigo-600 font-semibold hover:text-indigo-700"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;

