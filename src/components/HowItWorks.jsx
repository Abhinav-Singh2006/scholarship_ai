function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "👤",
      title: "Create Your Profile",
      description:
        "Enter your education, academic performance, category, income, and other relevant student details.",
    },
    {
      number: "02",
      icon: "🤖",
      title: "AI Finds Your Matches",
      description:
        "ScholarSense AI analyzes your profile and identifies scholarships that match your eligibility.",
    },
    {
      number: "03",
      icon: "🎓",
      title: "Apply With Confidence",
      description:
        "Review eligibility, prepare required documents, track deadlines, and apply for suitable scholarships.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-20 sm:py-24 px-5 sm:px-8 bg-[#f5f8fc] overflow-hidden"
    >
      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl" />

      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-100/50 rounded-full blur-3xl" />

      {/* ================= HEADER ================= */}

      <div className="relative text-center max-w-3xl mx-auto mb-14">
        <span
          className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            bg-blue-50
            border
            border-blue-100
            text-blue-600
            text-xs
            sm:text-sm
            font-semibold
          "
        >
          <span className="w-2 h-2 bg-blue-600 rounded-full" />

          Simple & Intelligent Process
        </span>

        <h2
          className="
            text-3xl
            sm:text-4xl
            lg:text-5xl
            font-bold
            tracking-tight
            text-slate-900
            mt-5
          "
        >
          How ScholarSense{" "}
          <span className="text-blue-600">
            AI Works
          </span>
        </h2>

        <p
          className="
            mt-4
            text-slate-500
            leading-7
            text-sm
            sm:text-base
          "
        >
          From creating your profile to discovering the right
          scholarships, ScholarSense AI makes the entire process
          simple and personalized.
        </p>
      </div>

      {/* ================= STEPS ================= */}

      <div
        className="
          relative
          max-w-6xl
          mx-auto
          grid
          grid-cols-1
          md:grid-cols-3
          gap-6
          lg:gap-8
        "
      >
        {/* Connecting Line */}

        <div
          className="
            hidden
            md:block
            absolute
            top-[43px]
            left-[16%]
            right-[16%]
            h-px
            bg-gradient-to-r
            from-blue-200
            via-blue-300
            to-blue-200
          "
        />

        {steps.map((step, index) => (
          <div
            key={index}
            className="
              group
              relative
              bg-white
              border
              border-slate-200
              rounded-3xl
              p-7
              sm:p-8
              shadow-sm
              hover:shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
            "
          >
            {/* ================= STEP ICON ================= */}

            <div
              className="
                relative
                z-10
                w-[68px]
                h-[68px]
                rounded-2xl
                bg-gradient-to-br
                from-blue-600
                to-indigo-600
                text-white
                flex
                items-center
                justify-center
                text-2xl
                shadow-lg
                shadow-blue-200
                group-hover:scale-105
                transition-transform
                duration-300
              "
            >
              {step.icon}
            </div>

            {/* ================= STEP NUMBER ================= */}

            <div
              className="
                absolute
                top-7
                right-7
                text-xs
                font-bold
                text-blue-200
                tracking-wider
              "
            >
              STEP {step.number}
            </div>

            {/* ================= CONTENT ================= */}

            <div className="mt-7">
              <h3
                className="
                  text-xl
                  font-bold
                  text-slate-900
                  group-hover:text-blue-600
                  transition-colors
                "
              >
                {step.title}
              </h3>

              <p
                className="
                  mt-3
                  text-sm
                  text-slate-500
                  leading-7
                "
              >
                {step.description}
              </p>
            </div>

            {/* ================= BOTTOM ================= */}

            <div
              className="
                mt-7
                pt-5
                border-t
                border-slate-100
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-semibold
                  text-slate-400
                  uppercase
                  tracking-wider
                "
              >
                Step {step.number}
              </span>

              <span
                className="
                  text-blue-600
                  text-sm
                  font-bold
                  group-hover:translate-x-1
                  transition-transform
                "
              >
                →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ================= BOTTOM MESSAGE ================= */}

      <div
        className="
          relative
          max-w-4xl
          mx-auto
          mt-10
          bg-white
          border
          border-blue-100
          rounded-2xl
          px-6
          py-5
          shadow-sm
        "
      >
        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-3
            text-center
            sm:text-left
          "
        >
          <div
            className="
              w-10
              h-10
              shrink-0
              rounded-xl
              bg-blue-50
              text-blue-600
              flex
              items-center
              justify-center
              font-bold
            "
          >
            AI
          </div>

          <p className="text-sm text-slate-500 leading-6">
            <span className="font-semibold text-slate-800">
              Smarter scholarship discovery.
            </span>{" "}
            Let ScholarSense AI help you find opportunities
            based on your unique profile.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;