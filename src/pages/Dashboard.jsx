import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const stats = [
    {
      label: "AI Match Score",
      value: "94%",
      description: "Excellent profile match",
      color: "blue",
      symbol: "✦",
    },
    {
      label: "Scholarships Found",
      value: "12",
      description: "Based on your profile",
      color: "indigo",
      symbol: "🎓",
    },
    {
      label: "Applications",
      value: "3",
      description: "2 currently under review",
      color: "violet",
      symbol: "✓",
    },
    {
      label: "Profile Complete",
      value: "85%",
      description: "Complete your profile",
      color: "emerald",
      symbol: "◐",
    },
  ];

  const scholarships = [
    {
      id: 1,
      title: "National Scholarship Program",
      organization: "Government of India",
      description:
        "Financial assistance for eligible students pursuing higher education.",
      award: "₹50,000",
      deadline: "30 September 2026",
      match: "94%",
      tag: "Government",
      accent: "blue",
    },
    {
      id: 2,
      title: "Merit Scholarship",
      organization: "Education Foundation",
      description:
        "Scholarship support for students with strong academic performance.",
      award: "₹40,000",
      deadline: "15 October 2026",
      match: "89%",
      tag: "Merit Based",
      accent: "indigo",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800 relative overflow-hidden">

      {/* ===================================================== */}
      {/* BACKGROUND */}
      {/* ===================================================== */}

      <div className="fixed inset-0 pointer-events-none overflow-hidden">

        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-blue-200/20 blur-[120px]" />

        <div className="absolute top-[40%] -left-48 w-[450px] h-[450px] rounded-full bg-indigo-200/15 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#172554 1px, transparent 1px), linear-gradient(90deg, #172554 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

      </div>

      {/* ===================================================== */}
      {/* NAVBAR */}
      {/* ===================================================== */}

      <nav className="relative z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 sticky top-0">

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">

          {/* BRAND */}

          <Link
            to="/"
            className="flex items-center gap-3 group"
          >

            <div className="w-10 h-10 rounded-xl bg-[#102b4c] text-white flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">
              <span className="text-lg">
                🎓
              </span>
            </div>

            <div>

              <p className="font-bold tracking-tight text-[#10233f] leading-none">
                ScholarSense
                <span className="text-blue-600 ml-1">
                  AI
                </span>
              </p>

              <p className="text-[9px] uppercase tracking-[0.18em] text-slate-400 mt-1">
                Scholarship Intelligence
              </p>

            </div>

          </Link>

          {/* NAVIGATION */}

          <div className="hidden md:flex items-center gap-1">

            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold"
            >
              Dashboard
            </Link>

            <Link
              to="/scholarships"
              className="px-4 py-2 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-slate-50 text-sm font-medium transition"
            >
              Scholarships
            </Link>

            <Link
              to="/profile"
              className="px-4 py-2 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-slate-50 text-sm font-medium transition"
            >
              Profile
            </Link>

          </div>

          {/* USER */}

          <div className="flex items-center gap-3">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-semibold text-slate-800">
                Student
              </p>

              <p className="text-[11px] text-slate-400">
                ScholarSense Member
              </p>

            </div>

            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              <span className="text-lg">
                👨‍🎓
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="hidden sm:block px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition"
            >
              Logout
            </button>

          </div>

        </div>

      </nav>

      {/* ===================================================== */}
      {/* MAIN */}
      {/* ===================================================== */}

      <main className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-8 lg:py-10">

        {/* ================================================= */}
        {/* WELCOME HEADER */}
        {/* ================================================= */}

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[26px] bg-[#102b4c] text-white shadow-[0_20px_60px_rgba(15,35,65,0.14)]"
        >

          {/* Decorations */}

          <div className="absolute -right-20 -top-28 w-[340px] h-[340px] rounded-full border border-white/[0.07]" />

          <div className="absolute -right-8 -top-16 w-[230px] h-[230px] rounded-full border border-white/[0.06]" />

          <div className="absolute -bottom-28 left-[35%] w-[320px] h-[320px] rounded-full bg-blue-500/[0.07] blur-3xl" />

          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-indigo-400 to-blue-600" />

          <div className="relative p-7 sm:p-9 lg:p-11">

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-400/10 border border-blue-300/10 text-blue-200 text-xs font-semibold">

                <span className="text-blue-300">
                  ✦
                </span>

                AI-powered scholarship intelligence

              </div>

              <p className="text-slate-300 text-sm font-medium mt-6">
                Welcome back
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mt-1">
                Your Scholarship Dashboard
              </h1>

              <p className="text-slate-300 text-sm sm:text-[15px] leading-7 max-w-2xl mt-4">
                ScholarSense AI has analyzed your profile and identified
                scholarship opportunities that may be a strong match for
                your academic journey.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-7">

                <Link
                  to="/scholarships"
                  className="inline-flex items-center justify-center px-6 h-11 rounded-xl bg-white text-[#12345b] text-sm font-semibold hover:bg-blue-50 transition"
                >
                  Explore Scholarships
                  <span className="ml-2">
                    →
                  </span>
                </Link>

                <Link
                  to="/profile"
                  className="inline-flex items-center justify-center px-6 h-11 rounded-xl border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition"
                >
                  Update Profile
                </Link>

              </div>

            </div>

          </div>

        </motion.section>

        {/* ================================================= */}
        {/* STATISTICS */}
        {/* ================================================= */}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">

          {stats.map((stat, index) => (

            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -3,
              }}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-[0_8px_30px_rgba(15,35,65,0.04)] hover:shadow-[0_14px_35px_rgba(15,35,65,0.08)] transition-shadow"
            >

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                    {stat.label}
                  </p>

                  <p className="text-[30px] font-bold text-[#10233f] mt-2">
                    {stat.value}
                  </p>

                </div>

                <div
                  className={`
                    w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold
                    ${
                      stat.color === "blue"
                        ? "bg-blue-50 text-blue-600"
                        : ""
                    }
                    ${
                      stat.color === "indigo"
                        ? "bg-indigo-50 text-indigo-600"
                        : ""
                    }
                    ${
                      stat.color === "violet"
                        ? "bg-violet-50 text-violet-600"
                        : ""
                    }
                    ${
                      stat.color === "emerald"
                        ? "bg-emerald-50 text-emerald-600"
                        : ""
                    }
                  `}
                >
                  {stat.symbol}
                </div>

              </div>

              <p
                className={`
                  text-xs mt-3
                  ${
                    stat.color === "emerald"
                      ? "text-orange-500"
                      : stat.color === "blue"
                      ? "text-emerald-600"
                      : "text-slate-400"
                  }
                `}
              >
                {stat.description}
              </p>

            </motion.div>

          ))}

        </section>

        {/* ================================================= */}
        {/* MAIN CONTENT */}
        {/* ================================================= */}

        <section className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.85fr] gap-7 mt-8">

          {/* ================================================= */}
          {/* SCHOLARSHIPS */}
          {/* ================================================= */}

          <div>

            <div className="flex items-end justify-between mb-5">

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
                  Personalized for you
                </p>

                <h2 className="text-2xl font-bold text-[#10233f] mt-1">
                  Top Scholarship Matches
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Opportunities selected using your profile.
                </p>

              </div>

              <Link
                to="/scholarships"
                className="hidden sm:block text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View all →
              </Link>

            </div>

            <div className="space-y-4">

              {scholarships.map((scholarship, index) => (

                <motion.div
                  key={scholarship.id}
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + index * 0.1,
                  }}
                  whileHover={{
                    y: -3,
                  }}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-[0_8px_30px_rgba(15,35,65,0.04)] hover:shadow-[0_16px_40px_rgba(15,35,65,0.08)] transition-shadow"
                >

                  {/* Header */}

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-start gap-4">

                      <div
                        className={`
                          w-12 h-12 rounded-xl flex items-center justify-center shrink-0
                          ${
                            scholarship.accent === "blue"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-indigo-50 text-indigo-600"
                          }
                        `}
                      >
                        <span className="text-lg">
                          🎓
                        </span>
                      </div>

                      <div>

                        <div className="flex flex-wrap items-center gap-2">

                          <h3 className="font-bold text-[#10233f]">
                            {scholarship.title}
                          </h3>

                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-semibold">
                            {scholarship.tag}
                          </span>

                        </div>

                        <p className="text-xs text-slate-400 mt-1">
                          {scholarship.organization}
                        </p>

                      </div>

                    </div>

                    <div className="shrink-0 text-center">

                      <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">

                        <span className="text-sm font-bold text-emerald-600">
                          {scholarship.match}
                        </span>

                      </div>

                      <p className="text-[9px] text-slate-400 mt-1">
                        MATCH
                      </p>

                    </div>

                  </div>

                  {/* Description */}

                  <p className="text-sm text-slate-500 leading-6 mt-5">
                    {scholarship.description}
                  </p>

                  {/* Details */}

                  <div className="grid grid-cols-2 gap-3 mt-5">

                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">

                      <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                        Award
                      </p>

                      <p className="text-sm font-bold text-[#10233f] mt-1">
                        {scholarship.award}
                      </p>

                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">

                      <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                        Deadline
                      </p>

                      <p className="text-sm font-bold text-[#10233f] mt-1">
                        {scholarship.deadline}
                      </p>

                    </div>

                  </div>

                  {/* Button */}

                  <Link
                    to={`/scholarships/${scholarship.id}`}
                    className="group flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-[#12345b] text-white text-sm font-semibold mt-5 hover:bg-blue-700 transition"
                  >

                    View Scholarship

                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>

                  </Link>

                </motion.div>

              ))}

            </div>

          </div>

          {/* ================================================= */}
          {/* RIGHT COLUMN */}
          {/* ================================================= */}

          <div className="space-y-5">

            {/* AI ASSISTANT */}

            <motion.div
              initial={{
                opacity: 0,
                x: 18,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.2,
              }}
              className="relative overflow-hidden rounded-2xl bg-[#102b4c] text-white p-6 shadow-[0_16px_45px_rgba(15,35,65,0.12)]"
            >

              <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full border border-white/[0.08]" />

              <div className="absolute -bottom-20 -left-10 w-36 h-36 rounded-full bg-blue-500/10 blur-2xl" />

              <div className="relative">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">

                    <span className="text-xl text-blue-300">
                      ✦
                    </span>

                  </div>

                  <div>

                    <h3 className="font-bold">
                      ScholarSense AI
                    </h3>

                    <p className="text-xs text-slate-400 mt-0.5">
                      Your scholarship assistant
                    </p>

                  </div>

                </div>

                <p className="text-sm text-slate-300 leading-6 mt-5">

                  I found opportunities that align with your
                  academic profile. Review your matches and check
                  eligibility before applying.

                </p>

                <Link
                  to="/scholarships"
                  className="block text-center h-11 leading-[44px] rounded-xl bg-white text-[#12345b] text-sm font-semibold mt-5 hover:bg-blue-50 transition"
                >
                  Explore matches
                </Link>

              </div>

            </motion.div>

            {/* ================================================= */}
            {/* PROFILE COMPLETION */}
            {/* ================================================= */}

            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,35,65,0.04)]">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs uppercase tracking-[0.1em] font-semibold text-slate-400">
                    Your profile
                  </p>

                  <h3 className="font-bold text-[#10233f] mt-1">
                    Profile Completion
                  </h3>

                </div>

                <span className="text-lg font-bold text-emerald-600">
                  85%
                </span>

              </div>

              <div className="mt-5 h-2.5 bg-slate-100 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  transition={{
                    duration: 1,
                    delay: 0.4,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500"
                />

              </div>

              <p className="text-xs text-slate-500 leading-5 mt-4">
                Complete your profile to improve the accuracy of
                your scholarship recommendations.
              </p>

              <Link
                to="/profile"
                className="inline-block text-sm font-semibold text-blue-600 hover:text-blue-700 mt-4"
              >
                Complete profile →
              </Link>

            </div>

            {/* ================================================= */}
            {/* QUICK ACTIONS */}
            {/* ================================================= */}

            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,35,65,0.04)]">

              <p className="text-xs uppercase tracking-[0.1em] font-semibold text-slate-400">
                Shortcuts
              </p>

              <h3 className="font-bold text-[#10233f] mt-1">
                Quick Actions
              </h3>

              <div className="mt-4 space-y-2">

                <Link
                  to="/scholarships"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-blue-700 hover:bg-blue-100 transition"
                >

                  <div className="flex items-center gap-3">

                    <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-sm">
                      🎓
                    </span>

                    <span className="text-sm font-semibold">
                      Find Scholarships
                    </span>

                  </div>

                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>

                </Link>

                <Link
                  to="/profile"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 hover:bg-slate-100 transition"
                >

                  <div className="flex items-center gap-3">

                    <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-sm">
                      👤
                    </span>

                    <span className="text-sm font-semibold">
                      Update Profile
                    </span>

                  </div>

                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>

                </Link>

              </div>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* BOTTOM CTA */}
        {/* ================================================= */}

        <motion.section
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.35,
          }}
          className="mt-7 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,35,65,0.04)]"
        >

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <p className="text-xs uppercase tracking-[0.12em] font-semibold text-blue-600">
                Keep exploring
              </p>

              <h2 className="text-xl sm:text-2xl font-bold text-[#10233f] mt-1">
                Find your next opportunity.
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Explore scholarships personalized to your profile.
              </p>

            </div>

            <Link
              to="/scholarships"
              className="shrink-0 inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#12345b] text-white text-sm font-semibold hover:bg-blue-700 transition"
            >
              Explore Scholarships
              <span className="ml-2">
                →
              </span>
            </Link>

          </div>

        </motion.section>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <footer className="text-center py-7">

          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} ScholarSense AI ·
            Intelligent scholarship discovery
          </p>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;