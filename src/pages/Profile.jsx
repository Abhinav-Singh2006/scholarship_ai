function Profile() {

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-6">

      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Complete Your Profile 🎓
          </h1>

          <p className="mt-3 text-gray-600">
            Provide your details to find scholarships you are eligible for.
          </p>

        </div>


        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Student Information
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />


            <input
              type="number"
              placeholder="Age"
              className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />


            <input
              type="text"
              placeholder="State"
              className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />


            <select
              className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>
                Select Category
              </option>

              <option>
                General
              </option>

              <option>
                OBC
              </option>

              <option>
                SC
              </option>

              <option>
                ST
              </option>

            </select>

          </div>


          <button
            className="
            mt-8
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
            Continue
          </button>


        </div>


      </div>

    </div>
  );
}


export default Profile;