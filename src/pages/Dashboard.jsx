import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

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
              className="text-blue-600 font-semibold"
            >
              Dashboard
            </Link>

            <Link
              to="/scholarships"
              className="text-gray-600 hover:text-blue-600 transition"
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

        {/* ================= WELCOME ================= */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-10 text-white shadow-xl">

          {/* Background decorations */}
          <div className="absolute -right-16 -top-16 w-56 h-56 bg-white/10 rounded-full"></div>

          <div className="absolute right-20 bottom-[-80px] w-64 h-64 bg-white/5 rounded-full"></div>

          <div className="relative">

            <p className="text-blue-100 font-medium">
              Welcome back 👋
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Your Scholarship Dashboard
            </h1>

            <p className="mt-4 text-blue-100 max-w-2xl">
              ScholarSense AI has analyzed your profile and found
              scholarship opportunities that may be a strong match for you.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-4">

              <Link
                to="/scholarships"
                className="
                  bg-white
                  text-blue-600
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-blue-50
                  transition
                  text-center
                "
              >
                Explore Scholarships →
              </Link>

              <Link
                to="/profile"
                className="
                  border
                  border-white/40
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-white/10
                  transition
                  text-center
                "
              >
                Update Profile
              </Link>

            </div>

          </div>
        </section>


        {/* ================= STATS ================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          {/* AI Match */}
          <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  AI Match Score
                </p>

                <p className="text-3xl font-bold text-blue-600 mt-2">
                  94%
                </p>
              </div>

              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-xl">
                🤖
              </div>

            </div>

            <p className="text-sm text-green-600 mt-4">
              ↑ Excellent profile match
            </p>

          </div>


          {/* Scholarships */}
          <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Scholarships Found
                </p>

                <p className="text-3xl font-bold text-indigo-600 mt-2">
                  12
                </p>
              </div>

              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-xl">
                🎓
              </div>

            </div>

            <p className="text-sm text-gray-500 mt-4">
              Based on your profile
            </p>

          </div>


          {/* Applications */}
          <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Applications
                </p>

                <p className="text-3xl font-bold text-purple-600 mt-2">
                  3
                </p>
              </div>

              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-xl">
                📝
              </div>

            </div>

            <p className="text-sm text-gray-500 mt-4">
              2 under review
            </p>

          </div>


          {/* Profile */}
          <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Profile Complete
                </p>

                <p className="text-3xl font-bold text-green-600 mt-2">
                  85%
                </p>
              </div>

              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-xl">
                👤
              </div>

            </div>

            <p className="text-sm text-orange-500 mt-4">
              Complete your profile
            </p>

          </div>

        </section>


        {/* ================= CONTENT ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

          {/* ================= TOP SCHOLARSHIPS ================= */}
          <div className="lg:col-span-2">

            <div className="flex items-center justify-between mb-5">

              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Top Scholarship Matches
                </h2>

                <p className="text-gray-500 mt-1">
                  Scholarships recommended by ScholarSense AI
                </p>
              </div>

              <Link
                to="/scholarships"
                className="text-blue-600 font-semibold hover:underline"
              >
                View All
              </Link>

            </div>


            {/* Scholarship 1 */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition">

              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-xl">
                    🎓
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      National Scholarship Program
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Government of India
                    </p>
                  </div>

                </div>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                  94%
                </span>

              </div>

              <p className="text-gray-600 mt-5">
                Financial assistance for eligible students pursuing higher
                education.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-5">

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Award
                  </p>

                  <p className="font-bold text-gray-900 mt-1">
                    ₹50,000
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Deadline
                  </p>

                  <p className="font-bold text-gray-900 mt-1">
                    30 September 2026
                  </p>
                </div>

              </div>

              <Link
                to="/scholarships/1"
                className="
                  block
                  text-center
                  mt-5
                  bg-blue-600
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-blue-700
                  transition
                "
              >
                View Scholarship →
              </Link>

            </div>


            {/* Scholarship 2 */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition mt-5">

              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-xl">
                    🏆
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Merit Scholarship
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Education Foundation
                    </p>
                  </div>

                </div>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                  89%
                </span>

              </div>

              <p className="text-gray-600 mt-5">
                Scholarship support for students with strong academic
                performance.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-5">

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Award
                  </p>

                  <p className="font-bold text-gray-900 mt-1">
                    ₹40,000
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Deadline
                  </p>

                  <p className="font-bold text-gray-900 mt-1">
                    15 October 2026
                  </p>
                </div>

              </div>

              <Link
                to="/scholarships/2"
                className="
                  block
                  text-center
                  mt-5
                  bg-blue-600
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-blue-700
                  transition
                "
              >
                View Scholarship →
              </Link>

            </div>

          </div>


          {/* ================= RIGHT SIDE ================= */}
          <div className="space-y-6">

            {/* AI Assistant */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-lg">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                  🤖
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    ScholarSense AI
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Your scholarship assistant
                  </p>
                </div>

              </div>

              <p className="mt-5 text-blue-100 leading-relaxed">
                I found scholarships that match your profile. Explore them
                and check your eligibility before applying.
              </p>

              <Link
                to="/scholarships"
                className="
                  block
                  text-center
                  mt-5
                  bg-white
                  text-blue-600
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-blue-50
                  transition
                "
              >
                Explore Matches
              </Link>

            </div>


            {/* Profile Completion */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm">

              <div className="flex items-center justify-between">

                <h3 className="font-bold text-gray-900">
                  Profile Completion
                </h3>

                <span className="font-bold text-green-600">
                  85%
                </span>

              </div>

              <div className="mt-4 h-3 bg-gray-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                  style={{ width: "85%" }}
                ></div>

              </div>

              <p className="text-sm text-gray-500 mt-4">
                Complete your profile to improve your scholarship matches.
              </p>

              <Link
                to="/profile"
                className="inline-block mt-4 text-blue-600 font-semibold hover:underline"
              >
                Complete Profile →
              </Link>

            </div>


            {/* Quick Actions */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm">

              <h3 className="font-bold text-gray-900">
                Quick Actions
              </h3>

              <div className="mt-4 space-y-3">

                <Link
                  to="/scholarships"
                  className="
                    flex
                    items-center
                    gap-3
                    p-3
                    rounded-xl
                    bg-blue-50
                    text-blue-700
                    hover:bg-blue-100
                    transition
                  "
                >
                  🎓
                  <span className="font-semibold">
                    Find Scholarships
                  </span>
                </Link>

                <Link
                  to="/profile"
                  className="
                    flex
                    items-center
                    gap-3
                    p-3
                    rounded-xl
                    bg-gray-50
                    text-gray-700
                    hover:bg-gray-100
                    transition
                  "
                >
                  👤
                  <span className="font-semibold">
                    Update Profile
                  </span>
                </Link>

              </div>

            </div>

          </div>

        </section>


        {/* ================= BOTTOM MESSAGE ================= */}
        <section className="mt-8 bg-white border rounded-2xl p-6 shadow-sm">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>

              <h2 className="text-xl font-bold text-gray-900">
                Ready to find your next opportunity? 🚀
              </h2>

              <p className="text-gray-500 mt-1">
                Explore scholarships personalized for your profile.
              </p>

            </div>

            <Link
              to="/scholarships"
              className="
                bg-blue-600
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-blue-700
                transition
                text-center
              "
            >
              Explore Scholarships
            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;

