import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [agreeTerms, setAgreeTerms] = useState(false);

  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [isGoingBack, setIsGoingBack] = useState(false);

  // Password validation
  const passwordChecks = {
    length: password.length >= 8,
    number: /\d/.test(password),
    uppercase: /[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const strengthScore =
    Object.values(passwordChecks).filter(Boolean).length;

  const getStrengthColor = () => {
    if (strengthScore <= 1) return "bg-red-400";
    if (strengthScore === 2) return "bg-amber-400";
    if (strengthScore === 3) return "bg-blue-400";
    return "bg-emerald-500";
  };

  const getStrengthText = () => {
    if (!password) return "";
    if (strengthScore <= 1) return "Weak";
    if (strengthScore === 2) return "Fair";
    if (strengthScore === 3) return "Good";
    return "Strong";
  };

  // Create account
  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      alert("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setIsCreatingAccount(true);

    // Backend registration will be connected here later.
    setTimeout(() => {
      navigate("/dashboard");
    }, 650);
  };

  // Back to login
  const handleLogin = () => {
    setIsGoingBack(true);

    setTimeout(() => {
      navigate("/login");
    }, 650);
  };

  return (
    <motion.main
      initial={{ opacity: 0, x: "100%" }}
      animate={{
        opacity:
          isCreatingAccount || isGoingBack ? 0 : 1,

        x: isCreatingAccount
          ? "-100%"
          : isGoingBack
          ? "100%"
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
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-200/30 blur-[100px]" />

        {/* Bottom glow */}
        <div className="absolute -bottom-48 -left-40 w-[550px] h-[550px] rounded-full bg-indigo-200/25 blur-[110px]" />

        {/* Grid */}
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
      {/* MAIN CONTAINER */}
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
            Secure registration
          </div>

        </div>

        {/* ================================================= */}
        {/* MAIN CARD */}
        {/* ================================================= */}

        <div className="bg-white rounded-[30px] border border-slate-200/80 shadow-[0_30px_90px_rgba(15,35,65,0.10)] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">

          {/* ================================================= */}
          {/* LEFT FORM PANEL */}
          {/* ================================================= */}

          <section className="p-7 sm:p-10 xl:p-14 order-2 lg:order-1">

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
            {/* FORM CONTENT */}
            {/* ================================================= */}

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.05,
              }}
            >

              {/* Heading */}

              <div>

                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">

                  <span className="w-6 h-px bg-blue-600" />

                  Get started

                </div>

                <h1 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#10233f] mt-3">
                  Create your account
                </h1>

                <p className="text-slate-500 text-sm leading-6 mt-3 max-w-md">
                  Join ScholarSense AI and start discovering
                  scholarship opportunities personalized for you.
                </p>

              </div>

              {/* ================================================= */}
              {/* SIGNUP FORM */}
              {/* ================================================= */}

              <form
                onSubmit={handleSignup}
                className="mt-8 space-y-5"
              >

                {/* FULL NAME */}

                <div>

                  <label className="text-sm font-semibold text-slate-700">
                    Full name
                  </label>

                  <div className="relative mt-2">

                    <UserIcon />

                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(e.target.value)
                      }
                      placeholder="Enter your full name"
                      required
                      className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400"
                    />

                  </div>

                </div>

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

                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>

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
                      placeholder="Create a password"
                      required
                      className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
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

                  {/* Password strength */}

                  {password && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}
                      className="mt-3"
                    >

                      <div className="flex gap-1">

                        {[1, 2, 3, 4].map((level) => (

                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full ${
                              level <= strengthScore
                                ? getStrengthColor()
                                : "bg-slate-200"
                            }`}
                          />

                        ))}

                      </div>

                      <p className="text-[11px] text-slate-400 mt-1.5">

                        Password strength:{" "}

                        <span className="font-semibold text-slate-600">
                          {getStrengthText()}
                        </span>

                      </p>

                    </motion.div>

                  )}

                </div>

                {/* CONFIRM PASSWORD */}

                <div>

                  <label className="text-sm font-semibold text-slate-700">
                    Confirm password
                  </label>

                  <div className="relative mt-2">

                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(
                          e.target.value
                        )
                      }
                      placeholder="Confirm your password"
                      required
                      className={`w-full h-12 pl-11 pr-12 rounded-xl border bg-slate-50/70 text-sm text-slate-800 outline-none transition focus:bg-white focus:ring-4 ${
                        confirmPassword &&
                        confirmPassword !== password
                          ? "border-red-300 focus:border-red-400 focus:ring-red-500/10"
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/10"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                  {/* Password mismatch */}

                  {confirmPassword &&
                    confirmPassword !== password && (
                      <p className="text-xs text-red-500 mt-1.5">
                        Passwords do not match.
                      </p>
                    )}

                  {/* Password match */}

                  {confirmPassword &&
                    confirmPassword === password && (
                      <p className="text-xs text-emerald-600 mt-1.5 flex items-center gap-1">
                        <Check size={13} />
                        Passwords match
                      </p>
                    )}

                </div>

                {/* TERMS */}

                <label className="flex items-start gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) =>
                      setAgreeTerms(e.target.checked)
                    }
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />

                  <span className="text-xs text-slate-500 leading-5">

                    I agree to the{" "}

                    <button
                      type="button"
                      className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                      Terms of Service
                    </button>{" "}

                    and{" "}

                    <button
                      type="button"
                      className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                      Privacy Policy
                    </button>

                    .

                  </span>

                </label>

                {/* CREATE ACCOUNT BUTTON */}

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  className="group w-full h-12 rounded-xl bg-[#12345b] text-white font-semibold shadow-[0_10px_25px_rgba(18,52,91,0.18)] hover:bg-blue-700 transition-colors"
                >

                  <span className="flex items-center justify-center gap-2">

                    Create my account

                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />

                  </span>

                </motion.button>

              </form>

              {/* ================================================= */}
              {/* DIVIDER */}
              {/* ================================================= */}

              <div className="flex items-center gap-4 my-7">

                <div className="h-px bg-slate-200 flex-1" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Already registered?
                </span>

                <div className="h-px bg-slate-200 flex-1" />

              </div>

              {/* ================================================= */}
              {/* BACK TO LOGIN */}
              {/* ================================================= */}

              <motion.button
                type="button"
                onClick={handleLogin}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="group w-full h-12 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700 transition"
              >

                <span className="flex items-center justify-center gap-2">

                  <ArrowLeft
                    size={17}
                    className="group-hover:-translate-x-1 transition-transform"
                  />

                  Back to sign in

                </span>

              </motion.button>

            </motion.div>

          </section>

          {/* ================================================= */}
          {/* RIGHT INFORMATION PANEL */}
          {/* ================================================= */}

          <section className="order-1 lg:order-2 hidden lg:flex relative bg-[#0d213b] text-white p-12 xl:p-14 flex-col overflow-hidden">

            {/* Decorative circles */}

            <div className="absolute -top-36 -right-36 w-[420px] h-[420px] rounded-full border border-white/[0.07]" />

            <div className="absolute top-10 -right-20 w-[260px] h-[260px] rounded-full border border-white/[0.06]" />

            <div className="absolute -bottom-40 -left-32 w-[460px] h-[460px] rounded-full bg-blue-500/[0.08] blur-3xl" />

            {/* Accent */}

            <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-indigo-500 to-blue-700" />

            <div className="relative z-10">

              {/* Logo */}

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center">
                  <GraduationCap size={23} />
                </div>

                <div>

                  <p className="font-bold">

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

              {/* Main content */}

              <div className="mt-24">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/10 text-blue-300 text-xs font-semibold">

                  <Sparkles size={13} />

                  Your journey starts here

                </div>

                <h2 className="text-[42px] xl:text-[48px] font-bold leading-[1.08] tracking-tight mt-6">

                  Turn your
                  <br />

                  <span className="text-blue-400">
                    potential
                  </span>{" "}

                  into opportunity.

                </h2>

                <p className="text-slate-300 text-[15px] leading-7 max-w-[420px] mt-6">

                  Build your profile once and let ScholarSense
                  AI help you discover scholarships that fit
                  your goals and circumstances.

                </p>

              </div>

              {/* Benefits */}

              <div className="mt-10 space-y-4">

                <div className="flex gap-3">

                  <div className="w-9 h-9 rounded-lg bg-white/[0.07] flex items-center justify-center text-blue-400 shrink-0">
                    <Sparkles size={17} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold">
                      Personalized discovery
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Recommendations based on your profile.
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <div className="w-9 h-9 rounded-lg bg-white/[0.07] flex items-center justify-center text-blue-400 shrink-0">
                    <CheckCircle2 size={17} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold">
                      Smarter eligibility
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Understand which opportunities fit you.
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <div className="w-9 h-9 rounded-lg bg-white/[0.07] flex items-center justify-center text-blue-400 shrink-0">
                    <ShieldCheck size={17} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold">
                      Secure profile
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Your information stays protected.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </section>

        </div>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <p className="text-center text-[11px] text-slate-400 mt-5">
          © {new Date().getFullYear()} ScholarSense AI · Intelligent scholarship discovery
        </p>

      </div>

    </motion.main>
  );
}



function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
    >
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export default Signup;