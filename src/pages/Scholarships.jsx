import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Scholarships() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // ================= LOGOUT =================
  const handleLogout = () => {
    navigate("/login");
  };

  const scholarships = [
    {
      id: 1,
      name: "National Scholarship Program",
      provider: "Government of India",
      amount: "₹50,000",
      deadline: "30 September 2026",
      match: 94,
      category: "Government",
      description:
        "Financial assistance for eligible students pursuing higher education.",
      tags: ["Merit Based", "Income Based"],
      icon: "🎓",
      color: "blue",
    },
    {
      id: 2,
      name: "Merit Scholarship",
      provider: "Education Foundation",
      amount: "₹40,000",
      deadline: "15 October 2026",
      match: 89,
      category: "Merit",
      description:
        "Scholarship support for students with strong academic performance.",
      tags: ["Academic Excellence", "Merit Based"],
      icon: "🏆",
      color: "purple",
    },
    {
      id: 3,
      name: "State Student Scholarship",
      provider: "State Education Department",
      amount: "₹30,000",
      deadline: "25 October 2026",
      match: 86,
      category: "Government",
      description:
        "Support for students belonging to eligible categories and income groups.",
      tags: ["State Scheme", "Income Based"],
      icon: "🏛️",
      color: "green",
    },
    {
      id: 4,
      name: "Future Leaders Scholarship",
      provider: "Future Education Foundation",
      amount: "₹75,000",
      deadline: "10 November 2026",
      match: 82,
      category: "Private",
      description:
        "A scholarship designed to support ambitious students with leadership potential.",
      tags: ["Leadership", "Academic"],
      icon: "🚀",
      color: "orange",
    },
  ];

  const filteredScholarships = scholarships.filter((scholarship) => {
    const matchesSearch =
      scholarship.name.toLowerCase().includes(search.toLowerCase()) ||
      scholarship.provider.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || scholarship.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-white border-b sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-blue-600"
          >
            🎓 ScholarSense AI
          </Link>


          {/* Navigation */}
          <div className="hidden md:flex items-center gap-7">

            <Link
              to="/dashboard"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/scholarships"
              className="text-blue-600 font-semibold"
            >
              Scholarships
            </Link>

            <Link
              to="/profile"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Profile
            </Link>

          </div>


          {/* Student + Logout */}
          <div className="flex items-center gap-4">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-semibold text-gray-800">
                Student
              </p>

              <p className="text-xs text-gray-500">
                ScholarSense Member
              </p>

            </div>


            {/* Avatar */}
            <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-xl">
              👨‍🎓
            </div>


            {/* Logout */}
            <button
              onClick={handleLogout}
              className="
                border
                border-red-200
                text-red-600
                px-4
                py-2
                rounded-lg
                text-sm
                font-semibold
                hover:bg-red-50
                transition
              "
            >
              Logout
            </button>

          </div>

        </div>

      </nav>


      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 md:p-10 text-white shadow-xl">

          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full"></div>

          <div className="absolute right-40 -bottom-32 w-72 h-72 bg-white/5 rounded-full"></div>

          <div className="relative">

            <div className="flex items-center gap-2 text-blue-100 font-medium">

              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>

              ScholarSense AI

            </div>


            <h1 className="text-3xl md:text-5xl font-bold mt-3">
              Scholarships Made For You 🎓
            </h1>


            <p className="mt-4 text-blue-100 max-w-2xl text-lg">
              We analyzed your profile and found scholarship opportunities
              that match your education, academic performance and eligibility.
            </p>


            {/* AI Match */}
            <div className="mt-7 inline-flex items-center gap-4 bg-white/10 border border-white/20 rounded-2xl px-5 py-4">

              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                🤖
              </div>

              <div>

                <p className="text-sm text-blue-100">
                  Your overall AI match
                </p>

                <p className="text-2xl font-bold">
                  94% Excellent Match
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ================= SEARCH ================= */}
        <section className="mt-8 bg-white rounded-2xl border shadow-sm p-5">

          <div className="flex flex-col lg:flex-row gap-4">

            {/* Search */}
            <div className="relative flex-1">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                🔎
              </span>

              <input
                type="text"
                placeholder="Search scholarships or providers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
                  w-full
                  pl-11
                  pr-4
                  py-3
                  bg-gray-50
                  border
                  border-gray-200
                  rounded-xl
                  outline-none
                  focus:bg-white
                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-100
                  transition
                "
              />

            </div>


            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="
                lg:w-52
                px-4
                py-3
                bg-gray-50
                border
                border-gray-200
                rounded-xl
                outline-none
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
              "
            >

              <option value="All">
                All Scholarships
              </option>

              <option value="Government">
                Government
              </option>

              <option value="Merit">
                Merit Based
              </option>

              <option value="Private">
                Private
              </option>

            </select>

          </div>

        </section>


        {/* ================= RESULTS HEADER ================= */}
        <div className="flex items-center justify-between mt-10 mb-5">

          <div>

            <h2 className="text-2xl font-bold text-gray-900">
              Recommended Scholarships
            </h2>

            <p className="text-gray-500 mt-1">
              {filteredScholarships.length} scholarships matched your profile
            </p>

          </div>


          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">

            <span className="w-2 h-2 bg-green-500 rounded-full"></span>

            AI Ranked

          </div>

        </div>


        {/* ================= SCHOLARSHIPS ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {filteredScholarships.map((scholarship) => (

            <div
              key={scholarship.id}
              className="
                group
                bg-white
                rounded-2xl
                border
                border-gray-100
                p-6
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              {/* Header */}
              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div
                    className={`
                      w-14
                      h-14
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      text-2xl
                      ${
                        scholarship.color === "blue"
                          ? "bg-blue-100"
                          : scholarship.color === "purple"
                          ? "bg-purple-100"
                          : scholarship.color === "green"
                          ? "bg-green-100"
                          : "bg-orange-100"
                      }
                    `}
                  >
                    {scholarship.icon}
                  </div>


                  <div>

                    <h3 className="text-lg font-bold text-gray-900">
                      {scholarship.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {scholarship.provider}
                    </p>

                  </div>

                </div>


                {/* Match */}
                <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-bold whitespace-nowrap">
                  {scholarship.match}% Match
                </span>

              </div>


              {/* Description */}
              <p className="text-gray-600 mt-5 leading-relaxed">
                {scholarship.description}
              </p>


              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-5">

                {scholarship.tags.map((tag, index) => (

                  <span
                    key={index}
                    className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    {tag}
                  </span>

                ))}

              </div>


              {/* Information */}
              <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="bg-gray-50 rounded-xl p-4">

                  <p className="text-xs text-gray-500">
                    Scholarship Award
                  </p>

                  <p className="text-lg font-bold text-gray-900 mt-1">
                    {scholarship.amount}
                  </p>

                </div>


                <div className="bg-gray-50 rounded-xl p-4">

                  <p className="text-xs text-gray-500">
                    Application Deadline
                  </p>

                  <p className="text-sm font-bold text-gray-900 mt-2">
                    {scholarship.deadline}
                  </p>

                </div>

              </div>


              {/* AI Match Reason */}
              <div className="mt-5 bg-green-50 border border-green-100 rounded-xl p-4">

                <div className="flex items-center gap-2">

                  <span className="text-green-600">
                    ✓
                  </span>

                  <p className="text-sm font-semibold text-green-800">
                    Strong match for your profile
                  </p>

                </div>

                <p className="text-xs text-green-700 mt-1">
                  Your profile meets several eligibility requirements.
                </p>

              </div>


              {/* Buttons */}
              <div className="flex gap-3 mt-6">

                <Link
                  to={`/scholarships/${scholarship.id}`}
                  className="
                    flex-1
                    border
                    border-blue-600
                    text-blue-600
                    text-center
                    py-3
                    rounded-xl
                    font-semibold
                    hover:bg-blue-50
                    transition
                  "
                >
                  View Details
                </Link>


                <a
                  href="#apply"
                  className="
                    flex-1
                    bg-blue-600
                    text-white
                    text-center
                    py-3
                    rounded-xl
                    font-semibold
                    hover:bg-blue-700
                    transition
                  "
                >
                  Apply Now →
                </a>

              </div>

            </div>

          ))}

        </section>


        {/* ================= NO RESULTS ================= */}
        {filteredScholarships.length === 0 && (

          <div className="bg-white border rounded-2xl p-12 text-center mt-6">

            <div className="text-5xl">
              🔎
            </div>

            <h3 className="text-xl font-bold text-gray-900 mt-4">
              No scholarships found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing your search or filter.
            </p>

          </div>

        )}


        {/* ================= AI TIP ================= */}
        <section className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-6">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              🤖
            </div>

            <div>

              <h3 className="font-bold text-blue-900">
                ScholarSense AI Recommendation
              </h3>

              <p className="text-blue-800 text-sm mt-1 leading-relaxed">
                Complete your profile and keep your academic and financial
                information updated to improve the accuracy of your scholarship
                matches.
              </p>

              <Link
                to="/profile"
                className="inline-block mt-3 text-blue-700 font-semibold text-sm hover:underline"
              >
                Update Profile →
              </Link>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Scholarships;

