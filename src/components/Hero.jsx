function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-blue-50">

      <div className="max-w-xl">

        <h2 className="text-5xl font-bold text-gray-900 leading-tight">
          Find the Right Scholarship
          <span className="text-blue-600">
            {" "}with AI
          </span>
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          ScholarSense AI helps students discover scholarships,
          check eligibility, manage documents, and never miss
          important deadlines.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
          Check Eligibility
        </button>

      </div>


      <div className="mt-10 md:mt-0">
        <div className="w-80 h-80 bg-blue-600 rounded-full flex items-center justify-center">

          <p className="text-white text-3xl font-bold">
            AI
          </p>

        </div>
      </div>


    </section>
  );
}

export default Hero;