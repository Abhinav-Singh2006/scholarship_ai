import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

function Scholarships() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const categoryRef = useRef(null);

  const scholarships = [
    // =========================================================
    // GOVERNMENT - 10
    // =========================================================

    {
      id: "1",
      name: "National Scholarship Program",
      provider: "Government of India",
      category: "Government",
      description:
        "Financial assistance for eligible students pursuing higher education.",
      amount: "₹50,000",
      deadline: "30 September 2026",
      match: 94,
    },
    {
      id: "2",
      name: "Central Sector Scholarship",
      provider: "Ministry of Education",
      category: "Government",
      description:
        "Financial support for meritorious students pursuing undergraduate and higher studies.",
      amount: "₹36,000",
      deadline: "31 October 2026",
      match: 91,
    },
    {
      id: "3",
      name: "Prime Minister Scholarship Scheme",
      provider: "Government of India",
      category: "Government",
      description:
        "Scholarship assistance for eligible students pursuing professional and technical education.",
      amount: "₹48,000",
      deadline: "15 November 2026",
      match: 90,
    },
    {
      id: "4",
      name: "Post Matric Government Scholarship",
      provider: "Ministry of Social Justice",
      category: "Government",
      description:
        "Financial assistance for students continuing education after secondary school.",
      amount: "₹42,000",
      deadline: "20 November 2026",
      match: 88,
    },
    {
      id: "5",
      name: "Pre Matric Scholarship Scheme",
      provider: "Government of India",
      category: "Government",
      description:
        "Educational support for eligible school students from economically weaker backgrounds.",
      amount: "₹25,000",
      deadline: "25 November 2026",
      match: 85,
    },
    {
      id: "6",
      name: "National Means Cum Merit Scholarship",
      provider: "Ministry of Education",
      category: "Government",
      description:
        "Financial support to encourage talented students to continue their education.",
      amount: "₹24,000",
      deadline: "30 November 2026",
      match: 87,
    },
    {
      id: "7",
      name: "Government Higher Education Grant",
      provider: "Department of Higher Education",
      category: "Government",
      description:
        "Education assistance for eligible students enrolled in recognized institutions.",
      amount: "₹45,000",
      deadline: "5 December 2026",
      match: 86,
    },
    {
      id: "8",
      name: "National Education Assistance Scheme",
      provider: "Government Education Department",
      category: "Government",
      description:
        "Financial assistance for students facing financial barriers to higher education.",
      amount: "₹35,000",
      deadline: "10 December 2026",
      match: 84,
    },
    {
      id: "9",
      name: "Student Welfare Scholarship",
      provider: "Government Student Welfare Board",
      category: "Government",
      description:
        "Scholarship support for eligible students pursuing recognized academic programs.",
      amount: "₹30,000",
      deadline: "15 December 2026",
      match: 83,
    },
    {
      id: "10",
      name: "National Student Support Scholarship",
      provider: "Government of India",
      category: "Government",
      description:
        "Financial support designed to reduce the educational expenses of eligible students.",
      amount: "₹40,000",
      deadline: "20 December 2026",
      match: 89,
    },

    // =========================================================
    // MERIT - 10
    // =========================================================

    {
      id: "11",
      name: "Merit Scholarship",
      provider: "Education Foundation",
      category: "Merit",
      description:
        "Financial support for students with strong academic performance.",
      amount: "₹40,000",
      deadline: "15 October 2026",
      match: 89,
    },
    {
      id: "12",
      name: "Academic Excellence Scholarship",
      provider: "Academic Excellence Trust",
      category: "Merit",
      description:
        "Recognition and financial assistance for students with excellent academic records.",
      amount: "₹50,000",
      deadline: "5 December 2026",
      match: 93,
    },
    {
      id: "13",
      name: "Outstanding Student Scholarship",
      provider: "Future Scholars Foundation",
      category: "Merit",
      description:
        "Scholarship for students who consistently demonstrate outstanding academic achievement.",
      amount: "₹45,000",
      deadline: "12 October 2026",
      match: 92,
    },
    {
      id: "14",
      name: "Top Performer Scholarship",
      provider: "Academic Growth Foundation",
      category: "Merit",
      description:
        "Financial assistance for high-performing students across various academic disciplines.",
      amount: "₹35,000",
      deadline: "20 October 2026",
      match: 90,
    },
    {
      id: "15",
      name: "Bright Minds Scholarship",
      provider: "Bright Future Trust",
      category: "Merit",
      description:
        "Support for academically talented students pursuing higher education.",
      amount: "₹30,000",
      deadline: "25 October 2026",
      match: 88,
    },
    {
      id: "16",
      name: "Academic Achievement Award",
      provider: "Student Achievement Foundation",
      category: "Merit",
      description:
        "Scholarship awarded to students demonstrating exceptional academic progress.",
      amount: "₹55,000",
      deadline: "1 November 2026",
      match: 94,
    },
    {
      id: "17",
      name: "Scholars Excellence Grant",
      provider: "National Scholars Foundation",
      category: "Merit",
      description:
        "Financial grant for students with strong academic achievements and potential.",
      amount: "₹42,000",
      deadline: "8 November 2026",
      match: 91,
    },
    {
      id: "18",
      name: "Future Academic Leaders Scholarship",
      provider: "Academic Leaders Trust",
      category: "Merit",
      description:
        "Scholarship for students showing exceptional academic performance and leadership.",
      amount: "₹60,000",
      deadline: "18 November 2026",
      match: 95,
    },
    {
      id: "19",
      name: "High Achievement Scholarship",
      provider: "Education Excellence Council",
      category: "Merit",
      description:
        "Support for students achieving high marks in their academic programs.",
      amount: "₹38,000",
      deadline: "28 November 2026",
      match: 87,
    },
    {
      id: "20",
      name: "Student Excellence Scholarship",
      provider: "Learning Excellence Foundation",
      category: "Merit",
      description:
        "Financial support for students with a strong record of academic achievement.",
      amount: "₹48,000",
      deadline: "10 December 2026",
      match: 90,
    },

    // =========================================================
    // STATE - 10
    // =========================================================

    {
      id: "21",
      name: "State Student Scholarship",
      provider: "State Government",
      category: "State",
      description:
        "Scholarship support for students belonging to eligible categories.",
      amount: "₹30,000",
      deadline: "25 October 2026",
      match: 86,
    },
    {
      id: "22",
      name: "State Higher Education Scholarship",
      provider: "State Education Department",
      category: "State",
      description:
        "Financial assistance for students pursuing higher education within the state.",
      amount: "₹35,000",
      deadline: "30 October 2026",
      match: 88,
    },
    {
      id: "23",
      name: "State Merit Support Scheme",
      provider: "State Government",
      category: "State",
      description:
        "Scholarship assistance for academically strong students studying in the state.",
      amount: "₹32,000",
      deadline: "5 November 2026",
      match: 89,
    },
    {
      id: "24",
      name: "State Student Welfare Scholarship",
      provider: "State Student Welfare Board",
      category: "State",
      description:
        "Financial support for eligible students enrolled in recognized state institutions.",
      amount: "₹28,000",
      deadline: "12 November 2026",
      match: 84,
    },
    {
      id: "25",
      name: "State Education Assistance Grant",
      provider: "State Education Department",
      category: "State",
      description:
        "Education assistance for students from eligible backgrounds.",
      amount: "₹40,000",
      deadline: "18 November 2026",
      match: 87,
    },
    {
      id: "26",
      name: "State Undergraduate Scholarship",
      provider: "State Higher Education Council",
      category: "State",
      description:
        "Financial support for undergraduate students enrolled in recognized colleges.",
      amount: "₹36,000",
      deadline: "25 November 2026",
      match: 85,
    },
    {
      id: "27",
      name: "State Postgraduate Scholarship",
      provider: "State Education Board",
      category: "State",
      description:
        "Scholarship support for eligible postgraduate students.",
      amount: "₹45,000",
      deadline: "30 November 2026",
      match: 90,
    },
    {
      id: "28",
      name: "State Professional Course Scholarship",
      provider: "State Government",
      category: "State",
      description:
        "Financial assistance for students enrolled in professional and technical courses.",
      amount: "₹50,000",
      deadline: "5 December 2026",
      match: 88,
    },
    {
      id: "29",
      name: "State Education Support Fund",
      provider: "State Student Foundation",
      category: "State",
      description:
        "Support for students requiring financial assistance for educational expenses.",
      amount: "₹27,000",
      deadline: "12 December 2026",
      match: 83,
    },
    {
      id: "30",
      name: "State Talent Scholarship",
      provider: "State Talent Development Council",
      category: "State",
      description:
        "Scholarship for talented students demonstrating academic and extracurricular potential.",
      amount: "₹42,000",
      deadline: "20 December 2026",
      match: 91,
    },

    // =========================================================
    // PRIVATE - 10
    // =========================================================

    {
      id: "31",
      name: "Future Leaders Scholarship",
      provider: "Future Education Trust",
      category: "Private",
      description:
        "Scholarship designed to support ambitious students with academic potential.",
      amount: "₹25,000",
      deadline: "10 November 2026",
      match: 84,
    },
    {
      id: "32",
      name: "Higher Education Assistance Scholarship",
      provider: "National Education Foundation",
      category: "Private",
      description:
        "Financial assistance to help students manage higher education expenses.",
      amount: "₹40,000",
      deadline: "15 December 2026",
      match: 85,
    },
    {
      id: "33",
      name: "Future Scholars Private Grant",
      provider: "Future Scholars Foundation",
      category: "Private",
      description:
        "Private scholarship support for promising students pursuing higher education.",
      amount: "₹35,000",
      deadline: "18 October 2026",
      match: 86,
    },
    {
      id: "34",
      name: "Education Opportunity Scholarship",
      provider: "Opportunity Education Trust",
      category: "Private",
      description:
        "Financial support for students seeking quality higher education opportunities.",
      amount: "₹45,000",
      deadline: "22 October 2026",
      match: 88,
    },
    {
      id: "35",
      name: "Bright Future Scholarship",
      provider: "Bright Future Foundation",
      category: "Private",
      description:
        "Scholarship assistance for motivated students with strong educational goals.",
      amount: "₹30,000",
      deadline: "2 November 2026",
      match: 82,
    },
    {
      id: "36",
      name: "Education For All Scholarship",
      provider: "Education For All Foundation",
      category: "Private",
      description:
        "Financial assistance designed to make higher education more accessible.",
      amount: "₹50,000",
      deadline: "9 November 2026",
      match: 89,
    },
    {
      id: "37",
      name: "Young Scholars Foundation Grant",
      provider: "Young Scholars Foundation",
      category: "Private",
      description:
        "Support for young students showing strong academic and personal potential.",
      amount: "₹28,000",
      deadline: "16 November 2026",
      match: 84,
    },
    {
      id: "38",
      name: "Private Education Excellence Award",
      provider: "Education Excellence Trust",
      category: "Private",
      description:
        "Financial award for students demonstrating commitment to academic excellence.",
      amount: "₹55,000",
      deadline: "25 November 2026",
      match: 92,
    },
    {
      id: "39",
      name: "Student Growth Scholarship",
      provider: "Student Growth Foundation",
      category: "Private",
      description:
        "Scholarship designed to help students develop their educational and professional potential.",
      amount: "₹32,000",
      deadline: "1 December 2026",
      match: 86,
    },
    {
      id: "40",
      name: "Private Higher Studies Scholarship",
      provider: "Higher Studies Trust",
      category: "Private",
      description:
        "Financial assistance for students pursuing advanced academic programs.",
      amount: "₹48,000",
      deadline: "15 December 2026",
      match: 90,
    },

    // =========================================================
    // WOMEN - 10
    // =========================================================

    {
      id: "41",
      name: "Women in Education Scholarship",
      provider: "Education Empowerment Foundation",
      category: "Women",
      description:
        "Financial assistance for eligible female students pursuing higher education.",
      amount: "₹45,000",
      deadline: "15 November 2026",
      match: 88,
    },
    {
      id: "42",
      name: "Women Empowerment Scholarship",
      provider: "Women Education Trust",
      category: "Women",
      description:
        "Scholarship support designed to encourage women to pursue higher education.",
      amount: "₹40,000",
      deadline: "20 October 2026",
      match: 90,
    },
    {
      id: "43",
      name: "Girl Child Higher Education Scholarship",
      provider: "National Women Foundation",
      category: "Women",
      description:
        "Financial assistance for girls pursuing higher education and professional courses.",
      amount: "₹50,000",
      deadline: "30 October 2026",
      match: 91,
    },
    {
      id: "44",
      name: "Women Future Leaders Scholarship",
      provider: "Future Women Leaders Trust",
      category: "Women",
      description:
        "Support for female students demonstrating leadership and academic potential.",
      amount: "₹55,000",
      deadline: "5 November 2026",
      match: 93,
    },
    {
      id: "45",
      name: "Women Academic Excellence Award",
      provider: "Women Excellence Foundation",
      category: "Women",
      description:
        "Recognition and financial assistance for academically excellent female students.",
      amount: "₹45,000",
      deadline: "12 November 2026",
      match: 92,
    },
    {
      id: "46",
      name: "Women in STEM Scholarship",
      provider: "STEM Education Foundation",
      category: "Women",
      description:
        "Scholarship support for women pursuing science, technology, engineering and mathematics.",
      amount: "₹60,000",
      deadline: "20 November 2026",
      match: 94,
    },
    {
      id: "47",
      name: "Women Higher Studies Grant",
      provider: "Higher Education Women Trust",
      category: "Women",
      description:
        "Financial support for women pursuing postgraduate and advanced education.",
      amount: "₹48,000",
      deadline: "28 November 2026",
      match: 89,
    },
    {
      id: "48",
      name: "Women Career Development Scholarship",
      provider: "Career Women Foundation",
      category: "Women",
      description:
        "Educational assistance for women developing professional skills and careers.",
      amount: "₹35,000",
      deadline: "5 December 2026",
      match: 87,
    },
    {
      id: "49",
      name: "Women Education Support Grant",
      provider: "Women Education Council",
      category: "Women",
      description:
        "Financial assistance to support women in continuing their education.",
      amount: "₹30,000",
      deadline: "12 December 2026",
      match: 85,
    },
    {
      id: "50",
      name: "Women Achievement Scholarship",
      provider: "Women Achievement Trust",
      category: "Women",
      description:
        "Scholarship for women with strong academic and extracurricular achievements.",
      amount: "₹52,000",
      deadline: "20 December 2026",
      match: 91,
    },

    // =========================================================
    // CATEGORY - 10
    // =========================================================

    {
      id: "51",
      name: "SC/ST Student Support Scholarship",
      provider: "Student Welfare Foundation",
      category: "Category",
      description:
        "Educational financial support for eligible students from reserved categories.",
      amount: "₹35,000",
      deadline: "20 November 2026",
      match: 82,
    },
    {
      id: "52",
      name: "OBC Education Scholarship",
      provider: "Social Welfare Foundation",
      category: "Category",
      description:
        "Financial assistance for eligible OBC students pursuing higher education.",
      amount: "₹32,000",
      deadline: "25 October 2026",
      match: 86,
    },
    {
      id: "53",
      name: "SC Higher Education Scholarship",
      provider: "Social Justice Education Trust",
      category: "Category",
      description:
        "Scholarship support for eligible SC students enrolled in recognized institutions.",
      amount: "₹40,000",
      deadline: "5 November 2026",
      match: 88,
    },
    {
      id: "54",
      name: "ST Student Education Grant",
      provider: "Tribal Education Foundation",
      category: "Category",
      description:
        "Educational assistance for eligible ST students pursuing higher education.",
      amount: "₹42,000",
      deadline: "10 November 2026",
      match: 89,
    },
    {
      id: "55",
      name: "Reserved Category Merit Scholarship",
      provider: "Student Development Trust",
      category: "Category",
      description:
        "Financial assistance for meritorious students belonging to eligible reserved categories.",
      amount: "₹45,000",
      deadline: "18 November 2026",
      match: 91,
    },
    {
      id: "56",
      name: "Category Based Education Support",
      provider: "Education Welfare Council",
      category: "Category",
      description:
        "Support for students meeting applicable category and educational requirements.",
      amount: "₹30,000",
      deadline: "25 November 2026",
      match: 84,
    },
    {
      id: "57",
      name: "Social Welfare Scholarship",
      provider: "National Social Welfare Foundation",
      category: "Category",
      description:
        "Financial support for eligible students from socially and economically disadvantaged groups.",
      amount: "₹38,000",
      deadline: "30 November 2026",
      match: 87,
    },
    {
      id: "58",
      name: "Community Education Scholarship",
      provider: "Community Education Trust",
      category: "Category",
      description:
        "Scholarship assistance for students from eligible communities.",
      amount: "₹28,000",
      deadline: "5 December 2026",
      match: 83,
    },
    {
      id: "59",
      name: "Reserved Students Higher Education Grant",
      provider: "Higher Education Welfare Board",
      category: "Category",
      description:
        "Financial assistance for eligible reserved category students in higher education.",
      amount: "₹50,000",
      deadline: "12 December 2026",
      match: 90,
    },
    {
      id: "60",
      name: "Inclusive Education Scholarship",
      provider: "Inclusive Education Foundation",
      category: "Category",
      description:
        "Support for eligible students seeking equal access to higher education opportunities.",
      amount: "₹35,000",
      deadline: "20 December 2026",
      match: 86,
    },

    // =========================================================
    // TECHNOLOGY - 10
    // =========================================================

    {
      id: "61",
      name: "Digital India Education Scholarship",
      provider: "Digital Education Initiative",
      category: "Technology",
      description:
        "Support for students pursuing technology and digital education programs.",
      amount: "₹30,000",
      deadline: "30 November 2026",
      match: 87,
    },
    {
      id: "62",
      name: "Technology Future Scholarship",
      provider: "Technology Education Foundation",
      category: "Technology",
      description:
        "Scholarship support for students pursuing technology-related academic programs.",
      amount: "₹50,000",
      deadline: "10 October 2026",
      match: 92,
    },
    {
      id: "63",
      name: "Computer Science Excellence Scholarship",
      provider: "Computer Education Trust",
      category: "Technology",
      description:
        "Financial support for students studying computer science and related disciplines.",
      amount: "₹45,000",
      deadline: "20 October 2026",
      match: 94,
    },
    {
      id: "64",
      name: "AI & Data Science Scholarship",
      provider: "AI Education Foundation",
      category: "Technology",
      description:
        "Scholarship for students pursuing artificial intelligence, data science and related programs.",
      amount: "₹60,000",
      deadline: "30 October 2026",
      match: 95,
    },
    {
      id: "65",
      name: "Engineering Technology Scholarship",
      provider: "Engineering Education Trust",
      category: "Technology",
      description:
        "Financial assistance for students enrolled in engineering and technology programs.",
      amount: "₹42,000",
      deadline: "8 November 2026",
      match: 90,
    },
    {
      id: "66",
      name: "Digital Skills Scholarship",
      provider: "Digital Skills Foundation",
      category: "Technology",
      description:
        "Support for students developing professional digital and technology skills.",
      amount: "₹25,000",
      deadline: "15 November 2026",
      match: 85,
    },
    {
      id: "67",
      name: "Future Technology Leaders Scholarship",
      provider: "Future Tech Foundation",
      category: "Technology",
      description:
        "Scholarship for students demonstrating interest and potential in emerging technologies.",
      amount: "₹55,000",
      deadline: "22 November 2026",
      match: 93,
    },
    {
      id: "68",
      name: "Software Development Scholarship",
      provider: "Software Education Foundation",
      category: "Technology",
      description:
        "Financial assistance for students pursuing software development and programming education.",
      amount: "₹35,000",
      deadline: "30 November 2026",
      match: 91,
    },
    {
      id: "69",
      name: "Cybersecurity Education Scholarship",
      provider: "Cyber Education Trust",
      category: "Technology",
      description:
        "Scholarship support for students studying cybersecurity and information security.",
      amount: "₹48,000",
      deadline: "8 December 2026",
      match: 89,
    },
    {
      id: "70",
      name: "Innovation & Technology Scholarship",
      provider: "Innovation Education Council",
      category: "Technology",
      description:
        "Support for students interested in innovation, technology and digital transformation.",
      amount: "₹52,000",
      deadline: "18 December 2026",
      match: 92,
    },
  ];

  const categories = [
    "Government",
    "Merit",
    "State",
    "Private",
    "Women",
    "Category",
    "Technology",
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target)
      ) {
        setCategoryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Select / unselect category
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((item) => item !== category);
      }

      return [...prev, category];
    });
  };

  // Filter scholarships
  const filteredScholarships = useMemo(() => {
    return scholarships.filter((scholarship) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        scholarship.name.toLowerCase().includes(searchText) ||
        scholarship.provider.toLowerCase().includes(searchText) ||
        scholarship.category.toLowerCase().includes(searchText);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(scholarship.category);

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategories]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategories([]);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="h-16 flex items-center justify-between">

            {/* Logo */}

            <Link to="/dashboard" className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-[#102f54] text-white flex items-center justify-center text-xl">
                🎓
              </div>

              <div>
                <p className="font-bold text-[#102f54] leading-none">
                  ScholarSense
                  <span className="text-blue-600 ml-1">
                    AI
                  </span>
                </p>

                <p className="hidden sm:block text-[10px] text-slate-400 uppercase tracking-wider mt-1">
                  Scholarship Intelligence
                </p>
              </div>

            </Link>


            {/* Navigation */}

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


            {/* Avatar */}

            <Link
              to="/profile"
              className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-sm font-bold text-blue-600"
            >
              S
            </Link>

          </div>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="max-w-7xl mx-auto px-5 sm:px-6 py-8 sm:py-10">


        {/* ================= HERO ================= */}

        <section className="relative overflow-visible rounded-3xl bg-gradient-to-br from-[#102f54] via-[#17477d] to-[#2563eb] p-7 sm:p-10 text-white shadow-xl">

          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border border-white/10" />

          <div className="absolute -right-10 -bottom-32 w-72 h-72 rounded-full bg-white/5" />


          <div className="relative">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-blue-100 text-xs font-semibold">
              <span>✦</span>
              AI-Powered Scholarship Discovery
            </div>


            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-5">
              Find Scholarships
              <span className="text-blue-200">
                {" "}Made for You
              </span>
            </h1>


            <p className="mt-4 text-blue-100 leading-7 max-w-2xl">
              Discover scholarship opportunities matched with your
              academic profile, interests and eligibility criteria.
            </p>


            {/* ================= SEARCH + CATEGORY ================= */}

            <div className="mt-7 max-w-4xl">

              <div className="flex flex-col md:flex-row gap-3">


                {/* SEARCH */}

                <div className="relative flex-1">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                    ⌕
                  </span>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search scholarships or providers..."
                    className="
                      w-full
                      bg-white
                      text-slate-800
                      placeholder:text-slate-400
                      rounded-2xl
                      pl-11
                      pr-4
                      py-4
                      outline-none
                      shadow-lg
                      focus:ring-4
                      focus:ring-blue-300/30
                    "
                  />

                </div>


                {/* CATEGORY DROPDOWN */}

                <div
                  ref={categoryRef}
                  className="relative w-full md:w-64"
                >

                  <button
                    type="button"
                    onClick={() => setCategoryOpen(!categoryOpen)}
                    className="
                      w-full
                      bg-white
                      text-slate-700
                      rounded-2xl
                      px-5
                      py-4
                      flex
                      items-center
                      justify-between
                      shadow-lg
                      hover:bg-slate-50
                      transition
                    "
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-blue-600">
                        ☷
                      </span>

                      <span className="font-semibold text-sm">
                        Category
                      </span>

                      {selectedCategories.length > 0 && (
                        <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                          {selectedCategories.length}
                        </span>
                      )}

                    </div>

                    <span
                      className={`transition ${
                        categoryOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>

                  </button>


                  {/* DROPDOWN */}

                  {categoryOpen && (

                    <div className="
                      absolute
                      left-0
                      right-0
                      top-full
                      mt-2
                      bg-white
                      rounded-2xl
                      shadow-2xl
                      border
                      border-slate-200
                      p-4
                      z-50
                    ">

                      <div className="flex items-center justify-between mb-3">

                        <p className="text-sm font-bold text-slate-900">
                          Select Category
                        </p>

                        {selectedCategories.length > 0 && (

                          <button
                            type="button"
                            onClick={() => setSelectedCategories([])}
                            className="text-xs font-semibold text-blue-600 hover:underline"
                          >
                            Clear
                          </button>

                        )}

                      </div>


                      <div className="space-y-2">

                        {categories.map((item) => (

                          <label
                            key={item}
                            className="
                              flex
                              items-center
                              gap-3
                              p-2.5
                              rounded-xl
                              cursor-pointer
                              hover:bg-blue-50
                              transition
                            "
                          >

                            <input
                              type="checkbox"
                              checked={selectedCategories.includes(item)}
                              onChange={() =>
                                handleCategoryChange(item)
                              }
                              className="
                                w-4
                                h-4
                                accent-blue-600
                                cursor-pointer
                              "
                            />

                            <span className="text-sm font-medium text-slate-700">
                              {item}
                            </span>

                          </label>

                        ))}

                      </div>

                    </div>

                  )}

                </div>

              </div>


              {/* ACTIVE FILTERS */}

              {selectedCategories.length > 0 && (

                <div className="flex flex-wrap items-center gap-2 mt-4">

                  <span className="text-xs text-blue-100">
                    Selected:
                  </span>

                  {selectedCategories.map((item) => (

                    <button
                      key={item}
                      type="button"
                      onClick={() => handleCategoryChange(item)}
                      className="
                        inline-flex
                        items-center
                        gap-2
                        px-3
                        py-1.5
                        rounded-full
                        bg-white/15
                        border
                        border-white/20
                        text-xs
                        font-semibold
                        text-white
                        hover:bg-white/25
                      "
                    >
                      {item}
                      <span>×</span>
                    </button>

                  ))}

                </div>

              )}

            </div>

          </div>

        </section>


        {/* ================= RESULT HEADER ================= */}

        <section className="mt-8">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">

            <div>

              <p className="text-sm font-semibold text-blue-600">
                Scholarship Opportunities
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                Available Scholarships
              </h2>

            </div>

            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {filteredScholarships.length}
              </span>{" "}
              scholarships
            </p>

          </div>

        </section>


        {/* ================= CARDS ================= */}

        {filteredScholarships.length > 0 ? (

          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

            {filteredScholarships.map((scholarship) => (

              <article
                key={scholarship.id}
                className="
                  group
                  bg-white
                  border
                  border-slate-200
                  rounded-3xl
                  p-6
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >

                {/* CARD TOP */}

                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl">
                      🎓
                    </div>

                    <div>

                      <p className="text-xs font-semibold text-blue-600">
                        {scholarship.category}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {scholarship.provider}
                      </p>

                    </div>

                  </div>


                  {/* MATCH */}

                  <div className="text-center">

                    <div className="w-14 h-14 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center">

                      <span className="text-sm font-bold text-emerald-600">
                        {scholarship.match}%
                      </span>

                    </div>

                    <p className="text-[9px] font-bold text-emerald-600 mt-1">
                      AI MATCH
                    </p>

                  </div>

                </div>


                {/* TITLE */}

                <h3 className="text-xl font-bold text-slate-900 mt-6 leading-snug group-hover:text-blue-600 transition">
                  {scholarship.name}
                </h3>


                {/* DESCRIPTION */}

                <p className="text-sm text-slate-500 leading-6 mt-3 min-h-[72px]">
                  {scholarship.description}
                </p>


                {/* INFO */}

                <div className="grid grid-cols-2 gap-3 mt-5">

                  <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">

                    <p className="text-xs text-slate-500">
                      Award Amount
                    </p>

                    <p className="font-bold text-blue-700 mt-1">
                      {scholarship.amount}
                    </p>

                  </div>


                  <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">

                    <p className="text-xs text-slate-500">
                      Deadline
                    </p>

                    <p className="font-bold text-amber-700 mt-1 text-sm">
                      {scholarship.deadline}
                    </p>

                  </div>

                </div>


                {/* BUTTON */}

                <Link
                  to={`/scholarships/${scholarship.id}`}
                  className="
                    block
                    text-center
                    mt-5
                    bg-[#102f54]
                    text-white
                    py-3
                    rounded-xl
                    font-semibold
                    hover:bg-blue-600
                    transition
                  "
                >
                  View Scholarship
                  <span className="ml-2">
                    →
                  </span>
                </Link>

              </article>

            ))}

          </section>

        ) : (

          /* ================= NO RESULT ================= */

          <section className="mt-7 bg-white border border-slate-200 rounded-3xl p-12 text-center">

            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-2xl">
              🔍
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-5">
              No scholarships found
            </h2>

            <p className="text-slate-500 mt-2">
              Try changing your search or selected categories.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="
                mt-6
                px-6
                py-3
                rounded-xl
                bg-[#102f54]
                text-white
                font-semibold
                hover:bg-blue-600
                transition
              "
            >
              Clear Search & Filters
            </button>

          </section>

        )}


        {/* ================= AI PROFILE BANNER ================= */}

        <section className="mt-10 bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-sm">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold">
                AI
              </div>

              <div>

                <p className="text-xs uppercase tracking-wider font-semibold text-blue-600">
                  ScholarSense Intelligence
                </p>

                <h2 className="text-xl font-bold text-slate-900 mt-1">
                  Want more accurate matches?
                </h2>

                <p className="text-sm text-slate-500 mt-1 max-w-xl">
                  Complete your profile to help ScholarSense AI
                  identify scholarships that better match your eligibility.
                </p>

              </div>

            </div>


            <Link
              to="/profile"
              className="
                shrink-0
                inline-flex
                items-center
                justify-center
                px-6
                py-3
                rounded-xl
                bg-[#102f54]
                text-white
                font-semibold
                hover:bg-blue-600
                transition
              "
            >
              Update Profile →
            </Link>

          </div>

        </section>


        {/* ================= FOOTER ================= */}

        <footer className="text-center py-10 text-xs text-slate-400">
          © {new Date().getFullYear()} ScholarSense AI ·
          Intelligent Scholarship Discovery
        </footer>

      </main>

    </div>
  );
}

export default Scholarships;