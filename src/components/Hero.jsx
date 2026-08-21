import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40">

      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />

      <div className="absolute -bottom-40 -left-32 w-[28rem] h-[28rem] bg-indigo-100/40 rounded-full blur-3xl" />

      <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-blue-300 rounded-full opacity-60" />
      <div className="absolute top-1/4 left-[8%] w-2 h-2 bg-indigo-300 rounded-full opacity-60" />


      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* =====================================================
              LEFT SIDE
          ===================================================== */}

          <div className="hero-left">

            {/* Badge */}

            <div
              className="
                hero-badge
                inline-flex
                items-center
                gap-2.5
                px-4
                py-2
                rounded-full
                bg-white
                border
                border-blue-100
                text-blue-700
                text-xs
                sm:text-sm
                font-semibold
                shadow-sm
              "
            >

              <span className="relative flex h-2.5 w-2.5">

                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />

                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />

              </span>

              AI-Powered Scholarship Platform

            </div>


            {/* Heading */}

            <h1
              className="
                hero-title
                mt-6
                text-4xl
                sm:text-5xl
                lg:text-6xl
                xl:text-7xl
                font-bold
                text-[#102f54]
                leading-[1.05]
                tracking-tight
              "
            >

              Find Scholarships

              <br />

              <span className="relative inline-block text-blue-600 mt-2">

                Made For You.

                <span className="absolute -bottom-1 left-0 w-3/4 h-1 bg-blue-200 rounded-full" />

              </span>

            </h1>


            {/* Description */}

            <p
              className="
                hero-description
                mt-7
                text-base
                sm:text-lg
                text-slate-500
                max-w-xl
                leading-8
              "
            >
              ScholarSense AI analyzes your academic profile,
              financial background, and eligibility criteria to
              discover scholarships that genuinely match your
              education goals.
            </p>


            {/* Buttons */}

            <div
              className="
                hero-buttons
                mt-9
                flex
                flex-col
                sm:flex-row
                gap-3
              "
            >

              {/* Primary Button */}

              <Link
                to="/login"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  bg-gradient-to-r
                  from-[#102f54]
                  to-blue-700
                  text-white
                  px-7
                  py-3.5
                  rounded-xl
                  font-semibold
                  text-sm
                  shadow-xl
                  shadow-blue-200/50
                  hover:shadow-2xl
                  hover:shadow-blue-200
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >

                Check My Eligibility

                <span className="text-lg">
                  →
                </span>

              </Link>


              {/* Secondary Button */}

              <a
                href="#how-it-works"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  bg-white
                  text-slate-700
                  border
                  border-slate-200
                  px-7
                  py-3.5
                  rounded-xl
                  font-semibold
                  text-sm
                  shadow-sm
                  hover:border-blue-200
                  hover:text-blue-600
                  hover:bg-blue-50
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              >

                See How It Works

                <span>
                  ↓
                </span>

              </a>

            </div>


            {/* Trust Points */}

            <div
              className="
                hero-trust
                mt-9
                flex
                flex-wrap
                gap-x-6
                gap-y-3
                text-xs
                sm:text-sm
                text-slate-500
              "
            >

              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  ✓
                </span>
                Personalized Matches
              </span>

              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  ✓
                </span>
                Eligibility Checking
              </span>

              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  ✓
                </span>
                Scholarship Discovery
              </span>

            </div>

          </div>


          {/* =====================================================
              RIGHT SIDE
          ===================================================== */}

          <div
            className="
              relative
              flex
              justify-center
              lg:justify-end
              py-8
              sm:py-12
            "
          >

            {/* Glow */}

            <div
              className="
                absolute
                w-72
                h-72
                sm:w-[28rem]
                sm:h-[28rem]
                rounded-full
                bg-blue-200/30
                blur-3xl
              "
            />


            {/* Decorative Circle */}

            <div
              className="
                absolute
                w-80
                h-80
                sm:w-[30rem]
                sm:h-[30rem]
                rounded-full
                border
                border-blue-100
                opacity-60
              "
            />


            {/* =================================================
                MAIN AI PANEL
            ================================================= */}

            <div
              className="
                ai-panel
                relative
                w-full
                max-w-md
                bg-white
                rounded-[2rem]
                border
                border-slate-200
                shadow-[0_25px_70px_-20px_rgba(30,64,175,0.25)]
                p-5
                sm:p-7
                z-10
              "
            >

              {/* Top Gradient */}

              <div
                className="
                  absolute
                  top-0
                  left-7
                  right-7
                  h-1
                  bg-gradient-to-r
                  from-blue-600
                  via-indigo-500
                  to-blue-400
                  rounded-b-full
                "
              />


              {/* Header */}

              <div className="flex items-center justify-between">

                <div>

                  <div className="flex items-center gap-2">

                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />

                    <p
                      className="
                        text-[10px]
                        font-bold
                        text-slate-400
                        uppercase
                        tracking-[0.15em]
                      "
                    >
                      ScholarSense AI
                    </p>

                  </div>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-[#102f54]
                      mt-1
                    "
                  >
                    Scholarship Match
                  </h3>

                </div>


                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-600
                    to-indigo-600
                    text-white
                    flex
                    items-center
                    justify-center
                    text-sm
                    font-bold
                    shadow-lg
                    shadow-blue-200
                  "
                >
                  AI
                </div>

              </div>


              {/* =================================================
                  AI MATCH
              ================================================= */}

              <div
                className="
                  mt-6
                  rounded-2xl
                  bg-gradient-to-br
                  from-blue-50
                  via-indigo-50
                  to-white
                  border
                  border-blue-100
                  p-5
                "
              >

                <div className="flex items-center justify-between gap-4">

                  <div>

                    <p
                      className="
                        text-[10px]
                        font-bold
                        text-slate-400
                        uppercase
                        tracking-wider
                      "
                    >
                      Your AI Match
                    </p>

                    <div className="flex items-end gap-2">

                      <p className="text-4xl font-bold text-blue-600 mt-1">
                        94%
                      </p>

                      <span className="text-xs font-semibold text-emerald-600 mb-2">
                        Excellent
                      </span>

                    </div>

                    <p className="text-xs text-slate-400 mt-1">
                      Based on your profile
                    </p>

                  </div>


                  {/* Progress Circle */}

                  <div
                    className="
                      relative
                      w-[78px]
                      h-[78px]
                      rounded-full
                      bg-white
                      flex
                      items-center
                      justify-center
                      shadow-sm
                    "
                  >

                    <div
                      className="
                        absolute
                        inset-0
                        rounded-full
                        border-[7px]
                        border-blue-100
                      "
                    />

                    <div
                      className="
                        absolute
                        inset-0
                        rounded-full
                        border-[7px]
                        border-transparent
                        border-t-blue-600
                        border-l-blue-600
                        border-b-blue-600
                        rotate-[25deg]
                      "
                    />

                    <span className="relative text-xs font-bold text-blue-700">
                      Strong
                    </span>

                  </div>

                </div>

              </div>


              {/* =================================================
                  TOP MATCHES
              ================================================= */}

              <div className="mt-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p
                      className="
                        text-[10px]
                        text-slate-400
                        uppercase
                        tracking-wider
                        font-semibold
                      "
                    >
                      Recommended
                    </p>

                    <h4 className="font-bold text-[#102f54] mt-1">
                      Top Matches
                    </h4>

                  </div>

                  <span
                    className="
                      px-3
                      py-1.5
                      rounded-full
                      bg-blue-50
                      border
                      border-blue-100
                      text-blue-600
                      text-xs
                      font-bold
                    "
                  >
                    12 found
                  </span>

                </div>


                {/* Scholarship 1 */}

                <div
                  className="
                    mt-4
                    flex
                    items-center
                    justify-between
                    gap-3
                    bg-slate-50
                    border
                    border-slate-100
                    rounded-2xl
                    p-4
                    hover:bg-blue-50
                    hover:border-blue-100
                    transition-all
                    duration-200
                  "
                >

                  <div className="flex items-center gap-3 min-w-0">

                    <div
                      className="
                        w-11
                        h-11
                        shrink-0
                        rounded-xl
                        bg-blue-100
                        text-blue-700
                        flex
                        items-center
                        justify-center
                        text-[10px]
                        font-bold
                      "
                    >
                      GOV
                    </div>

                    <div className="min-w-0">

                      <p className="font-semibold text-sm text-slate-800 truncate">
                        National Scholarship
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        Government of India
                      </p>

                    </div>

                  </div>

                  <span
                    className="
                      shrink-0
                      bg-emerald-50
                      border
                      border-emerald-100
                      text-emerald-600
                      px-2.5
                      py-1
                      rounded-full
                      text-xs
                      font-bold
                    "
                  >
                    94%
                  </span>

                </div>


                {/* Scholarship 2 */}

                <div
                  className="
                    mt-3
                    flex
                    items-center
                    justify-between
                    gap-3
                    bg-slate-50
                    border
                    border-slate-100
                    rounded-2xl
                    p-4
                    hover:bg-indigo-50
                    hover:border-indigo-100
                    transition-all
                    duration-200
                  "
                >

                  <div className="flex items-center gap-3 min-w-0">

                    <div
                      className="
                        w-11
                        h-11
                        shrink-0
                        rounded-xl
                        bg-indigo-100
                        text-indigo-700
                        flex
                        items-center
                        justify-center
                        text-[9px]
                        font-bold
                      "
                    >
                      MERIT
                    </div>

                    <div className="min-w-0">

                      <p className="font-semibold text-sm text-slate-800 truncate">
                        Merit Scholarship
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        Education Foundation
                      </p>

                    </div>

                  </div>

                  <span
                    className="
                      shrink-0
                      bg-emerald-50
                      border
                      border-emerald-100
                      text-emerald-600
                      px-2.5
                      py-1
                      rounded-full
                      text-xs
                      font-bold
                    "
                  >
                    89%
                  </span>

                </div>

              </div>


              {/* =================================================
                  AI STATUS
              ================================================= */}

              <div
                className="
                  mt-5
                  flex
                  items-center
                  gap-3
                  bg-emerald-50
                  border
                  border-emerald-100
                  rounded-2xl
                  p-4
                "
              >

                <div
                  className="
                    w-10
                    h-10
                    shrink-0
                    bg-white
                    border
                    border-emerald-100
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    text-emerald-600
                    font-bold
                    shadow-sm
                  "
                >
                  ✓
                </div>

                <div>

                  <p className="font-semibold text-sm text-emerald-800">
                    Eligibility checked
                  </p>

                  <p className="text-xs text-emerald-600 mt-0.5">
                    Your profile has been analyzed
                  </p>

                </div>

              </div>

            </div>


            {/* =================================================
                TOP FLOATING CARD
            ================================================= */}

            <div
              className="
                floating-top
                absolute
                -top-2
                -right-1
                md:-right-8
                bg-white
                shadow-xl
                shadow-slate-200/80
                rounded-2xl
                px-4
                py-3
                border
                border-slate-200
                z-20
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-9
                    h-9
                    bg-emerald-50
                    border
                    border-emerald-100
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    text-emerald-600
                    font-bold
                  "
                >
                  ✓
                </div>

                <div>

                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                    Eligibility
                  </p>

                  <p className="font-bold text-sm text-emerald-600 mt-0.5">
                    Eligible
                  </p>

                </div>

              </div>

            </div>


            {/* =================================================
                BOTTOM FLOATING CARD
            ================================================= */}

            <div
              className="
                floating-bottom
                absolute
                -bottom-2
                -left-1
                md:-left-10
                bg-white
                shadow-xl
                shadow-slate-200/80
                rounded-2xl
                px-4
                py-3
                border
                border-slate-200
                z-20
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-9
                    h-9
                    bg-blue-50
                    border
                    border-blue-100
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    text-blue-600
                    font-bold
                  "
                >
                  12
                </div>

                <div>

                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                    Scholarships Found
                  </p>

                  <p className="font-bold text-sm text-blue-600 mt-0.5">
                    12 Matches
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          ANIMATIONS
      ===================================================== */}

      <style>
        {`

          .hero-badge {
            opacity: 0;
            animation: heroSlideLeft 0.7s ease-out forwards;
          }

          .hero-title {
            opacity: 0;
            animation: heroSlideLeft 0.8s ease-out 0.15s forwards;
          }

          .hero-description {
            opacity: 0;
            animation: heroSlideLeft 0.8s ease-out 0.3s forwards;
          }

          .hero-buttons {
            opacity: 0;
            animation: heroSlideBottom 0.7s ease-out 0.5s forwards;
          }

          .hero-trust {
            opacity: 0;
            animation: heroFade 0.8s ease-out 0.8s forwards;
          }

          .ai-panel {
            opacity: 0;
            animation:
              heroDrop
              1s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.6s
              forwards;
          }

          .floating-top {
            opacity: 0;
            animation:
              heroAppear
              0.6s
              ease-out
              1.3s
              forwards,
              heroFloat
              3s
              ease-in-out
              2s
              infinite;
          }

          .floating-bottom {
            opacity: 0;
            animation:
              heroAppear
              0.6s
              ease-out
              1.5s
              forwards,
              heroFloat
              3s
              ease-in-out
              2.2s
              infinite;
          }

          @keyframes heroSlideLeft {

            0% {
              opacity: 0;
              transform: translateX(-70px);
            }

            100% {
              opacity: 1;
              transform: translateX(0);
            }

          }

          @keyframes heroSlideBottom {

            0% {
              opacity: 0;
              transform: translateY(25px);
            }

            100% {
              opacity: 1;
              transform: translateY(0);
            }

          }

          @keyframes heroDrop {

            0% {
              opacity: 0;
              transform: translateY(-100px) scale(0.96);
            }

            70% {
              opacity: 1;
              transform: translateY(8px) scale(1.01);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }

          }

          @keyframes heroFade {

            0% {
              opacity: 0;
            }

            100% {
              opacity: 1;
            }

          }

          @keyframes heroAppear {

            0% {
              opacity: 0;
              transform: scale(0.8);
            }

            100% {
              opacity: 1;
              transform: scale(1);
            }

          }

          @keyframes heroFloat {

            0%,
            100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-8px);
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

          @media (prefers-reduced-motion: reduce) {

            .hero-badge,
            .hero-title,
            .hero-description,
            .hero-buttons,
            .hero-trust,
            .ai-panel,
            .floating-top,
            .floating-bottom {
              animation: none;
              opacity: 1;
              transform: none;
            }

          }

        `}
      </style>

    </section>
  );
}

export default Hero;