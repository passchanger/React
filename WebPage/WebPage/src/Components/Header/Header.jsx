import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className="bg-pink-500 text-white">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold cursor-pointer">MyWebsite</h1>

        <ul className="flex gap-6 text-lg">
          <li>
            <Link to="/" className="hover:text-black cursor-pointer">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-black cursor-pointer">
              About
            </Link>
          </li>
          <li>
            <Link to="/Conatct" className="hover:text-black cursor-pointer">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/visits" className="hover:text-black cursor-pointer">
              Visit Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
