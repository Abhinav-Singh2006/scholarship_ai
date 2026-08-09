
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

    // Later, your backend API will receive this profile.
    // For now, move the student to the scholarship page.
    navigate("/scholarships");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white border-b">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <a
            href="/"
            className="text-2xl font-bold text-blue-600"
          >
            ScholarSense AI
          </a>

          <div className="hidden md:flex items-center gap-8">

            <a
              href="/dashboard"
              className="text-gray-700 hover:text-blue-600"
            >
              Dashboard
            </a>

            <a
              href="/scholarships"
              className="text-gray-700 hover:text-blue-600"
            >
              Scholarships
            </a>

            <a
              href="/profile"
              className="text-blue-600 font-semibold"
            >
              Profile
            </a>

          </div>

        </div>

      </nav>


      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Complete Your Profile 🎓
          </h1>

          <p className="mt-3 text-gray-600">
            Provide your details to find scholarships you are eligible for.
          </p>

        </div>


        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8"
        >

          {/* Personal Information */}
          <div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-gray-700 font-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>


              <div>
                <label className="block text-gray-700 font-semibold">
                  Age
                </label>

                <input
                  type="number"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>


              <div>
                <label className="block text-gray-700 font-semibold">
                  Gender
                </label>

                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>


              <div>
                <label className="block text-gray-700 font-semibold">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={profile.state}
                  onChange={handleChange}
                  placeholder="Enter your state"
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>

          </div>


          {/* Category */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Category
            </h2>

            <select
              name="category"
              value={profile.category}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>

          </div>


          {/* Academic Information */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Academic Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-gray-700 font-semibold">
                  Education Level
                </label>

                <select
                  name="educationLevel"
                  value={profile.educationLevel}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Education Level</option>
                  <option value="school">School</option>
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


              <div>
                <label className="block text-gray-700 font-semibold">
                  Course
                </label>

                <input
                  type="text"
                  name="course"
                  value={profile.course}
                  onChange={handleChange}
                  placeholder="Example: B.Tech Computer Science"
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>


              <div>
                <label className="block text-gray-700 font-semibold">
                  Year of Study
                </label>

                <select
                  name="yearOfStudy"
                  value={profile.yearOfStudy}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="5">5th Year</option>
                </select>
              </div>


              <div>
                <label className="block text-gray-700 font-semibold">
                  Percentage / CGPA
                </label>

                <input
                  type="number"
                  name="marks"
                  value={profile.marks}
                  onChange={handleChange}
                  placeholder="Example: 82"
                  className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>

          </div>


          {/* Financial Information */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Financial Information
            </h2>

            <div>

              <label className="block text-gray-700 font-semibold">
                Annual Family Income
              </label>

              <input
                type="number"
                name="annualIncome"
                value={profile.annualIncome}
                onChange={handleChange}
                placeholder="Example: 250000"
                className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

          </div>


          {/* Other Information */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Other Information
            </h2>

            <select
              name="disability"
              value={profile.disability}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">
                Disability Status
              </option>

              <option value="yes">
                Yes
              </option>

              <option value="no">
                No
              </option>

            </select>

          </div>


          {/* Submit */}
          <button
            type="submit"
            className="
              mt-10
              w-full
              bg-blue-600
              text-white
              py-3
              rounded-lg
              font-semibold
              hover:bg-blue-700
              transition
            "
          >
            Save Profile & Continue
          </button>

        </form>

      </main>

    </div>
  );
}

export default Profile;

