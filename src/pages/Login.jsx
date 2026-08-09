import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Forgot password states
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend authentication will be connected here later.
    navigate("/dashboard");
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    // Backend password reset will be connected here later.
    setResetSent(true);
  };

  const handleBackToLogin = () => {
    setShowForgotPassword(false);
    setResetSent(false);
    setResetEmail("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-6 py-10 relative overflow-hidden">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-40"></div>

      <div className="absolute bottom-10 right-10 w-56 h-56 bg-indigo-200 rounded-full blur-3xl opacity-40"></div>


      {/* ================= MAIN CARD ================= */}

      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">


        {/* ================= LEFT SIDE ================= */}

        <div className="hidden md:flex bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12 flex-col justify-between">

          <div>

            <Link
              to="/"
              className="text-2xl font-bold"
            >
              🎓 ScholarSense AI
            </Link>


            <h2 className="text-4xl font-bold mt-20 leading-tight">
              Your scholarship
              <br />
              journey starts here.
            </h2>


            <p className="mt-6 text-blue-100 leading-relaxed">
              Let AI discover scholarships that match your education,
              category, academic performance and financial background.
            </p>

          </div>


          {/* AI CARD */}

          <div className="bg-white/10 border border-white/20 rounded-2xl p-5">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                🤖
              </div>

              <div>

                <p className="font-semibold">
                  ScholarSense AI
                </p>

                <p className="text-sm text-blue-100">
                  Ready to find your matches
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="p-8 md:p-12">


          {/* Mobile Logo */}

          <Link
            to="/"
            className="md:hidden text-xl font-bold text-blue-600"
          >
            🎓 ScholarSense AI
          </Link>


          {/* ================================================= */}
          {/* FORGOT PASSWORD SCREEN */}
          {/* ================================================= */}

          {showForgotPassword ? (

            <div className="mt-8 md:mt-4">

              {/* Icon */}

              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
                🔐
              </div>


              {/* Heading */}

              <p className="text-blue-600 font-semibold mt-6">
                Account Recovery
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Forgot your password?
              </h1>

              <p className="text-gray-500 mt-3 leading-relaxed">
                Enter the email address associated with your account
                and we'll help you reset your password.
              </p>


              {/* SUCCESS MESSAGE */}

              {resetSent ? (

                <div className="mt-8">

                  <div className="bg-green-50 border border-green-200 rounded-2xl p-6">

                    <div className="flex items-start gap-4">

                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl">
                        ✓
                      </div>

                      <div>

                        <h3 className="font-bold text-green-800">
                          Reset link sent!
                        </h3>

                        <p className="text-sm text-green-700 mt-1">
                          If an account exists for{" "}
                          <strong>{resetEmail}</strong>,
                          a password reset link will be sent there.
                        </p>

                      </div>

                    </div>

                  </div>


                  <button
                    type="button"
                    onClick={handleBackToLogin}
                    className="w-full mt-6 border border-gray-300 text-gray-700 py-3.5 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-600 transition"
                  >
                    ← Back to Login
                  </button>

                </div>

              ) : (

                /* RESET FORM */

                <form
                  onSubmit={handleForgotPassword}
                  className="mt-8 space-y-6"
                >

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
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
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
                          focus:border-blue-500
                          focus:ring-4
                          focus:ring-blue-100
                        "
                      />

                    </div>

                  </div>


                  {/* Send Button */}

                  <button
                    type="submit"
                    className="
                      w-full
                      bg-gradient-to-r
                      from-blue-600
                      to-indigo-600
                      text-white
                      py-3.5
                      rounded-xl
                      font-semibold
                      shadow-lg
                      shadow-blue-200
                      hover:shadow-xl
                      hover:-translate-y-0.5
                      transition-all
                      duration-300
                    "
                  >
                    Send Reset Link →
                  </button>


                  {/* Back */}

                  <button
                    type="button"
                    onClick={handleBackToLogin}
                    className="w-full text-gray-500 hover:text-blue-600 font-medium transition"
                  >
                    ← Back to Login
                  </button>

                </form>

              )}

            </div>

          ) : (

            /* ================================================= */
            /* NORMAL LOGIN SCREEN */
            /* ================================================= */

            <>

              {/* Heading */}

              <div className="mt-6 md:mt-0">

                <p className="text-blue-600 font-semibold">
                  Welcome back 👋
                </p>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                  Login to your account
                </h1>

                <p className="text-gray-500 mt-3">
                  Continue your scholarship journey with ScholarSense AI.
                </p>

              </div>


              {/* Login Form */}

              <form
                onSubmit={handleLogin}
                className="mt-8 space-y-5"
              >

                {/* EMAIL */}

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
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                      "
                    />

                  </div>

                </div>


                {/* PASSWORD */}

                <div>

                  <div className="flex justify-between items-center">

                    <label className="text-sm font-semibold text-gray-700">
                      Password
                    </label>


                    {/* FORGOT PASSWORD BUTTON */}

                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Forgot password?
                    </button>

                  </div>


                  <div className="relative mt-2">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      🔒
                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                      "
                    />


                    {/* SHOW PASSWORD */}

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>

                  </div>

                </div>


                {/* REMEMBER ME */}

                <div className="flex items-center gap-2">

                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600"
                  />

                  <span className="text-sm text-gray-600">
                    Remember me
                  </span>

                </div>


                {/* LOGIN BUTTON */}

                <button
                  type="submit"
                  className="
                    w-full
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-600
                    text-white
                    py-3.5
                    rounded-xl
                    font-semibold
                    shadow-lg
                    shadow-blue-200
                    hover:shadow-xl
                    hover:-translate-y-0.5
                    active:translate-y-0
                    transition-all
                    duration-300
                  "
                >
                  Login to ScholarSense →
                </button>

              </form>


              {/* SIGNUP */}

              <div className="text-center mt-8">

                <p className="text-gray-500">

                  Don't have an account?

                  {" "}

                  <Link
                    to="/signup"
                    className="text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Create Account
                  </Link>

                </p>

              </div>

            </>

          )}

        </div>

      </div>

    </div>
  );
}

export default Login;

