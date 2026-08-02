function Signup() {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <div className="text-center">

          <h1 className="text-3xl font-bold text-gray-900">
            Create Account 🎓
          </h1>

          <p className="mt-3 text-gray-600">
            Join ScholarSense AI and find scholarships easily.
          </p>

        </div>


        <div className="mt-8 space-y-5">


          <div>
            <label className="text-gray-700 font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="
              w-full
              mt-2
              px-4
              py-3
              border
              rounded-lg
              outline-none
              focus:ring-2
              focus:ring-blue-500
              "
            />
          </div>


          <div>
            <label className="text-gray-700 font-semibold">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
              w-full
              mt-2
              px-4
              py-3
              border
              rounded-lg
              outline-none
              focus:ring-2
              focus:ring-blue-500
              "
            />
          </div>


          <div>
            <label className="text-gray-700 font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              className="
              w-full
              mt-2
              px-4
              py-3
              border
              rounded-lg
              outline-none
              focus:ring-2
              focus:ring-blue-500
              "
            />
          </div>


          <button
            className="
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
            Create Account
          </button>


        </div>


      </div>

    </div>
  );
}

export default Signup;