    function DocumentSection() {
  const documents = [
    {
      name: "Aadhar Card",
      status: "Uploaded",
      color: "green",
    },
    {
      name: "Income Certificate",
      status: "Missing",
      color: "red",
    },
    {
      name: "Marksheet",
      status: "Uploaded",
      color: "green",
    },
    {
      name: "Caste Certificate",
      status: "Pending",
      color: "yellow",
    },
  ];

  return (
    <section className="py-16 px-8 bg-white">

      <div className="text-center mb-12">

        <h2 className="text-4xl font-bold text-gray-900">
          Smart Document Verification
        </h2>

        <p className="mt-3 text-gray-600">
          Upload documents and instantly know what is completed and what is missing.
        </p>

      </div>


      <div className="max-w-4xl mx-auto bg-blue-50 rounded-2xl p-8 shadow-lg">

        <div className="flex justify-between items-center mb-6">

          <h3 className="text-2xl font-bold text-gray-800">
            Student Documents
          </h3>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Upload
          </button>

        </div>


        <div className="space-y-4">

          {documents.map((doc, index) => (

            <div
              key={index}
              className="
                flex
                justify-between
                items-center
                bg-white
                p-4
                rounded-xl
                shadow-sm
              "
            >

              <p className="font-semibold text-gray-700">
                {doc.name}
              </p>


              <span
                className={`
                  px-4
                  py-1
                  rounded-full
                  text-sm
                  font-semibold

                  ${
                    doc.color === "green"
                      ? "bg-green-100 text-green-700"
                      : doc.color === "red"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }
                `}
              >
                {doc.status}
              </span>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default DocumentSection;