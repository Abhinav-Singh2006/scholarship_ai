function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-8 py-12">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            ScholarSense AI
          </h2>

          <p className="mt-4 text-gray-400">
            AI-powered scholarship discovery platform helping students
            find the right opportunities easily.
          </p>
        </div>


        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-3">
            <li className="hover:text-blue-400 cursor-pointer">
              Home
            </li>

            <li className="hover:text-blue-400 cursor-pointer">
              Features
            </li>

            <li className="hover:text-blue-400 cursor-pointer">
              How It Works
            </li>
          </ul>
        </div>


        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold text-lg">
            Resources
          </h3>

          <ul className="mt-4 space-y-3">
            <li className="hover:text-blue-400 cursor-pointer">
              Scholarships
            </li>

            <li className="hover:text-blue-400 cursor-pointer">
              Documents
            </li>

            <li className="hover:text-blue-400 cursor-pointer">
              FAQs
            </li>
          </ul>
        </div>


        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-lg">
            Contact
          </h3>

          <p className="mt-4">
            Email: support@scholarsense.ai
          </p>

          <p className="mt-2">
            India
          </p>
        </div>

      </div>


      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © 2026 ScholarSense AI. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;