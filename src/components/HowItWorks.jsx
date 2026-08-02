function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Enter Student Details",
      description:
        "Students provide basic information like education, category, income, and academic details.",
    },
    {
      number: "02",
      title: "AI Checks Eligibility",
      description:
        "Our AI analyzes available scholarships and matches students with suitable opportunities.",
    },
    {
      number: "03",
      title: "Upload Documents & Get Alerts",
      description:
        "Upload required documents, track missing files, and receive deadline notifications.",
    },
  ];

  return (
    <section className="py-16 px-8 bg-blue-50">

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900">
          How ScholarSense AI Works
        </h2>

        <p className="mt-3 text-gray-600">
          A simple process to help students never miss scholarships.
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {steps.map((step, index) => (
          <div
            key={index}
            className="
              bg-white
              rounded-2xl
              p-8
              shadow-md
              hover:shadow-xl
              transition
              hover:-translate-y-2
            "
          >

            <div className="
              text-5xl
              font-bold
              text-blue-600
              mb-5
            ">
              {step.number}
            </div>


            <h3 className="
              text-xl
              font-bold
              text-gray-900
            ">
              {step.title}
            </h3>


            <p className="mt-4 text-gray-600">
              {step.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;