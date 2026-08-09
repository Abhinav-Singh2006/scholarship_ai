
import { Link, useParams } from "react-router-dom";

function ScholarshipDetails() {
    const { id } = useParams();

    const scholarships = [
        {
            id: "1",
            name: "National Scholarship Program",
            provider: "Government of India",
            description:
                "Financial assistance for eligible students pursuing higher education.",
            amount: "₹50,000",
            deadline: "30 September 2026",
            match: 94,
            eligibility: [
                "Student must be pursuing higher education",
                "Student must satisfy the applicable income criteria",
                "Student must satisfy the applicable category criteria",
                "Student must meet the academic requirements",
            ],
            documents: [
                "Aadhar Card",
                "Income Certificate",
                "Marksheet",
                "Category Certificate",
                "Bank Account Details",
            ],
            benefits: [
                "Financial support for education",
                "Assistance with academic expenses",
                "Direct scholarship benefit to eligible students",
            ],
            officialUrl: "https://scholarships.gov.in/",
        },

        {
            id: "2",
            name: "Merit Scholarship",
            provider: "Education Foundation",
            description:
                "Scholarship support for students with strong academic performance.",
            amount: "₹40,000",
            deadline: "15 October 2026",
            match: 89,
            eligibility: [
                "Student must have strong academic performance",
                "Student must be enrolled in an eligible course",
                "Student must satisfy the applicable academic criteria",
            ],
            documents: [
                "Aadhar Card",
                "Marksheet",
                "Admission Proof",
                "Bank Account Details",
            ],
            benefits: [
                "Financial assistance based on academic merit",
                "Support for educational expenses",
            ],
            officialUrl: "https://scholarships.gov.in/",
        },

        {
            id: "3",
            name: "State Student Scholarship",
            provider: "State Government",
            description:
                "Financial support for students belonging to eligible categories.",
            amount: "₹30,000",
            deadline: "25 October 2026",
            match: 86,
            eligibility: [
                "Student must belong to an eligible state",
                "Student must satisfy the applicable category requirements",
                "Student must be enrolled in an eligible institution",
            ],
            documents: [
                "Aadhar Card",
                "Income Certificate",
                "Category Certificate",
                "Marksheet",
                "Residence Proof",
            ],
            benefits: [
                "Financial support for eligible students",
                "Assistance towards educational expenses",
            ],
            officialUrl: "https://scholarships.gov.in/",
        },
    ];

    const scholarship = scholarships.find(
        (item) => item.id === id
    );

    if (!scholarship) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

                <div className="text-center">

                    <h1 className="text-4xl font-bold text-gray-900">
                        Scholarship Not Found
                    </h1>

                    <p className="mt-3 text-gray-600">
                        The scholarship you are looking for does not exist.
                    </p>

                    <Link
                        to="/scholarships"
                        className="
              inline-block
              mt-6
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-lg
              font-semibold
              hover:bg-blue-700
              transition
            "
                    >
                        Back to Scholarships
                    </Link>

                </div>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Navbar */}
            <nav className="bg-white border-b">

                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    <Link
                        to="/"
                        className="text-2xl font-bold text-blue-600"
                    >
                        ScholarSense AI
                    </Link>

                    <div className="flex items-center gap-6">

                        <Link
                            to="/dashboard"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/scholarships"
                            className="text-blue-600 font-semibold"
                        >
                            Scholarships
                        </Link>

                        <Link
                            to="/profile"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Profile
                        </Link>

                    </div>

                </div>

            </nav>


            {/* Main */}
            <main className="max-w-6xl mx-auto px-6 py-10">

                {/* Back */}
                <Link
                    to="/scholarships"
                    className="text-blue-600 font-semibold hover:underline"
                >
                    ← Back to Scholarships
                </Link>


                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-sm border p-8 mt-6">

                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

                        <div>

                            <p className="text-blue-600 font-semibold">
                                {scholarship.provider}
                            </p>

                            <h1 className="text-4xl font-bold text-gray-900 mt-2">
                                {scholarship.name}
                            </h1>

                            <p className="mt-4 text-gray-600 text-lg">
                                {scholarship.description}
                            </p>

                        </div>


                        <div className="bg-green-100 text-green-700 rounded-2xl px-6 py-4 text-center">

                            <p className="text-sm font-semibold">
                                AI Match
                            </p>

                            <p className="text-3xl font-bold">
                                {scholarship.match}%
                            </p>

                        </div>

                    </div>


                    {/* Quick Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

                        <div className="bg-blue-50 rounded-xl p-5">

                            <p className="text-gray-500 text-sm">
                                Scholarship Amount
                            </p>

                            <p className="text-2xl font-bold text-blue-600 mt-1">
                                {scholarship.amount}
                            </p>

                        </div>


                        <div className="bg-red-50 rounded-xl p-5">

                            <p className="text-gray-500 text-sm">
                                Application Deadline
                            </p>

                            <p className="text-2xl font-bold text-red-600 mt-1">
                                {scholarship.deadline}
                            </p>

                        </div>

                    </div>

                </div>


                {/* AI Eligibility */}
                <div className="bg-blue-600 text-white rounded-2xl p-8 mt-8">

                    <h2 className="text-2xl font-bold">
                        🎯 Why ScholarSense AI Matched You
                    </h2>

                    <p className="mt-3 text-blue-100">
                        Based on the information in your student profile, this
                        scholarship appears to be a strong match.
                    </p>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

                        {scholarship.eligibility.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white/10 rounded-xl p-4"
                            >
                                <p className="text-white">
                                    ✓ {item}
                                </p>
                            </div>

                        ))}

                    </div>

                </div>


                {/* Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">


                    {/* Eligibility */}
                    <section className="bg-white rounded-2xl border shadow-sm p-8">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Eligibility Criteria
                        </h2>

                        <div className="mt-6 space-y-4">

                            {scholarship.eligibility.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >

                                    <span className="text-green-600 font-bold">
                                        ✓
                                    </span>

                                    <p className="text-gray-600">
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>


                    {/* Benefits */}
                    <section className="bg-white rounded-2xl border shadow-sm p-8">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Scholarship Benefits
                        </h2>

                        <div className="mt-6 space-y-4">

                            {scholarship.benefits.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >

                                    <span className="text-blue-600 font-bold">
                                        ✓
                                    </span>

                                    <p className="text-gray-600">
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>

                </div>


                {/* Documents */}
                <section className="bg-white rounded-2xl border shadow-sm p-8 mt-8">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Required Documents 📄
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Make sure you have these documents ready before applying.
                    </p>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

                        {scholarship.documents.map((document, index) => (

                            <div
                                key={index}
                                className="
                  flex
                  items-center
                  gap-3
                  bg-gray-50
                  rounded-xl
                  p-4
                "
                            >

                                <span className="text-blue-600 font-bold">
                                    📄
                                </span>

                                <p className="font-semibold text-gray-700">
                                    {document}
                                </p>

                            </div>

                        ))}

                    </div>

                </section>


                {/* Apply */}
                <div className="bg-white rounded-2xl border shadow-sm p-8 mt-8 text-center">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Ready to Apply?
                    </h2>

                    <p className="mt-2 text-gray-600">
                        You will be redirected to the official scholarship website.
                    </p>

                    <a
                        href={scholarship.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
              inline-block
              mt-6
              bg-blue-600
              text-white
              px-10
              py-3
              rounded-lg
              font-semibold
              hover:bg-blue-700
              transition
            "
                    >
                        Apply on Official Website →
                    </a>

                </div>

            </main>

        </div>
    );
}

export default ScholarshipDetails;

