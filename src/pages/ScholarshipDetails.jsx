import { Link, useParams } from "react-router-dom";

function ScholarshipDetails() {
  const { id } = useParams();

  const scholarships = [
    {
      id: "1",
      name: "National Scholarship Program",
      provider: "Government of India",
      category: "Government Scholarship",
      description:
        "Financial assistance for eligible students pursuing higher education and meeting the applicable academic, income and category requirements.",
      amount: "₹50,000",
      deadline: "30 September 2026",
      match: 94,
      eligibility: [
        "Student must be pursuing higher education.",
        "Student must satisfy the applicable income criteria.",
        "Student must satisfy the applicable category criteria.",
        "Student must meet the required academic conditions.",
        "Student must be enrolled in an eligible institution.",
      ],
      documents: [
        "Aadhaar Card",
        "Income Certificate",
        "Latest Marksheet",
        "Category Certificate",
        "Bank Account Details",
        "Admission / Enrollment Proof",
      ],
      benefits: [
        "Financial support for higher education.",
        "Assistance with academic and educational expenses.",
        "Scholarship benefit for eligible students.",
        "Support based on applicable government guidelines.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "2",
      name: "Merit Scholarship",
      provider: "Education Foundation",
      category: "Merit Based Scholarship",
      description:
        "Scholarship support for students who demonstrate strong academic performance and are enrolled in an eligible educational program.",
      amount: "₹40,000",
      deadline: "15 October 2026",
      match: 89,
      eligibility: [
        "Student must demonstrate strong academic performance.",
        "Student must be enrolled in an eligible course.",
        "Student must satisfy the required academic criteria.",
        "Student must provide valid academic documents.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Admission Proof",
        "Bank Account Details",
        "Academic Certificates",
      ],
      benefits: [
        "Financial assistance based on academic merit.",
        "Support for educational expenses.",
        "Recognition of academic performance.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "3",
      name: "State Student Scholarship",
      provider: "State Government",
      category: "State Scholarship",
      description:
        "Financial support for students belonging to eligible categories and studying at recognized educational institutions.",
      amount: "₹30,000",
      deadline: "25 October 2026",
      match: 86,
      eligibility: [
        "Student must belong to an eligible state.",
        "Student must satisfy the applicable category requirements.",
        "Student must be enrolled in an eligible institution.",
        "Student must meet the applicable academic conditions.",
      ],
      documents: [
        "Aadhaar Card",
        "Income Certificate",
        "Category Certificate",
        "Latest Marksheet",
        "Residence Proof",
        "Bank Account Details",
      ],
      benefits: [
        "Financial support for eligible students.",
        "Assistance towards educational expenses.",
        "Support for students from eligible categories.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "4",
      name: "Central Sector Scholarship",
      provider: "Ministry of Education",
      category: "Government Scholarship",
      description:
        "Support for meritorious students pursuing undergraduate studies in recognized institutions.",
      amount: "₹36,000",
      deadline: "31 October 2026",
      match: 91,
      eligibility: [
        "Student must be pursuing undergraduate studies.",
        "Student must meet the required academic criteria.",
        "Student must be enrolled in a recognized institution.",
        "Student must satisfy applicable income requirements.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Income Certificate",
        "Admission Proof",
        "Bank Account Details",
      ],
      benefits: [
        "Financial assistance for undergraduate education.",
        "Support for academic expenses.",
        "Assistance under applicable government guidelines.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "5",
      name: "Future Leaders Scholarship",
      provider: "Future Education Trust",
      category: "Private Scholarship",
      description:
        "Scholarship designed to support ambitious students with academic potential and a strong commitment to education.",
      amount: "₹25,000",
      deadline: "10 November 2026",
      match: 84,
      eligibility: [
        "Student must be enrolled in an eligible educational program.",
        "Student must demonstrate academic potential.",
        "Student must submit valid academic records.",
        "Student must satisfy applicable scholarship requirements.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Admission Proof",
        "Bank Account Details",
        "Academic Certificates",
      ],
      benefits: [
        "Financial assistance for education.",
        "Support for academic expenses.",
        "Encouragement for high-potential students.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "6",
      name: "Women in Education Scholarship",
      provider: "Education Empowerment Foundation",
      category: "Women Scholarship",
      description:
        "Financial assistance for eligible female students pursuing higher education.",
      amount: "₹45,000",
      deadline: "15 November 2026",
      match: 88,
      eligibility: [
        "Applicant must be a female student.",
        "Student must be enrolled in an eligible institution.",
        "Student must satisfy applicable academic conditions.",
        "Student must meet applicable income requirements.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Income Certificate",
        "Admission Proof",
        "Bank Account Details",
      ],
      benefits: [
        "Financial support for female students.",
        "Assistance towards educational expenses.",
        "Support for higher education.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "7",
      name: "SC/ST Student Support Scholarship",
      provider: "Student Welfare Foundation",
      category: "Category Scholarship",
      description:
        "Educational financial support for eligible students from reserved categories.",
      amount: "₹35,000",
      deadline: "20 November 2026",
      match: 82,
      eligibility: [
        "Student must belong to an eligible reserved category.",
        "Student must be enrolled in an eligible institution.",
        "Student must satisfy applicable income criteria.",
        "Student must meet required academic conditions.",
      ],
      documents: [
        "Aadhaar Card",
        "Category Certificate",
        "Income Certificate",
        "Latest Marksheet",
        "Admission Proof",
        "Bank Account Details",
      ],
      benefits: [
        "Financial assistance for eligible students.",
        "Support for educational expenses.",
        "Assistance for students from reserved categories.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "8",
      name: "Digital India Education Scholarship",
      provider: "Digital Education Initiative",
      category: "Technology Scholarship",
      description:
        "Support for students pursuing technology, computer science and digital education programs.",
      amount: "₹30,000",
      deadline: "30 November 2026",
      match: 87,
      eligibility: [
        "Student must be pursuing an eligible technology program.",
        "Student must be enrolled in a recognized institution.",
        "Student must satisfy applicable academic conditions.",
        "Student must submit valid educational documents.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Admission Proof",
        "Course Certificate",
        "Bank Account Details",
      ],
      benefits: [
        "Financial support for technology education.",
        "Assistance with academic expenses.",
        "Encouragement for digital education.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "9",
      name: "Academic Excellence Scholarship",
      provider: "Academic Excellence Trust",
      category: "Merit Based Scholarship",
      description:
        "Recognition and financial assistance for students with excellent academic records.",
      amount: "₹50,000",
      deadline: "5 December 2026",
      match: 93,
      eligibility: [
        "Student must demonstrate excellent academic performance.",
        "Student must be enrolled in an eligible course.",
        "Student must provide valid academic records.",
        "Student must meet the scholarship's academic requirements.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Academic Certificates",
        "Admission Proof",
        "Bank Account Details",
      ],
      benefits: [
        "Financial assistance based on academic excellence.",
        "Recognition of outstanding performance.",
        "Support for higher education expenses.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },

    {
      id: "10",
      name: "Higher Education Assistance Scholarship",
      provider: "National Education Foundation",
      category: "Private Scholarship",
      description:
        "Financial assistance to help students manage higher education expenses.",
      amount: "₹40,000",
      deadline: "15 December 2026",
      match: 85,
      eligibility: [
        "Student must be enrolled in higher education.",
        "Student must satisfy applicable academic requirements.",
        "Student must provide valid enrollment documents.",
        "Student must meet applicable scholarship criteria.",
      ],
      documents: [
        "Aadhaar Card",
        "Latest Marksheet",
        "Admission Proof",
        "Income Certificate",
        "Bank Account Details",
      ],
      benefits: [
        "Financial support for higher education.",
        "Assistance with educational expenses.",
        "Support for eligible students.",
      ],
      officialUrl: "https://scholarships.gov.in/",
    },
  ];

  const scholarship = scholarships.find(
    (item) => item.id === String(id)
  );

  /* ================= NOT FOUND ================= */

  if (!scholarship) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl p-10 max-w-md w-full text-center">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 flex items-center justify-center">
            <span className="text-2xl font-bold text-red-500">
              !
            </span>
          </div>

          <p className="text-sm font-semibold text-red-500 mt-5">
            Scholarship unavailable
          </p>

          <h1 className="text-3xl font-bold text-slate-900 mt-2">
            Scholarship Not Found
          </h1>

          <p className="text-slate-500 mt-3 leading-6">
            We couldn't find this scholarship. Please return to the
            scholarship list and select another opportunity.
          </p>

          <Link
            to="/scholarships"
            className="inline-flex mt-7 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            ← Back to Scholarships
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* ================= NAVBAR ================= */}

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="h-16 flex items-center justify-between">

            <Link
              to="/dashboard"
              className="flex items-center gap-3"
            >

              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
                S
              </div>

              <div>

                <p className="font-bold text-slate-900 leading-none">
                  ScholarSense
                  <span className="text-blue-600 ml-1">
                    AI
                  </span>
                </p>

                <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">
                  Scholarship Intelligence
                </p>

              </div>

            </Link>

            <div className="hidden md:flex items-center gap-8">

              <Link
                to="/dashboard"
                className="text-sm font-medium text-slate-500 hover:text-blue-600 transition"
              >
                Dashboard
              </Link>

              <Link
                to="/scholarships"
                className="text-sm font-semibold text-blue-600"
              >
                Scholarships
              </Link>

              <Link
                to="/profile"
                className="text-sm font-medium text-slate-500 hover:text-blue-600 transition"
              >
                Profile
              </Link>

            </div>

            <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-sm font-bold text-blue-600">
              S
            </div>

          </div>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-8">

        {/* BACK */}

        <Link
          to="/scholarships"
          className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition"
        >
          ← Back to Scholarships
        </Link>


        {/* ================= HERO ================= */}

        <section className="mt-6 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

          <div className="h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600" />

          <div className="p-6 sm:p-8 lg:p-10">

            <div className="flex flex-col lg:flex-row lg:justify-between gap-8">

              <div className="max-w-3xl">

                <div className="flex flex-wrap gap-2">

                  <span className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                    {scholarship.category}
                  </span>

                  <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    Strong Match
                  </span>

                </div>

                <p className="text-blue-600 font-semibold text-sm mt-6">
                  {scholarship.provider}
                </p>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-2">
                  {scholarship.name}
                </h1>

                <p className="text-slate-500 leading-7 mt-5">
                  {scholarship.description}
                </p>

              </div>


              {/* AI MATCH */}

              <div className="w-full lg:w-40 h-fit rounded-2xl bg-emerald-50 border border-emerald-100 p-5 text-center">

                <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                  AI Match
                </p>

                <p className="text-4xl font-bold text-emerald-600 mt-2">
                  {scholarship.match}%
                </p>

                <p className="text-xs text-emerald-700 mt-1">
                  Excellent match
                </p>

              </div>

            </div>


            {/* QUICK INFO */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5">

                <p className="text-sm text-slate-500">
                  Scholarship Amount
                </p>

                <p className="text-2xl font-bold text-blue-700 mt-2">
                  {scholarship.amount}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Financial assistance
                </p>

              </div>


              <div className="rounded-2xl bg-amber-50 border border-amber-100 p-5">

                <p className="text-sm text-slate-500">
                  Application Deadline
                </p>

                <p className="text-2xl font-bold text-amber-700 mt-2">
                  {scholarship.deadline}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Apply before the deadline
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ================= AI MATCH ================= */}

        <section className="mt-7 rounded-3xl bg-gradient-to-br from-slate-900 to-blue-900 text-white p-7 sm:p-8 shadow-lg overflow-hidden">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center font-bold text-blue-200">
              AI
            </div>

            <div>

              <p className="text-sm font-semibold text-blue-200">
                ScholarSense Intelligence
              </p>

              <h2 className="text-xl sm:text-2xl font-bold mt-1">
                Why this scholarship matches you
              </h2>

            </div>

          </div>

          <p className="text-blue-100 leading-7 mt-5">
            Based on the information available in your student profile,
            this scholarship appears to be a strong opportunity. Review
            all eligibility requirements carefully before applying.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">

            {scholarship.eligibility.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-3 rounded-xl bg-white/10 border border-white/10 p-4"
              >

                <span className="w-6 h-6 shrink-0 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center text-sm font-bold">
                  ✓
                </span>

                <p className="text-sm text-blue-50 leading-6">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* ================= ELIGIBILITY + BENEFITS ================= */}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-7">

          {/* ELIGIBILITY */}

          <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                ✓
              </div>

              <div>

                <h2 className="text-xl font-bold text-slate-900">
                  Eligibility Criteria
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Check before applying
                </p>

              </div>

            </div>


            <div className="mt-6 space-y-4">

              {scholarship.eligibility.map((item, index) => (

                <div
                  key={index}
                  className="flex items-start gap-3"
                >

                  <span className="mt-1 w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>

                  <p className="text-sm text-slate-600 leading-6">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* BENEFITS */}

          <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                +
              </div>

              <div>

                <h2 className="text-xl font-bold text-slate-900">
                  Scholarship Benefits
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  What you may receive
                </p>

              </div>

            </div>


            <div className="mt-6 space-y-4">

              {scholarship.benefits.map((item, index) => (

                <div
                  key={index}
                  className="flex items-start gap-3"
                >

                  <span className="mt-1 w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>

                  <p className="text-sm text-slate-600 leading-6">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* ================= REQUIRED DOCUMENTS ================= */}

        <section className="mt-7 bg-[#eff6ff] border border-blue-100 rounded-3xl p-7 sm:p-8 shadow-sm">

          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Application Preparation
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-2">
            Required Documents
          </h2>

          <p className="text-sm text-slate-600 mt-2">
            Keep these documents ready before starting your application.
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">

            {scholarship.documents.map((document, index) => (

              <div
                key={index}
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-blue-100
                  bg-white
                  p-4
                  shadow-sm
                  hover:bg-blue-50
                  hover:border-blue-200
                  transition
                "
              >

                <div
                  className="
                    w-9
                    h-9
                    rounded-lg
                    bg-blue-50
                    border
                    border-blue-100
                    flex
                    items-center
                    justify-center
                    text-blue-600
                    font-bold
                    shrink-0
                  "
                >
                  {index + 1}
                </div>

                <p className="text-sm font-semibold text-slate-700">
                  {document}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* ================= APPLY ================= */}

        <section className="mt-7 rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 text-center shadow-sm">

          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">
            →
          </div>

          <p className="text-xs uppercase tracking-wider font-semibold text-blue-600 mt-5">
            Next Step
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Ready to apply?
          </h2>

          <p className="text-slate-500 text-sm leading-6 max-w-xl mx-auto mt-3">
            You will be redirected to the official scholarship website.
            Review all eligibility requirements and documents before
            submitting your application.
          </p>

          <a
            href={scholarship.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-7 px-8 py-3.5 rounded-xl bg-slate-900 text-white font-semibold shadow-lg hover:bg-blue-700 hover:-translate-y-0.5 transition"
          >
            Apply on Official Website
            <span>→</span>
          </a>

          <p className="text-xs text-slate-400 mt-4">
            You will leave ScholarSense AI and continue to the official
            application website.
          </p>

        </section>


        {/* ================= FOOTER ================= */}

        <div className="text-center text-xs text-slate-400 py-8">
          © {new Date().getFullYear()} ScholarSense AI · Intelligent
          Scholarship Discovery
        </div>

      </main>

    </div>
  );
}

export default ScholarshipDetails;