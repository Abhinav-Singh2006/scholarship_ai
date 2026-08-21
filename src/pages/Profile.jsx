import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: "",
    age: "",
    gender: "",
    state: "",
    category: "",
    annualIncome: "",
    educationLevel: "",
    course: "",
    yearOfStudy: "",
    marks: "",
    disability: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prevProfile) => ({
      ...prevProfile,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Student Profile:", profile);

    navigate("/scholarships");
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="h-16 flex items-center justify-between">

            {/* Logo */}

            <Link
              to="/dashboard"
              className="flex items-center gap-3"
            >

              <div className="
                w-10
                h-10
                rounded-xl
                bg-[#102b4c]
                text-white
                flex
                items-center
                justify-center
                text-lg
              ">
                🎓
              </div>

              <div>

                <p className="font-bold text-[#102b4c] leading-none">
                  ScholarSense
                  <span className="text-blue-600 ml-1">
                    AI
                  </span>
                </p>

                <p className="
                  text-[10px]
                  text-slate-400
                  uppercase
                  tracking-wider
                  mt-1
                ">
                  Scholarship Intelligence
                </p>

              </div>

            </Link>


            {/* Navigation */}

            <div className="hidden md:flex items-center gap-8">

              <Link
                to="/dashboard"
                className="
                  text-sm
                  font-medium
                  text-slate-500
                  hover:text-blue-600
                  transition
                "
              >
                Dashboard
              </Link>

              <Link
                to="/scholarships"
                className="
                  text-sm
                  font-medium
                  text-slate-500
                  hover:text-blue-600
                  transition
                "
              >
                Scholarships
              </Link>

              <Link
                to="/profile"
                className="
                  text-sm
                  font-semibold
                  text-blue-600
                "
              >
                Profile
              </Link>

            </div>


            {/* Profile Badge */}

            <div className="
              w-9
              h-9
              rounded-full
              bg-blue-50
              border
              border-blue-100
              flex
              items-center
              justify-center
              text-sm
              font-bold
              text-blue-600
            ">
              S
            </div>

          </div>

        </div>

      </nav>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-8 sm:py-10">


        {/* =====================================================
            PAGE HEADER
        ===================================================== */}

        <section className="
          bg-gradient-to-br
          from-[#102f54]
          to-[#1d4f86]
          rounded-3xl
          p-7
          sm:p-9
          text-white
          shadow-lg
        ">

          <div className="max-w-3xl">

            <div className="
              inline-flex
              items-center
              px-3
              py-1.5
              rounded-full
              bg-white/10
              border
              border-white/10
              text-xs
              font-semibold
              text-blue-100
            ">
              Student Profile
            </div>


            <h1 className="
              text-3xl
              sm:text-4xl
              font-bold
              tracking-tight
              mt-5
            ">
              Complete your profile
            </h1>


            <p className="
              text-blue-100
              leading-7
              mt-3
              max-w-2xl
            ">
              Tell us about yourself, your education and your
              financial background. This information helps
              ScholarSense AI identify relevant scholarship
              opportunities for you.
            </p>

          </div>

        </section>


        {/* =====================================================
            PROFILE FORM
        ===================================================== */}

        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-6"
        >


          {/* =================================================
              PERSONAL INFORMATION
          ================================================= */}

          <section className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            sm:p-8
            shadow-sm
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-11
                h-11
                rounded-xl
                bg-blue-50
                border
                border-blue-100
                text-blue-600
                flex
                items-center
                justify-center
                font-bold
                shrink-0
              ">
                01
              </div>

              <div>

                <h2 className="
                  text-xl
                  font-bold
                  text-slate-900
                ">
                  Personal Information
                </h2>

                <p className="
                  text-sm
                  text-slate-500
                  mt-1
                ">
                  Basic information about you.
                </p>

              </div>

            </div>


            <div className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              mt-7
            ">

              {/* Full Name */}

              <div className="md:col-span-2">

                <label className="form-label">
                  Full Name
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="form-input"
                />

              </div>


              {/* Age */}

              <div>

                <label className="form-label">
                  Age
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="number"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  min="1"
                  max="100"
                  required
                  className="form-input"
                />

              </div>


              {/* Gender */}

              <div>

                <label className="form-label">
                  Gender
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option value="">
                    Select gender
                  </option>

                  <option value="male">
                    Male
                  </option>

                  <option value="female">
                    Female
                  </option>

                  <option value="other">
                    Other
                  </option>

                </select>

              </div>


              {/* State */}

              <div>

                <label className="form-label">
                  State
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="state"
                  value={profile.state}
                  onChange={handleChange}
                  placeholder="Enter your state"
                  required
                  className="form-input"
                />

              </div>


              {/* Category */}

              <div>

                <label className="form-label">
                  Social Category
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <select
                  name="category"
                  value={profile.category}
                  onChange={handleChange}
                  required
                  className="form-input"
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="General">
                    General
                  </option>

                  <option value="OBC">
                    OBC
                  </option>

                  <option value="SC">
                    SC
                  </option>

                  <option value="ST">
                    ST
                  </option>

                </select>

              </div>

            </div>

          </section>


          {/* =================================================
              ACADEMIC INFORMATION
          ================================================= */}

          <section className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            sm:p-8
            shadow-sm
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-11
                h-11
                rounded-xl
                bg-indigo-50
                border
                border-indigo-100
                text-indigo-600
                flex
                items-center
                justify-center
                font-bold
                shrink-0
              ">
                02
              </div>

              <div>

                <h2 className="
                  text-xl
                  font-bold
                  text-slate-900
                ">
                  Academic Information
                </h2>

                <p className="
                  text-sm
                  text-slate-500
                  mt-1
                ">
                  Your current education and academic performance.
                </p>

              </div>

            </div>


            <div className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              mt-7
            ">

              {/* Education Level */}

              <div>

                <label className="form-label">
                  Education Level
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <select
                  name="educationLevel"
                  value={profile.educationLevel}
                  onChange={handleChange}
                  required
                  className="form-input"
                >

                  <option value="">
                    Select education level
                  </option>

                  <option value="school">
                    School
                  </option>

                  <option value="undergraduate">
                    Undergraduate
                  </option>

                  <option value="postgraduate">
                    Postgraduate
                  </option>

                  <option value="phd">
                    PhD
                  </option>

                </select>

              </div>


              {/* Course */}

              <div>

                <label className="form-label">
                  Course / Program
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="course"
                  value={profile.course}
                  onChange={handleChange}
                  placeholder="e.g. B.Tech Computer Science"
                  required
                  className="form-input"
                />

              </div>


              {/* Year */}

              <div>

                <label className="form-label">
                  Year of Study
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <select
                  name="yearOfStudy"
                  value={profile.yearOfStudy}
                  onChange={handleChange}
                  required
                  className="form-input"
                >

                  <option value="">
                    Select year
                  </option>

                  <option value="1">
                    1st Year
                  </option>

                  <option value="2">
                    2nd Year
                  </option>

                  <option value="3">
                    3rd Year
                  </option>

                  <option value="4">
                    4th Year
                  </option>

                  <option value="5">
                    5th Year
                  </option>

                </select>

              </div>


              {/* Marks */}

              <div>

                <label className="form-label">
                  Percentage / CGPA
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="number"
                  name="marks"
                  value={profile.marks}
                  onChange={handleChange}
                  placeholder="e.g. 82"
                  min="0"
                  max="100"
                  step="0.01"
                  required
                  className="form-input"
                />

                <p className="text-xs text-slate-400 mt-2">
                  Enter your latest academic score.
                </p>

              </div>

            </div>

          </section>


          {/* =================================================
              FINANCIAL INFORMATION
          ================================================= */}

          <section className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            sm:p-8
            shadow-sm
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-11
                h-11
                rounded-xl
                bg-emerald-50
                border
                border-emerald-100
                text-emerald-600
                flex
                items-center
                justify-center
                font-bold
                shrink-0
              ">
                03
              </div>

              <div>

                <h2 className="
                  text-xl
                  font-bold
                  text-slate-900
                ">
                  Financial Information
                </h2>

                <p className="
                  text-sm
                  text-slate-500
                  mt-1
                ">
                  Financial information used for scholarship eligibility.
                </p>

              </div>

            </div>


            <div className="mt-7">

              <label className="form-label">
                Annual Family Income
                <span className="text-red-500 ml-1">*</span>
              </label>

              <div className="relative">

                <span className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-slate-500
                  font-semibold
                ">
                  ₹
                </span>

                <input
                  type="number"
                  name="annualIncome"
                  value={profile.annualIncome}
                  onChange={handleChange}
                  placeholder="e.g. 250000"
                  min="0"
                  required
                  className="
                    form-input
                    pl-10
                  "
                />

              </div>

              <p className="text-xs text-slate-400 mt-2">
                Enter the approximate annual income of your family.
              </p>

            </div>

          </section>


          {/* =================================================
              ADDITIONAL INFORMATION
          ================================================= */}

          <section className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            sm:p-8
            shadow-sm
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-11
                h-11
                rounded-xl
                bg-amber-50
                border
                border-amber-100
                text-amber-600
                flex
                items-center
                justify-center
                font-bold
                shrink-0
              ">
                04
              </div>

              <div>

                <h2 className="
                  text-xl
                  font-bold
                  text-slate-900
                ">
                  Additional Information
                </h2>

                <p className="
                  text-sm
                  text-slate-500
                  mt-1
                ">
                  Additional information that may affect eligibility.
                </p>

              </div>

            </div>


            <div className="mt-7">

              <label className="form-label">
                Disability Status
              </label>

              <select
                name="disability"
                value={profile.disability}
                onChange={handleChange}
                className="form-input"
              >

                <option value="">
                  Select status
                </option>

                <option value="yes">
                  Yes
                </option>

                <option value="no">
                  No
                </option>

              </select>

            </div>

          </section>


          {/* =================================================
              AI INFORMATION BOX
          ================================================= */}

          <section className="
            rounded-3xl
            bg-blue-50
            border
            border-blue-100
            p-6
            sm:p-7
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-11
                h-11
                rounded-xl
                bg-white
                border
                border-blue-100
                text-blue-600
                flex
                items-center
                justify-center
                font-bold
                shrink-0
              ">
                AI
              </div>

              <div>

                <h3 className="
                  font-bold
                  text-slate-900
                ">
                  How ScholarSense AI uses your profile
                </h3>

                <p className="
                  text-sm
                  text-slate-500
                  leading-6
                  mt-1
                ">
                  Your profile information helps us identify
                  scholarship opportunities based on academic,
                  financial and eligibility criteria.
                </p>

              </div>

            </div>

          </section>


          {/* =================================================
              ACTION AREA
          ================================================= */}

          <div className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            sm:p-7
            shadow-sm
          ">

            <div className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-5
            ">

              <div>

                <h3 className="
                  font-bold
                  text-slate-900
                ">
                  Ready to discover scholarships?
                </h3>

                <p className="
                  text-sm
                  text-slate-500
                  mt-1
                ">
                  Save your profile and explore matching opportunities.
                </p>

              </div>


              <button
                type="submit"
                className="
                  w-full
                  sm:w-auto
                  px-7
                  py-3.5
                  rounded-xl
                  bg-[#12345b]
                  text-white
                  font-semibold
                  hover:bg-blue-700
                  hover:shadow-lg
                  transition
                "
              >
                Save Profile & Continue →
              </button>

            </div>

          </div>

        </form>


        {/* =================================================
            FOOTER
        ================================================= */}

        <footer className="
          text-center
          text-xs
          text-slate-400
          py-8
        ">
          © {new Date().getFullYear()} ScholarSense AI ·
          Intelligent Scholarship Discovery
        </footer>

      </main>


      {/* =====================================================
          CUSTOM FORM STYLES
      ===================================================== */}

      <style>
        {`
          .form-label {
            display: block;
            font-size: 0.875rem;
            font-weight: 600;
            color: #334155;
            margin-bottom: 0.5rem;
          }

          .form-input {
            width: 100%;
            padding: 0.8rem 1rem;
            border: 1px solid #cbd5e1;
            border-radius: 0.75rem;
            background: #ffffff;
            color: #1e293b;
            outline: none;
            transition: all 0.2s ease;
          }

          .form-input::placeholder {
            color: #94a3b8;
          }

          .form-input:hover {
            border-color: #94a3b8;
          }

          .form-input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
          }

          select.form-input {
            cursor: pointer;
          }
        `}
      </style>

    </div>
  );
}

export default Profile;