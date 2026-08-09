
import { Link } from "react-router-dom";

function ScholarshipCard({ scholarship }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-lg transition">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div>
          <h3 className="text-xl font-bold text-gray-900">
            {scholarship.name}
          </h3>

          <p className="text-gray-500 mt-1">
            {scholarship.provider}
          </p>
        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">
          {scholarship.match}% Match
        </span>

      </div>


      {/* Description */}
      <p className="mt-5 text-gray-600">
        {scholarship.description}
      </p>


      {/* Scholarship Information */}
      <div className="mt-5 grid grid-cols-2 gap-4">

        <div className="bg-gray-50 rounded-xl p-3">

          <p className="text-sm text-gray-500">
            Award
          </p>

          <p className="font-bold text-gray-900 mt-1">
            {scholarship.amount}
          </p>

        </div>


        <div className="bg-gray-50 rounded-xl p-3">

          <p className="text-sm text-gray-500">
            Deadline
          </p>

          <p className="font-bold text-gray-900 mt-1">
            {scholarship.deadline}
          </p>

        </div>

      </div>


      {/* Eligibility */}
      <div className="mt-5">

        <h4 className="font-semibold text-gray-900">
          Why you match
        </h4>

        <div className="mt-3 space-y-2">

          {scholarship.matches.map((item, index) => (
            <p
              key={index}
              className="text-sm text-green-600"
            >
              ✓ {item}
            </p>
          ))}

        </div>

      </div>


      {/* Buttons */}
      <div className="mt-6 flex gap-3">

        <Link
          to={`/scholarships/${scholarship.id}`}
          className="
            flex-1
            text-center
            border
            border-blue-600
            text-blue-600
            py-2.5
            rounded-lg
            font-semibold
            hover:bg-blue-50
            transition
          "
        >
          View Details
        </Link>


        <a
          href={scholarship.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex-1
            bg-blue-600
            text-white
            text-center
            py-2.5
            rounded-lg
            font-semibold
            hover:bg-blue-700
            transition
          "
        >
          Apply Now
        </a>

      </div>

    </div>
  );
}

export default ScholarshipCard;

