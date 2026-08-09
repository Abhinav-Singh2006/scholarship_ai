import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-[calc(100vh-80px)] flex items-center overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-20 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT SIDE ================= */}
          <div className="hero-left">

            {/* Small Badge */}
            <div className="hero-badge inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">

              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>

              AI-Powered Scholarship Platform

            </div>


            {/* Main Heading */}
            <h1 className="hero-title mt-6 text-5xl md:text-6xl font-bold text-gray-900 leading-tight">

              Find Scholarships

              <br />

              <span className="text-blue-600">
                Made For You.
              </span>

            </h1>


            {/* Description */}
            <p className="hero-description mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">

              ScholarSense AI analyzes your academic profile,
              financial background, and eligibility criteria to
              help you discover scholarships that match you.

            </p>


            {/* Buttons */}
            <div className="hero-buttons mt-8 flex flex-col sm:flex-row gap-4">

              {/* CHECK ELIGIBILITY → LOGIN */}
              <Link
                to="/login"
                className="
                  bg-blue-600
                  text-white
                  px-7
                  py-3.5
                  rounded-lg
                  font-semibold
                  text-center
                  shadow-lg
                  shadow-blue-200
                  hover:bg-blue-700
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              >
                Check My Eligibility →
              </Link>


              {/* HOW IT WORKS */}
              <a
                href="#how-it-works"
                className="
                  border
                  border-gray-300
                  bg-white
                  text-gray-700
                  px-7
                  py-3.5
                  rounded-lg
                  font-semibold
                  text-center
                  hover:border-blue-500
                  hover:text-blue-600
                  transition-all
                  duration-300
                "
              >
                See How It Works
              </a>

            </div>


            {/* Trust Points */}
            <div className="hero-trust mt-8 flex flex-wrap gap-6 text-sm text-gray-500">

              <span>
                ✓ Personalized Matches
              </span>

              <span>
                ✓ Eligibility Checking
              </span>

              <span>
                ✓ Scholarship Discovery
              </span>

            </div>

          </div>


          {/* ================= RIGHT SIDE ================= */}
          <div className="relative flex justify-center lg:justify-end">

            {/* Main AI Panel */}
            <div className="ai-panel relative w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-blue-100 border border-blue-100 p-6 z-10">

              {/* Header */}
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    ScholarSense AI
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">
                    Scholarship Match
                  </h3>

                </div>


                <div className="
                  w-11
                  h-11
                  rounded-xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                  text-xl
                ">
                  🎓
                </div>

              </div>


              {/* AI Match */}
              <div className="mt-6 bg-blue-50 rounded-2xl p-5">

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-sm text-gray-500">
                      Your AI Match
                    </p>

                    <p className="text-4xl font-bold text-blue-600 mt-1">
                      94%
                    </p>

                  </div>


                  <div className="
                    w-20
                    h-20
                    rounded-full
                    border-[7px]
                    border-blue-500
                    border-r-blue-100
                    flex
                    items-center
                    justify-center
                  ">

                    <span className="text-sm font-bold text-blue-600">
                      Strong
                    </span>

                  </div>

                </div>

              </div>


              {/* Top Matches */}
              <div className="mt-6">

                <div className="flex justify-between items-center">

                  <h4 className="font-bold text-gray-900">
                    Top Matches
                  </h4>

                  <span className="text-sm text-blue-600">
                    12 found
                  </span>

                </div>


                {/* Scholarship 1 */}
                <div className="
                  mt-4
                  flex
                  items-center
                  justify-between
                  bg-gray-50
                  rounded-xl
                  p-4
                ">

                  <div className="flex items-center gap-3">

                    <div className="
                      w-10
                      h-10
                      bg-blue-100
                      rounded-lg
                      flex
                      items-center
                      justify-center
                    ">
                      🎓
                    </div>

                    <div>

                      <p className="font-semibold text-gray-800">
                        National Scholarship
                      </p>

                      <p className="text-xs text-gray-500">
                        Government of India
                      </p>

                    </div>

                  </div>


                  <span className="
                    bg-green-100
                    text-green-700
                    px-2.5
                    py-1
                    rounded-full
                    text-xs
                    font-bold
                  ">
                    94%
                  </span>

                </div>


                {/* Scholarship 2 */}
                <div className="
                  mt-3
                  flex
                  items-center
                  justify-between
                  bg-gray-50
                  rounded-xl
                  p-4
                ">

                  <div className="flex items-center gap-3">

                    <div className="
                      w-10
                      h-10
                      bg-purple-100
                      rounded-lg
                      flex
                      items-center
                      justify-center
                    ">
                      🏆
                    </div>

                    <div>

                      <p className="font-semibold text-gray-800">
                        Merit Scholarship
                      </p>

                      <p className="text-xs text-gray-500">
                        Education Foundation
                      </p>

                    </div>

                  </div>


                  <span className="
                    bg-green-100
                    text-green-700
                    px-2.5
                    py-1
                    rounded-full
                    text-xs
                    font-bold
                  ">
                    89%
                  </span>

                </div>

              </div>


              {/* AI Status */}
              <div className="
                mt-5
                flex
                items-center
                gap-3
                bg-green-50
                border
                border-green-100
                rounded-xl
                p-4
              ">

                <div className="
                  w-9
                  h-9
                  bg-green-100
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-green-600
                ">
                  ✓
                </div>

                <div>

                  <p className="font-semibold text-green-800">
                    Eligibility checked
                  </p>

                  <p className="text-xs text-green-600">
                    Your profile has been analyzed by AI
                  </p>

                </div>

              </div>

            </div>


            {/* ================= TOP FLOATING CARD ================= */}
            <div className="
              floating-top
              absolute
              -top-7
              -right-2
              md:-right-8
              bg-white
              shadow-xl
              rounded-xl
              px-4
              py-3
              border
              border-gray-100
              z-20
            ">

              <div className="flex items-center gap-3">

                <div className="
                  w-9
                  h-9
                  bg-green-100
                  rounded-lg
                  flex
                  items-center
                  justify-center
                ">
                  ✓
                </div>

                <div>

                  <p className="text-xs text-gray-500">
                    Eligibility
                  </p>

                  <p className="font-bold text-green-600">
                    Eligible
                  </p>

                </div>

              </div>

            </div>


            {/* ================= BOTTOM FLOATING CARD ================= */}
            <div className="
              floating-bottom
              absolute
              -bottom-7
              -left-2
              md:-left-10
              bg-white
              shadow-xl
              rounded-xl
              px-4
              py-3
              border
              border-gray-100
              z-20
            ">

              <div className="flex items-center gap-3">

                <div className="
                  w-9
                  h-9
                  bg-blue-100
                  rounded-lg
                  flex
                  items-center
                  justify-center
                ">
                  🔎
                </div>

                <div>

                  <p className="text-xs text-gray-500">
                    Scholarships Found
                  </p>

                  <p className="font-bold text-blue-600">
                    12 Matches
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= ANIMATION CSS ================= */}
      <style>
        {`

          .hero-badge {
            opacity: 0;
            animation: slideFromLeft 0.7s ease-out forwards;
          }

          .hero-title {
            opacity: 0;
            animation: slideFromLeft 0.8s ease-out 0.2s forwards;
          }

          .hero-description {
            opacity: 0;
            animation: slideFromLeft 0.8s ease-out 0.4s forwards;
          }

          .hero-buttons {
            opacity: 0;
            animation: slideFromBottom 0.7s ease-out 0.6s forwards;
          }

          .hero-trust {
            opacity: 0;
            animation: fadeIn 0.8s ease-out 0.9s forwards;
          }

          .ai-panel {
            opacity: 0;
            animation: dropFromTop 1s cubic-bezier(0.22, 1, 0.36, 1) 0.7s forwards;
          }

          .floating-top {
            opacity: 0;
            animation:
              appear 0.6s ease-out 1.4s forwards,
              float 3s ease-in-out 2s infinite;
          }

          .floating-bottom {
            opacity: 0;
            animation:
              appear 0.6s ease-out 1.6s forwards,
              float 3s ease-in-out 2.2s infinite;
          }

          @keyframes slideFromLeft {

            0% {
              opacity: 0;
              transform: translateX(-100px);
            }

            100% {
              opacity: 1;
              transform: translateX(0);
            }

          }

          @keyframes slideFromBottom {

            0% {
              opacity: 0;
              transform: translateY(30px);
            }

            100% {
              opacity: 1;
              transform: translateY(0);
            }

          }

          @keyframes dropFromTop {

            0% {
              opacity: 0;
              transform: translateY(-120px) scale(0.95);
            }

            70% {
              opacity: 1;
              transform: translateY(10px) scale(1.01);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }

          }

          @keyframes fadeIn {

            0% {
              opacity: 0;
            }

            100% {
              opacity: 1;
            }

          }

          @keyframes appear {

            0% {
              opacity: 0;
              transform: scale(0.8);
            }

            100% {
              opacity: 1;
              transform: scale(1);
            }

          }

          @keyframes float {

            0%,
            100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-9px);
            }

          }

          @media (max-width: 768px) {

            .floating-top {
              right: 0;
            }

            .floating-bottom {
              left: 0;
            }

          }

        `}
      </style>

    </section>
  );
}

export default Hero;

