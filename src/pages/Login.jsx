import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Forgot password
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  // Page transitions
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  // =========================================================
  // LOGIN
  // =========================================================

  const handleLogin = (e) => {
    e.preventDefault();

    setIsLoggingIn(true);

    setTimeout(() => {
      navigate("/dashboard");
    }, 650);
  };

  // =========================================================
  // CREATE ACCOUNT
  // =========================================================

  const handleCreateAccount = () => {
    setIsCreatingAccount(true);

    setTimeout(() => {
      navigate("/signup");
    }, 650);
  };

  // =========================================================
  // FORGOT PASSWORD
  // =========================================================

  const handleForgotPassword = (e) => {
    e.preventDefault();

    setResetSent(true);
  };

  // =========================================================
  // BACK TO LOGIN
  // =========================================================

  const handleBackToLogin = () => {
    setShowForgotPassword(false);
    setResetSent(false);
    setResetEmail("");
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{
        opacity:
          isLoggingIn || isCreatingAccount ? 0 : 1,

        x: isLoggingIn
          ? "100%"
          : isCreatingAccount
          ? "-100%"
          : 0,
      }}
      transition={{
        duration: 0.65,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="min-h-screen bg-[#f5f7fb] relative overflow-hidden flex items-center justify-center px-4 py-8 sm:px-6"
    >
      {/* ===================================================== */}
      {/* BACKGROUND */}
      {/* ===================================================== */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Top glow */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-200/30 blur-[100px]" />

        {/* Bottom glow */}
        <div className="absolute -bottom-48 -right-40 w-[550px] h-[550px] rounded-full bg-indigo-200/25 blur-[110px]" />

        {/* Professional grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#172554 1px, transparent 1px), linear-gradient(90deg, #172554 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

      </div>

      {/* ===================================================== */}
      {/* MAIN AUTH CONTAINER */}
      {/* ===================================================== */}

      <div className="relative z-10 w-full max-w-[1120px]">

        {/* ================================================= */}
        {/* TOP BRANDING */}
        {/* ================================================= */}

        <div className="flex items-center justify-between mb-5 px-2">

          <Link
            to="/"
            className="flex items-center gap-2.5 group"
          >

            <div className="w-9 h-9 rounded-xl bg-[#0f2747] text-white flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">
              <GraduationCap size={20} />
            </div>

            <div>

              <span className="text-[15px] font-bold text-[#10233f]">
                ScholarSense
              </span>

              <span className="text-[15px] font-medium text-blue-600 ml-1">
                AI
              </span>

            </div>

          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={15} />
            Secure authentication
          </div>

        </div>

        {/* ================================================= */}
        {/* AUTH CARD */}
        {/* ================================================= */}

        <div className="bg-white rounded-[30px] border border-slate-200/80 shadow-[0_30px_90px_rgba(15,35,65,0.10)] overflow-hidden grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">

          {/* ================================================= */}
          {/* LEFT PANEL */}
          {/* ================================================= */}

          <section className="hidden lg:flex relative bg-[#0d213b] text-white p-12 xl:p-14 flex-col overflow-hidden">

            {/* Decorative circles */}

            <div className="absolute top-[-150px] right-[-120px] w-[400px] h-[400px] rounded-full border border-white/[0.07]" />

            <div className="absolute top-[-90px] right-[-60px] w-[280px] h-[280px] rounded-full border border-white/[0.06]" />

            <div className="absolute bottom-[-180px] left-[-120px] w-[430px] h-[430px] rounded-full bg-blue-500/[0.08] blur-3xl" />

            {/* Vertical accent */}

            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-indigo-500 to-blue-700" />

            <div className="relative z-10">

              {/* Logo */}

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center">
                  <GraduationCap size={23} />
                </div>

                <div>

                  <p className="font-bold tracking-tight">

                    ScholarSense

                    <span className="text-blue-400 ml-1">
                      AI
                    </span>

                  </p>

                  <p className="text-[10px] text-slate-400 uppercase tracking-[0.18em] mt-0.5">
                    Scholarship Intelligence
                  </p>

                </div>

              </div>

              {/* Main copy */}

              <div className="mt-24">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/10 text-blue-300 text-xs font-semibold">

                  <Sparkles size={13} />

                  AI-powered discovery

                </div>

                <h1 className="text-[42px] xl:text-[48px] font-bold leading-[1.08] tracking-tight mt-6">

                  Find opportunities

                  <br />

                  <span className="text-blue-400">
                    worth pursuing.
                  </span>

                </h1>

                <p className="text-slate-300 text-[15px] leading-7 max-w-[420px] mt-6">

                  ScholarSense AI helps students discover relevant
                  scholarships based on their academic profile,
                  background and eligibility.

                </p>

              </div>

              {/* Features */}

              <div className="mt-10 space-y-3">

                {[
                  "Personalized scholarship matching",
                  "Verified opportunities",
                  "Smart eligibility insights",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >

                    <CheckCircle2
                      size={17}
                      className="text-blue-400"
                    />

                    {item}

                  </div>

                ))}

              </div>

            </div>

            {/* ================================================= */}
            {/* TRUST / SECURITY CARD */}
            {/* ================================================= */}

            <div className="relative z-10 mt-auto pt-12">

              <div className="rounded-2xl bg-white/[0.06] border border-white/[0.08] p-5">

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-300 shrink-0">

                    <ShieldCheck size={19} />

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-white">
                      Your information matters
                    </p>

                    <p className="text-xs leading-5 text-slate-400 mt-1">
                      Your academic and personal information
                      is handled securely and responsibly.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* ================================================= */}
          {/* RIGHT PANEL */}
          {/* ================================================= */}

          <section className="p-7 sm:p-10 xl:p-14">

            {/* Mobile branding */}

            <div className="lg:hidden mb-8">

              <div className="flex items-center gap-2">

                <div className="w-10 h-10 rounded-xl bg-[#0f2747] text-white flex items-center justify-center">

                  <GraduationCap size={21} />

                </div>

                <div>

                  <p className="font-bold text-[#10233f]">

                    ScholarSense

                    <span className="text-blue-600 ml-1">
                      AI
                    </span>

                  </p>

                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Scholarship Intelligence
                  </p>

                </div>

              </div>

            </div>

            {/* ================================================= */}
            {/* FORGOT PASSWORD */}
            {/* ================================================= */}

            {showForgotPassword ? (

              <motion.div
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >

                {/* Icon */}

                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">

                  <RotateCcw size={24} />

                </div>

                <p className="text-sm font-semibold text-blue-600 mt-7">
                  Account recovery
                </p>

                <h2 className="text-3xl sm:text-[36px] font-bold tracking-tight text-[#10233f] mt-2">
                  Reset your password
                </h2>

                <p className="text-slate-500 text-sm leading-6 mt-3 max-w-md">

                  Enter the email address associated with your
                  account. We'll send instructions to help you
                  regain access.

                </p>

                {/* ================================================= */}
                {/* RESET SUCCESS */}
                {/* ================================================= */}

                {resetSent ? (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="mt-8"
                  >

                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">

                      <div className="flex gap-3">

                        <CheckCircle2
                          size={21}
                          className="text-emerald-600 mt-0.5"
                        />

                        <div>

                          <p className="font-bold text-emerald-800">
                            Reset link sent
                          </p>

                          <p className="text-sm text-emerald-700 leading-6 mt-1">

                            If an account exists for{" "}

                            <strong>
                              {resetEmail}
                            </strong>

                            , we'll send password reset
                            instructions there.

                          </p>

                        </div>

                      </div>

                    </div>

                    <button
                      type="button"
                      onClick={handleBackToLogin}
                      className="w-full mt-5 h-12 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 hover:text-blue-600 transition"
                    >

                      <span className="flex items-center justify-center gap-2">

                        <ArrowLeft size={17} />

                        Back to login

                      </span>

                    </button>

                  </motion.div>

                ) : (

                  /* RESET FORM */

                  <form
                    onSubmit={handleForgotPassword}
                    className="mt-8 space-y-6"
                  >

                    <div>

                      <label className="text-sm font-semibold text-slate-700">
                        Email address
                      </label>

                      <div className="relative mt-2">

                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          type="email"
                          value={resetEmail}
                          onChange={(e) =>
                            setResetEmail(
                              e.target.value
                            )
                          }
                          placeholder="you@example.com"
                          required
                          className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                        />

                      </div>

                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-[#12345b] text-white font-semibold shadow-lg shadow-blue-900/10 hover:bg-blue-700 transition"
                    >
                      Send reset link
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToLogin}
                      className="w-full text-sm font-medium text-slate-500 hover:text-blue-600 transition"
                    >
                      ← Back to login
                    </button>

                  </form>

                )}

              </motion.div>

            ) : (

              /* ================================================= */
              /* NORMAL LOGIN */
              /* ================================================= */

              <motion.div
                initial={{
                  opacity: 0,
                  x: 25,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.45,
                  delay: 0.05,
                }}
              >

                {/* Heading */}

                <div>

                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">

                    <span className="w-6 h-px bg-blue-600" />

                    Welcome back

                  </div>

                  <h2 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#10233f] mt-3">
                    Sign in to continue
                  </h2>

                  <p className="text-slate-500 text-sm leading-6 mt-3">

                    Access your personalized scholarship
                    dashboard and discover opportunities matched
                    to you.

                  </p>

                </div>

                {/* ================================================= */}
                {/* LOGIN FORM */}
                {/* ================================================= */}

                <form
                  onSubmit={handleLogin}
                  className="mt-8 space-y-5"
                >

                  {/* EMAIL */}

                  <div>

                    <label className="text-sm font-semibold text-slate-700">
                      Email address
                    </label>

                    <div className="relative mt-2">

                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                          setEmail(e.target.value)
                        }
                        placeholder="you@example.com"
                        required
                        className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400"
                      />

                    </div>

                  </div>

                  {/* PASSWORD */}

                  <div>

                    <div className="flex items-center justify-between">

                      <label className="text-sm font-semibold text-slate-700">
                        Password
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setShowForgotPassword(true)
                        }
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
                      >
                        Forgot password?
                      </button>

                    </div>

                    <div className="relative mt-2">

                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        value={password}
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        placeholder="Enter your password"
                        required
                        className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
                      >

                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}

                      </button>

                    </div>

                  </div>

                  {/* REMEMBER ME */}

                  <label className="flex items-center gap-2.5 cursor-pointer">

                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />

                    <span className="text-sm text-slate-500">
                      Keep me signed in
                    </span>

                  </label>

                  {/* LOGIN BUTTON */}

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className="group w-full h-12 rounded-xl bg-[#12345b] text-white font-semibold shadow-[0_10px_25px_rgba(18,52,91,0.18)] hover:bg-blue-700 transition-colors"
                  >

                    <span className="flex items-center justify-center gap-2">

                      Sign in to ScholarSense

                      <ArrowRight
                        size={17}
                        className="group-hover:translate-x-1 transition-transform"
                      />

                    </span>

                  </motion.button>

                </form>

                {/* ================================================= */}
                {/* CREATE ACCOUNT */}
                {/* ================================================= */}

                <div className="flex items-center gap-4 my-7">

                  <div className="h-px bg-slate-200 flex-1" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    New here?
                  </span>

                  <div className="h-px bg-slate-200 flex-1" />

                </div>

                <motion.button
                  type="button"
                  onClick={handleCreateAccount}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="group w-full h-12 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700 transition"
                >

                  <span className="flex items-center justify-center gap-2">

                    Create a new account

                    <ArrowLeft
                      size={17}
                      className="group-hover:-translate-x-1 transition-transform"
                    />

                  </span>

                </motion.button>

                {/* ================================================= */}
                {/* SECURITY MESSAGE */}
                {/* ================================================= */}

                <div className="flex items-center justify-center gap-2 mt-7 text-[11px] text-slate-400">

                  <ShieldCheck size={14} />

                  Your information is protected and securely handled.

                </div>

              </motion.div>

            )}

          </section>

        </div>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <p className="text-center text-[11px] text-slate-400 mt-5">

          © {new Date().getFullYear()} ScholarSense AI ·
          Intelligent scholarship discovery

        </p>

      </div>

    </motion.main>
  );
}

export default Login;