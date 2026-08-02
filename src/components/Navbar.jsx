import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-md">

      <Link to="/" className="text-2xl font-bold text-blue-600">
        ScholarSense AI
      </Link>


      <div className="hidden md:flex items-center gap-8 text-gray-700">

        <Link 
          to="/" 
          className="hover:text-blue-600"
        >
          Home
        </Link>


        <a 
          href="#features" 
          className="hover:text-blue-600"
        >
          Features
        </a>


        <a 
          href="#about" 
          className="hover:text-blue-600"
        >
          About
        </a>


        <Link
          to="/login"
          className="
            bg-blue-600
            text-white
            px-5
            py-2
            rounded-lg
            hover:bg-blue-700
            transition
          "
        >
          Login
        </Link>


      </div>

    </nav>
  );
}

export default Navbar;